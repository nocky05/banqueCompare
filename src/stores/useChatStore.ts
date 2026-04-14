import { create } from 'zustand';
import type { ChatMessage } from '@/types';
import { getAIChatResponse } from '@/services/aiChat';

interface ChatState {
  chatMessages: ChatMessage[];
  isChatOpen: boolean;
  
  // Actions
  setIsChatOpen: (isOpen: boolean) => void;
  sendMessage: (content: string) => void;
  clearChat: () => void;
}

const initialWelcomeMessage: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content: 'Bonjour ! Je suis votre assistant virtuel. Je peux vous aider à comprendre votre recommandation ou répondre à vos questions sur les banques comparées. Que souhaitez-vous savoir ?',
  timestamp: new Date(),
  suggestions: [
    'Pourquoi cette banque est recommandée ?',
    'Quels sont les frais cachés ?',
    'Comment ouvrir un compte ?'
  ]
};

export const useChatStore = create<ChatState>((set, get) => ({
  chatMessages: [initialWelcomeMessage],
  isChatOpen: false,

  setIsChatOpen: (isOpen) => set({ isChatOpen: isOpen }),

  sendMessage: async (content) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date()
    };
    
    set((state) => ({ chatMessages: [...state.chatMessages, userMessage] }));
    
    // Call real OpenAI API
    const messages = get().chatMessages.map(msg => ({
      role: msg.role as 'user' | 'assistant',
      content: msg.content
    }));

    const responseContent = await getAIChatResponse([...messages, { role: 'user', content }]);
    
    const assistantMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: responseContent || '',
      timestamp: new Date()
    };
    
    set((state) => ({ chatMessages: [...state.chatMessages, assistantMessage] }));
  },

  clearChat: () => set({ chatMessages: [initialWelcomeMessage] }),
}));
