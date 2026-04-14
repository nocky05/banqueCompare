import { Check, Crown, CreditCard, Sparkles, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useAuthStore } from '@/stores/useAuthStore';

export function Pricing() {
  const { isPremium, loginAsPremium } = useAuthStore();

  const handleSubscribe = () => {
    // Simuler le passage sur Stripe
    toast.success('Redirection vers Stripe...', {
      description: 'Ceci est une simulation de paiement.'
    });
    // Simuler le retour réussi de Stripe
    setTimeout(() => {
      loginAsPremium();
      toast.success('Paiement réussi', {
        description: 'Bienvenue dans le plan Premium !'
      });
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-slate-900 mb-4"
          >
            Choisissez votre intelligence bancaire
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto"
          >
            Passez à la vitesse supérieure avec notre IA financière et économisez en moyenne 40 000 FCFA par an.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* Plan Gratuit */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="h-full border-2 border-transparent">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Standard</h2>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold text-slate-900">0 F</span>
                  <span className="text-slate-500">/pour toujours</span>
                </div>
                <p className="text-slate-600 mb-8">
                  Idéal pour une comparaison rapide des offres de base.
                </p>
                <Button variant="outline" className="w-full mb-8 h-12" disabled>
                  {isPremium ? "Inclus" : "Votre plan actuel"}
                </Button>
                <div className="space-y-4">
                  <Feature text="Comparaison de limites de base" checked />
                  <Feature text="Accès aux fiches de 2 banques max" checked />
                  <Feature text="Critères de sélection basiques" checked />
                  <Feature text="Simulateur d'épargne" checked={false} />
                  <Feature text="Analyse patrimoniale par l'IA" checked={false} />
                  <Feature text="Dashboard d'historique privé" checked={false} />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Plan Premium */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="h-full border-2 border-amber-400 shadow-2xl relative bg-gradient-to-b from-white to-amber-50/30">
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-amber-400 to-amber-600 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-md">
                <Crown className="w-4 h-4" /> LE CHOIX EXPERT
              </div>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-2 flex items-center gap-2">
                  Premium <Sparkles className="w-5 h-5 text-amber-500" />
                </h2>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold text-slate-900">2 000 F</span>
                  <span className="text-slate-500">/mois</span>
                </div>
                <p className="text-slate-600 mb-8">
                  La puissance de l'IA Claude pour gérer votre patrimoine.
                </p>
                <Button 
                  onClick={handleSubscribe}
                  disabled={isPremium}
                  className="w-full mb-8 h-12 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg border-0"
                >
                  <CreditCard className="w-5 h-5 mr-2" />
                  {isPremium ? "Vous êtes Premium" : "Passer Premium"}
                </Button>
                <div className="space-y-4">
                  <Feature text="Comparaison illimitée de 10+ banques" checked />
                  <Feature text="Fiches détaillées & frais cachés" checked />
                  <Feature text="Recherche multicritères avancée" checked />
                  <Feature text="Simulateur d'épargne (Intérêts composés)" checked highlight />
                  <Feature text="Analyse patrimoniale par l'IA (Claude 3.5)" checked highlight />
                  <Feature text="Espace Dashboard & Historique pdf" checked highlight />
                </div>
              </CardContent>
            </Card>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function Feature({ text, checked, highlight = false }: { text: string, checked: boolean, highlight?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      {checked ? (
        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${highlight ? 'bg-amber-100' : 'bg-emerald-100'}`}>
          <Check className={`w-3 h-3 ${highlight ? 'text-amber-600' : 'text-emerald-600'}`} />
        </div>
      ) : (
        <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 bg-slate-100">
          <X className="w-3 h-3 text-slate-400" />
        </div>
      )}
      <span className={`${checked ? 'text-slate-700' : 'text-slate-400'} ${highlight ? 'font-medium' : ''}`}>
        {text}
      </span>
    </div>
  );
}
