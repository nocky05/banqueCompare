import { create } from 'zustand';
import type { UserProfile, Recommendation } from '@/types';
import { banks } from '@/data/banks';
import { supabase } from '@/lib/supabase';

const initialProfile: UserProfile = {
  type: null,
  age: 25,
  revenus: 150000,
  situation: null,
  usages: [],
  nbRetraits: 6,
  objectifs: [],
  email: '',
  acceptNewsletter: false,
  currentBankIdentifier: '',
  userBankDetails: {
    name: '',
    monthlyFee: 0,
    withdrawalFee: 0,
    transferFee: 0,
    otherFees: 0,
    hasApp: true,
    hasWeb: true
  }
};

interface ProfileState {
  // Form view state
  profile: UserProfile;
  currentStep: number;
  isProfileComplete: boolean;
  
  // Actions
  updateProfile: (updates: Partial<UserProfile>) => void;
  nextStep: () => void;
  prevStep: () => void;
  resetProfile: () => void;
  completeProfile: () => void;
  
  // Computed (actions returning value based on state)
  getRecommendation: () => Recommendation | null;

  // Supabase Sync
  syncProfile: (userId: string) => Promise<void>;
  loadProfile: (userId: string) => Promise<void>;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: initialProfile,
  currentStep: 1,
  isProfileComplete: false,

  updateProfile: (updates) => set((state) => ({
    profile: { ...state.profile, ...updates }
  })),

  nextStep: () => set((state) => ({
    currentStep: Math.min(state.currentStep + 1, 4)
  })),

  prevStep: () => set((state) => ({
    currentStep: Math.max(state.currentStep - 1, 1)
  })),

  resetProfile: () => set({
    profile: initialProfile,
    currentStep: 1,
    isProfileComplete: false
  }),

  completeProfile: () => set({
    isProfileComplete: true
  }),

  syncProfile: async (userId: string) => {
    const { profile } = get();
    if (!userId || userId === 'dev-local') return;
    
    try {
      await supabase.from('profiles').upsert({
        id: userId,
        type: profile.type,
        age: profile.age,
        revenus: profile.revenus,
        situation: profile.situation,
        usages: profile.usages,
        nb_retraits: profile.nbRetraits,
        objectifs: profile.objectifs,
        current_bank_id: profile.currentBankIdentifier,
        user_bank_details: profile.userBankDetails,
        updated_at: new Date().toISOString()
      });
    } catch (err) {
      console.error('Erreur synchronisation profil:', err);
    }
  },

  loadProfile: async (userId: string) => {
    if (!userId || userId === 'dev-local') return;

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      
      if (data && !error) {
        set((state) => ({
          profile: { 
            ...state.profile, 
            type: data.type, 
            age: data.age || state.profile.age,
            revenus: data.revenus, 
            situation: data.situation,
            usages: data.usages || [],
            nbRetraits: data.nb_retraits || state.profile.nbRetraits,
            objectifs: data.objectifs || [],
            currentBankIdentifier: data.current_bank_id || '',
            userBankDetails: data.user_bank_details || state.profile.userBankDetails
          },
          isProfileComplete: !!data.type
        }));
      }
    } catch (err) {
      console.error('Erreur chargement profil:', err);
    }
  },

  getRecommendation: () => {
    const { profile, isProfileComplete } = get();
    if (!isProfileComplete && !profile.type) return null;

    // Core logic remains the same for speed (finding the best bank)
    let bestBank = banks[0];
    let bestScore = 0;

    banks.forEach(bank => {
      let score = bank.score;

      // Logique Jeunesse (Priorité absolue sur le coût)
      if (profile.age < 26) {
        score += (2000 - bank.monthlyCost) / 500;
        if (bank.name.toLowerCase().includes('starter') || bank.name.toLowerCase().includes('jeune')) score += 2;
      }

      if (profile.type === 'etudiant') {
        score += (10000 - bank.monthlyCost) / 1000;
        if (bank.services.freeWithdrawalsPerMonth >= 6) score += 0.5;
      } else if (profile.type === 'fonctionnaire') {
        // Les fonctionnaires privilégient la stabilité et le crédit
        if (bank.services.hasLoanProducts) score += 1;
        if (['SGCI', 'BOA-CI', 'NSIA', 'BICICI'].includes(bank.name)) score += 0.5;
      } else if (profile.type === 'diaspora') {
        // La diaspora veut une app top et des virements faciles
        score += (bank.appRating - 3.5) * 1.5;
        if (bank.services.hasOnlineBanking) score += 1;
      } else if (profile.type === 'entrepreneur') {
        if (bank.services.hasLoanProducts) score += 0.3;
        if (bank.services.customerServiceHours.includes('24h')) score += 0.5;
      } else {
        score += (8000 - bank.monthlyCost) / 2000;
      }
      if (profile.nbRetraits <= bank.services.freeWithdrawalsPerMonth) score += 0.5;
      if (profile.objectifs.includes('meilleure-app')) score += (bank.appRating - 3.5) * 0.5;
      if (profile.objectifs.includes('epargne') && bank.services.hasSavingsAccount) score += 0.3;

      if (score > bestScore) {
        bestScore = score;
        bestBank = bank;
      }
    });

    const hasUserBank = profile.userBankDetails && profile.userBankDetails.name && profile.userBankDetails.monthlyFee > 0;
    const baselineCost = hasUserBank 
      ? profile.userBankDetails!.monthlyFee * 12 
      : banks.reduce((sum, b) => sum + b.yearlyCost, 0) / banks.length;

    const savings = baselineCost - bestBank.yearlyCost;
    const savingsPercentage = (savings / baselineCost) * 100;

    // AI generated explanation placeholder - will be enhanced via AI call in the UI
    const comparisonContext = hasUserBank ? `par rapport à votre banque actuelle (${profile.userBankDetails!.name})` : "par rapport à la moyenne du marché";
    const explanation = `Basé sur votre profil de ${profile.type}, ${bestBank.name} est l'option la plus économique avec ${Math.round(savings).toLocaleString()} FCFA d'économies annuelles ${comparisonContext}.`;

    return {
      bank: bestBank,
      score: Math.min(Math.round(bestScore * 10) / 10, 10),
      monthlyCost: bestBank.monthlyCost,
      yearlyCost: bestBank.yearlyCost,
      savings: Math.max(0, savings),
      savingsPercentage: Math.max(0, savingsPercentage),
      justification: bestBank.advantages.slice(0, 3),
      explanation
    };
  }
}));
