import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabase } from '@/lib/supabase';

export interface ReportItem {
  id: string;
  title: string;
  date: string;
  content: string;
}

interface HistoryState {
  reports: ReportItem[];
  addReport: (title: string, content: string) => void;
  removeReport: (id: string) => void;
  clearHistory: () => void;

  // Supabase Sync
  loadHistory: (userId: string) => Promise<void>;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      reports: [],
      addReport: async (title, content) => {
        const id = crypto.randomUUID();
        const date = new Date().toISOString();
        const { user } = (await import('./useAuthStore')).useAuthStore.getState();

        set((state) => ({
          reports: [{ id, title, date, content }, ...state.reports]
        }));

        // Sync to Supabase if logged in
        if (user && user.id && user.id !== 'dev-local') {
          try {
            await supabase.from('user_history').insert({
              id,
              user_id: user.id,
              title,
              content,
              type: title.toLowerCase().includes('crédit') ? 'credit' : 
                    title.toLowerCase().includes('épargne') ? 'epargne' : 'comparaison',
              date
            });
          } catch (err) {
            console.error('Erreur sync report:', err);
          }
        }
      },
      removeReport: async (id) => {
        const { useAuthStore } = await import('./useAuthStore');
        const { user } = useAuthStore.getState();
        
        set((state) => ({
          reports: state.reports.filter(r => r.id !== id)
        }));

        if (user && user.id && user.id !== 'dev-local') {
          try {
            await supabase.from('user_history').delete().eq('id', id).eq('user_id', user.id);
          } catch (err) {
            console.error('Erreur delete report sync:', err);
          }
        }
      },
      clearHistory: async () => {
        const { useAuthStore } = await import('./useAuthStore');
        const { user } = useAuthStore.getState();
        set({ reports: [] });

        if (user && user.id && user.id !== 'dev-local') {
          try {
            await supabase.from('user_history').delete().eq('user_id', user.id);
          } catch (err) {
            console.error('Erreur clear history sync:', err);
          }
        }
      },

      loadHistory: async (userId: string) => {
        if (!userId || userId === 'dev-local') return;
        try {
          const { data, error } = await supabase
            .from('user_history')
            .select('*')
            .eq('user_id', userId)
            .order('date', { ascending: false });
          
          if (data && !error) {
            const remoteReports = data.map(d => ({
              id: d.id,
              title: d.title,
              content: d.content,
              date: d.date
            }));

            set((state) => {
              // Fusionner et éviter les doublons par ID
              const existingIds = new Set(remoteReports.map(r => r.id));
              const localUnsynced = state.reports.filter(r => !existingIds.has(r.id));
              return { reports: [...remoteReports, ...localUnsynced] };
            });
          }
        } catch (err) {
          console.error('Erreur chargement history:', err);
        }
      }
    }),
    {
      name: 'banque-compare-history',
    }
  )
);
