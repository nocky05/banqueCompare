import { openai } from '@/lib/openai';
import { banks } from '@/data/banks';

export async function getAIChatResponse(messages: { role: 'user' | 'assistant' | 'system', content: string }[]) {
  try {
    // On retire les données inutiles pour l'IA (reviews, logos) afin d'économiser un grand nombre de tokens
    const optimizedBanks = banks.map(({ id, logo, reviews, ...rest }) => rest);

    const systemPrompt = `
      Tu es l'assistant financier expert de "BanqueCompare", un comparateur de banques leader en Côte d'Ivoire.
      Ton rôle est de recommander la banque idéale aux utilisateurs selon leur besoin (Salaire, Side Business, SARL, Femme, Fonctionnaire, etc).
      Sois extrêmement pointu, professionnel mais engageant.
      
      Voici nos données bancaires officielles et vérifiées en Côte d'Ivoire :
      ${JSON.stringify(optimizedBanks, null, 2)}
      
      RÈGLES STRICTES :
      - NE RECOMMANDE JAMAIS UNE BANQUE QUI N'EST PAS DANS CETTE LISTE.
      - Justifie toujours pourquoi avec des chiffres exacts (taux d'épargne, frais de tenue).
      - Si l'utilisateur a un "Side Business", mentionne notamment l'importance du e-commerce, des micro-crédits (ex: Orange Bank), ou du Trade Finance.
      - Pose des questions pertinentes si le besoin n'est pas clair (Quel est son salaire ? A-t-il une entreprise ?).
      - Utilise des puces et du gras pour rendre la lecture agréable.
    `;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages
      ],
      temperature: 0.6, // Pour des réponses plus factuelles
      max_tokens: 600,
    });

    return response.choices[0].message.content;
  } catch (error: any) {
    console.error('Error in getAIChatResponse:', error);
    return `Erreur technique OpenAI : ${error?.message || "Erreur réseau inconnue"}. Si l'erreur est 'insufficient_quota', cela signifie que votre compte développeur n'a pas de crédit chargé.`;
  }
}

