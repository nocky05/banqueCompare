import { openai } from '@/lib/openai';
import { banks } from '@/data/banks';
import type { Bank, UserProfile } from '@/types';

export async function searchBanksWithAI(query: string, profile?: UserProfile): Promise<Bank[]> {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return banks.sort((a, b) => b.score - a.score);

  // 1. Recherche "Fast-Track" locale (gain de temps immense)
  const directMatch = banks.filter(b => 
    b.name.toLowerCase().includes(normalizedQuery) || 
    b.fullName.toLowerCase().includes(normalizedQuery)
  );
  if (directMatch.length > 0 && normalizedQuery.length >= 3) {
    return directMatch.sort((a, b) => b.score - a.score);
  }

  try {
    const userContext = profile ? `
      CONTEXTE UTILISATEUR :
      - Type : ${profile.type || 'Non spécifié'}
      - Âge : ${profile.age || 'Non spécifié'}
      - Revenus : ${profile.revenus.toLocaleString()} FCFA
      - Objectifs : ${profile.objectifs.join(', ')}
    ` : 'Sans contexte profil.';

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Modèle ultra-rapide et performant
      messages: [
        { 
          role: 'system', 
          content: `Tu es l'Analyste IA de BankCompare CI. Retourne uniquement les IDs des banques ivoiriennes les plus pertinentes parmi cette liste (séparés par des virgules) pour la requête.
          LISTE : ${banks.map(b => `${b.id}:${b.name}`).join(',')}
          ${userContext}`
        },
        { role: 'user', content: query }
      ],
      temperature: 0,
      max_tokens: 50 // Limitation des jetons pour plus de vitesse
    });

    const content = response.choices[0].message.content || 'none';
    if (content.toLowerCase() === 'none') return [];

    const rawIds = content.split(/[,;\s]+/).map(id => id.trim().toLowerCase());
    const validIds = rawIds.filter(id => banks.some(b => b.id === id));
    
    return validIds.map(id => banks.find(b => b.id === id)).filter((b): b is Bank => !!b);
  } catch (error) {
    console.error('AI Fast Search Error:', error);
    return banks.filter(b => b.name.toLowerCase().includes(normalizedQuery)).slice(0, 3);
  }
}
