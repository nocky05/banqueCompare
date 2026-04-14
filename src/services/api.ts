import type { UserProfile } from '@/types';

/**
 * Couche de services API centralisant toutes les requêtes HTTP.
 * Les endpoints actuels sont mockés en attente de la connexion avec les Webhooks n8n.
 */

export const api = {
  /**
   * Soumet le profil utilisateur pour analyse
   * @param profile Le profil complet de l'utilisateur
   */
  submitUserProfile: async (profile: UserProfile): Promise<any> => {
    console.log('Soumission du profil à l\'API...', profile);
    // TODO: Connecter avec Webhook n8n (ex: POST /webhook/submit-profile)
    return new Promise(resolve => setTimeout(() => resolve({ success: true }), 1000));
  },

  /**
   * Envoie un message à l'IA Claude
   * @param message Message de l'utilisateur
   * @param context Contexte optionnel (profil)
   */
  askAIAdvisor: async (message: string, context?: any): Promise<string> => {
    console.log('Envoi à Claude via n8n...', { message, context });
    // TODO: Connecter avec Webhook n8n (ex: POST /webhook/chat-claude)
    return new Promise(resolve => setTimeout(() => resolve("Réponse du mock IA..."), 2000));
  },

  /**
   * Récupère le lien de paiement Stripe
   */
  getPremiumPaymentLink: async (): Promise<string> => {
    console.log('Demande du lien Stripe...');
    // TODO: Connecter avec n8n/Stripe
    return new Promise(resolve => setTimeout(() => resolve("https://buy.stripe.com/test"), 1000));
  }
};
