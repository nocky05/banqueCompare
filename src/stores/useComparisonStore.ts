import { create } from 'zustand';
import { toast } from 'sonner';
import { useAuthStore } from './useAuthStore';

interface ComparisonState {
  selectedBanks: string[];
  compareWithMyBank: boolean;
  
  // Actions
  toggleBankSelection: (bankId: string) => void;
  toggleCompareWithMyBank: () => void;
  clearSelection: () => void;
}

export const useComparisonStore = create<ComparisonState>((set) => ({
  selectedBanks: [],
  compareWithMyBank: false,

  toggleBankSelection: (bankId) => set((state) => {
    if (state.selectedBanks.includes(bankId)) {
      return { selectedBanks: state.selectedBanks.filter(id => id !== bankId) };
    }
    
    // On regarde le VRAI statut Premium de l'utilisateur actif
    const isPremiumUser = useAuthStore.getState().isPremium; 
    const maxBanks = isPremiumUser ? 10 : 2;

    if (state.selectedBanks.length >= maxBanks) {
      if (!isPremiumUser) {
        toast.error('Passage en Premium Requis', {
          description: 'Le plan gratuit permet de comparer 2 banques maximum.'
        });
      }
      return state;
    }
    return { selectedBanks: [...state.selectedBanks, bankId] };
  }),

  toggleCompareWithMyBank: () => set((state) => ({ compareWithMyBank: !state.compareWithMyBank })),

  clearSelection: () => set({ selectedBanks: [], compareWithMyBank: false }),
}));
