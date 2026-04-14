import { supabase } from '../lib/supabase';
import { banks } from '../data/banks';

export async function seedBanksToSupabase() {
  console.log('Starting seeding...');
  
  for (const bank of banks) {
    const { error } = await supabase
      .from('banks')
      .upsert({
        id: bank.id,
        name: bank.name,
        full_name: bank.fullName,
        logo: bank.logo,
        score: bank.score,
        monthly_cost: bank.monthlyCost,
        yearly_cost: bank.yearlyCost,
        features: bank.features,
        advantages: bank.advantages,
        disadvantages: bank.disadvantages,
        app_rating: bank.appRating,
        card_types: bank.cardTypes,
        fees: bank.fees,
        services: bank.services,
        reviews: bank.reviews,
        is_recommended: bank.isRecommended || false
      });

    if (error) {
      console.error(`Error seeding bank ${bank.name}:`, error);
    } else {
      console.log(`Successfully seeded ${bank.name}`);
    }
  }
  
  console.log('Seeding complete.');
}
