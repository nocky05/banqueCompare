import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import type { Session } from '@supabase/supabase-js';

// Typage pour stocker nos données utilisateurs additionnelles (Premium)
export interface UserProfileData {
  id: string;
  name: string;
  email: string;
  is_premium: boolean;
  avatar_url?: string;
}

interface AuthState {
  isLoggedIn: boolean;
  isPremium: boolean;
  user: UserProfileData | null;
  session: Session | null;
  isLoading: boolean;
  
  // Initialisation (pour s'abonner aux changements de Supabase)
  initialize: () => void;
  // Déconnexion
  logout: () => Promise<void>;
  // Traitement interne de la session
  handleSession: (session: Session | null) => Promise<void>;
  // Pour le développement temporaire
  loginAsFree: () => void;
  loginAsPremium: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isLoggedIn: false,
  isPremium: false,
  user: null,
  session: null,
  isLoading: true,

  initialize: () => {
    // 1. Récupérer la session actuelle au démarrage
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        get().handleSession(session);
      } else {
        set({ isLoading: false });
      }
    });

    // 2. Écouter les changements de connexion (Login, Logout, etc.)
    supabase.auth.onAuthStateChange((_event, session) => {
      get().handleSession(session);
    });
  },

  // Fonction privée pour traiter la mise à jour de session
  handleSession: async (session: Session | null) => {
    if (!session) {
      set({ isLoggedIn: false, isPremium: false, user: null, session: null, isLoading: false });
      return;
    }

    try {
      // Va chercher le profil complet dans la base de données
      const { data: profileData, error: fetchError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .maybeSingle();

      if (fetchError) {
        console.error('Erreur SQL profil:', fetchError);
      }

      // Nouveau profil si non trouvé
      let currentProfile = profileData;
      const name = profileData?.full_name || session.user.user_metadata?.full_name || 'Utilisateur';
      const is_premium = profileData?.is_premium || false;

      // On n'upsert QUE si le profil n'existe pas du tout
      if (!profileData && !fetchError) {
        try {
          const { data: newData } = await supabase
            .from('profiles')
            .upsert({
              id: session.user.id,
              full_name: name,
              is_premium: is_premium
            })
            .select()
            .maybeSingle();
            
          if (newData) currentProfile = newData;
        } catch (e) {
          console.warn('Erreur creation profil initial:', e);
        }
      }

      const userProfile: UserProfileData = {
        id: session.user.id,
        email: session.user.email || '',
        name: name,
        is_premium: is_premium,
        avatar_url: currentProfile?.avatar_url || session.user.user_metadata?.avatar_url
      };

      set({
        isLoggedIn: true,
        session,
        user: userProfile,
        isPremium: userProfile.is_premium,
        isLoading: false
      });

      // Charger les données utilisateur persistées
      if (session.user.id) {
        // Import dynamique pour éviter les dépendances circulaires
        try {
          const { useProfileStore } = await import('./useProfileStore');
          const { useHistoryStore } = await import('./useHistoryStore');
          
          useProfileStore.getState().loadProfile(session.user.id);
          useHistoryStore.getState().loadHistory(session.user.id);
        } catch (storeErr) {
          console.error('Erreur chargement stores:', storeErr);
        }
      }
      
    } catch (err) {
      console.error('Erreur récupération profil HTTP (Fallback activé):', err);
      // FALLBACK : On laisse l'utilisateur se connecter quand même avec les infos de base de la session
      set({ 
        isLoggedIn: true, 
        session, 
        user: {
          id: session.user.id,
          email: session.user.email || '',
          name: session.user.user_metadata?.full_name || 'Utilisateur',
          is_premium: false
        },
        isLoading: false 
      });
    }
  },

  logout: async () => {
    await supabase.auth.signOut();
  },

  // Méthodes modifiées pour le test : Si on a un vrai compte, on garde ses infos et on upgrade juste !
  loginAsFree: () => set((state) => {
    if (state.user) {
      return { isPremium: false, user: { ...state.user, is_premium: false } };
    }
    return {
      isLoggedIn: true,
      isPremium: false,
      user: { id: "dev-local", name: "Client Standard", email: "client@example.com", is_premium: false }
    };
  }),
  
  loginAsPremium: () => set((state) => {
    if (state.user) {
      return { isPremium: true, user: { ...state.user, is_premium: true } };
    }
    return {
      isLoggedIn: true,
      isPremium: true,
      user: { id: "dev-local", name: "Client Premium", email: "premium@example.com", is_premium: true, avatar_url: "https://i.pravatar.cc/150?u=premium" }
    };
  }),
}));
