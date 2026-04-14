import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Check, 
  TrendingDown, 
  Wallet, 
  Calendar, 
  Building2,
  BarChart3,
  RefreshCw,
  ExternalLink,
  MessageCircle,
  Sparkles,
  ChevronRight,
  CreditCard,
  ArrowRightLeft,
  Smartphone,
  PiggyBank
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { ScoreCircle } from '@/components/ui/custom/ScoreCircle';
import { ProgressBar } from '@/components/ui/custom/ProgressBar';
import type { Recommendation } from '@/types';
import { banks } from '@/data/banks';
import { useAuthStore } from '@/stores/useAuthStore';
import { useHistoryStore } from '@/stores/useHistoryStore';

interface ResultsProps {
  recommendation: Recommendation | null;
  onViewDetails: (bankId: string) => void;
  onCompareOthers: () => void;
  onModifyProfile: () => void;
  onOpenChat: () => void;
  profile: any;
}

export function Results({
  recommendation,
  onViewDetails,
  onCompareOthers,
  onModifyProfile,
  onOpenChat,
  profile,
}: ResultsProps) {
  const navigate = useNavigate();
  if (!recommendation) {
    return (
      <section className="min-h-screen bg-slate-50 pt-24 pb-12 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
            <Building2 className="w-8 h-8 text-slate-400" />
          </div>
          <p className="text-slate-500">Chargement de votre recommandation...</p>
        </div>
      </section>
    );
  }

  const { bank, score, monthlyCost, yearlyCost, savings, savingsPercentage, justification, explanation } = recommendation;
  const { addReport } = useHistoryStore();
  const hasSaved = useRef(false);

  // Auto-save comparison to history
  useEffect(() => {
    if (recommendation && !hasSaved.current) {
      const title = `Comparaison : ${bank.name}`;
      const content = `Analyse personnalisée pour ${bank.name}\nScore : ${score}/10\nÉconomies : ${Math.round(savings).toLocaleString()} F/an\n\nJustification :\n${justification.join('\n')}\n\nExplication IA :\n${explanation}`;
      
      addReport(title, content);
      hasSaved.current = true;
    }
  }, [recommendation, bank.name, score, savings, justification, explanation, addReport]);

  // Get other banks for comparison
  const otherBanks = banks.filter(b => b.id !== bank.id).slice(0, 3);

  return (
    <section className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            Votre recommandation personnalisée est prête !
          </div>
          <p className="text-slate-600">
            Basé sur votre profil de {bank.name === 'BCI' ? 'salarié' : 'client'} 
            {' '}avec {monthlyCost > 4000 ? '150 000' : '100 000'} FCFA de revenus
          </p>
        </motion.div>

        {/* Main recommendation card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="border-2 border-blue-500 shadow-featured overflow-hidden">
            {/* Recommended badge */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-2 px-4 text-center">
              <div className="flex items-center justify-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">BANQUE RECOMMANDÉE POUR VOTRE PROFIL</span>
              </div>
            </div>

            <CardContent className="p-6 sm:p-8">
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Bank info */}
                <div className="lg:col-span-2">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-slate-100 p-2">
                       {bank.logo ? (
                         <img 
                           src={bank.logo} 
                           alt={bank.name} 
                           className="w-full h-full object-contain"
                           onError={(e) => {
                             (e.target as HTMLImageElement).src = 'https://raw.githubusercontent.com/lucide-react/lucide/main/icons/building-2.svg';
                           }}
                         />
                       ) : (
                         <Building2 className="w-10 h-10 text-blue-600" />
                       )}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-slate-900">{bank.name}</h2>
                      <p className="text-slate-500">{bank.fullName}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                          <Check className="w-3 h-3 mr-1" />
                          Tarifs vérifiés
                        </Badge>
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                          {bank.appRating}/5 sur l&apos;App Store
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Justification */}
                  <div className="space-y-3">
                    <h3 className="font-semibold text-slate-900">Pourquoi cette banque vous convient:</h3>
                    {justification.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-emerald-600" />
                        </div>
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Score and cost */}
                <div className="bg-slate-50 rounded-2xl p-6">
                  <div className="text-center mb-6">
                    <ScoreCircle score={score} size="lg" />
                    <p className="text-sm text-slate-500 mt-2">Score basé sur 50+ critères</p>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-4">
                      <div className="flex items-center gap-2 text-slate-500 mb-1">
                        <Wallet className="w-4 h-4" />
                        <span className="text-sm">Coût mensuel</span>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">
                        {monthlyCost.toLocaleString()} FCFA
                      </p>
                    </div>

                    <div className="bg-white rounded-xl p-4">
                      <div className="flex items-center gap-2 text-slate-500 mb-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm">Coût annuel</span>
                      </div>
                      <p className="text-2xl font-bold text-slate-900">
                        {yearlyCost.toLocaleString()} FCFA
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Savings */}
              {savings > 0 && (
                <div className="mt-8 bg-gradient-to-r from-emerald-50 to-emerald-100 rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center">
                        <TrendingDown className="w-7 h-7 text-white" />
                      </div>
                      <div>
                        <p className="text-emerald-800 font-semibold">ÉCONOMIES RÉALISÉES</p>
                        <p className="text-3xl font-bold text-emerald-600">
                          {Math.round(savings).toLocaleString()} FCFA/an
                        </p>
                      </div>
                    </div>
                    <div className="w-full sm:w-64">
                      <ProgressBar 
                        value={savingsPercentage} 
                        max={100}
                        label={`${Math.round(savingsPercentage)}% d'économies`}
                        color="success"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* AI Explanation / Paywall */}
              <div className="mt-6 relative overflow-hidden rounded-xl border border-blue-100 bg-blue-50/50">
                {!useAuthStore.getState().isPremium ? (
                  <>
                    <div className="absolute inset-0 bg-white/40 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mb-3">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-600"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                      </div>
                      <h3 className="font-bold text-slate-900 mb-1">Analyse Synthétique Bloquée</h3>
                      <p className="text-sm text-slate-600 max-w-sm mb-4">
                        Passez au plan Premium pour lire l'analyse détaillée générée par l'IA concernant votre profil et cette banque spécifique.
                      </p>
                      <Button onClick={() => window.location.href = '/tarifs'} className="bg-amber-500 hover:bg-amber-600">
                        Débloquer pour 2000 F/mois
                      </Button>
                    </div>
                    <div className="p-4 flex items-start gap-3 opacity-30 select-none">
                      <Sparkles className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                      <div className="space-y-2 w-full">
                        <div className="h-4 bg-slate-300 rounded w-3/4"></div>
                        <div className="h-4 bg-slate-300 rounded w-full"></div>
                        <div className="h-4 bg-slate-300 rounded w-5/6"></div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="p-4 flex items-start gap-3 relative">
                    <Sparkles className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-emerald-800 mb-1 flex items-center gap-2">
                        Généré par Claude <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 shadow-none -mt-0.5 h-5 border-0">Premium</Badge>
                      </h4>
                      <p className="text-blue-900 text-sm leading-relaxed">{explanation}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => onViewDetails(bank.id)}
                  className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 py-6"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Ouvrir un compte chez {bank.name}
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={onCompareOthers}
                  className="flex-1 py-6 border-2"
                >
                  <BarChart3 className="w-5 h-5 mr-2" />
                  Comparer avec d&apos;autres
                </Button>
              </div>

              <div className="mt-4 flex items-center justify-center gap-4">
                <button 
                  onClick={onModifyProfile}
                  className="text-slate-500 hover:text-slate-700 text-sm flex items-center gap-1"
                >
                  <RefreshCw className="w-4 h-4" />
                  Modifier mon profil
                </button>
                <button 
                  onClick={onOpenChat}
                  className="text-blue-500 hover:text-blue-700 text-sm flex items-center gap-1"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuter avec l&apos;assistant
                </button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Other options */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12"
        >
          <h3 className="text-xl font-semibold text-slate-900 mb-6">Autres options à considérer</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {otherBanks.map((otherBank) => (
              <Card 
                key={otherBank.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onViewDetails(otherBank.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center p-1 shadow-sm border border-slate-100 overflow-hidden">
                      {otherBank.logo ? (
                        <img 
                          src={otherBank.logo} 
                          alt={otherBank.name} 
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://cdn-icons-png.flaticon.com/512/2830/2830284.png';
                          }}
                        />
                      ) : (
                        <Building2 className="w-5 h-5 text-slate-500" />
                      )}
                    </div>
                    <ScoreCircle score={otherBank.score} size="sm" showStars={false} />
                  </div>
                  <h4 className="font-semibold text-slate-900">{otherBank.name}</h4>
                  <p className="text-sm text-slate-500 mb-3">
                    {otherBank.monthlyCost.toLocaleString()} FCFA/mois
                  </p>
                  <div className="flex items-center text-blue-600 text-sm">
                    <span>Voir les détails</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
        {/* Dynamic Next Steps */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5, delay: 0.4 }}
           className="mt-12 p-8 rounded-3xl bg-slate-900 text-white relative overflow-hidden"
        >
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <Badge className="bg-blue-500 hover:bg-blue-600 border-0 mb-4 px-3 py-1">Étape Suivante Conseillée</Badge>
              {profile.type === 'diaspora' ? (
                <>
                  <h3 className="text-2xl font-bold mb-3">Maximisez vos transferts 🌍</h3>
                  <p className="text-slate-400 mb-6">En tant que membre de la Diaspora, nous vous conseillons d'analyser les frais de change entre {bank.name} et les solutions Mobile Money.</p>
                  <Button onClick={() => navigate('/analyste-premium')} className="bg-white text-slate-900 hover:bg-slate-100">
                    Lancer l'Analyste Premium <ArrowRightLeft className="w-4 h-4 ml-2" />
                  </Button>
                </>
              ) : profile.type === 'etudiant' || profile.age < 26 ? (
                <>
                  <h3 className="text-2xl font-bold mb-3">Anticipez vos projets 🎓</h3>
                  <p className="text-slate-400 mb-6">Profitez des taux avantageux pour votre avenir. Simulez l'évolution de votre épargne avec {bank.name}.</p>
                  <Button onClick={() => navigate('/simulateur')} className="bg-white text-slate-900 hover:bg-slate-100">
                    Ouvrir le Simulateur <PiggyBank className="w-4 h-4 ml-2" />
                  </Button>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-bold mb-3">Financez vos rêves 🏠</h3>
                  <p className="text-slate-400 mb-6">Votre profil de {profile.type === 'fonctionnaire' ? 'fonctionnaire' : 'salarié'} vous donne accès à des taux de crédit exclusifs.</p>
                  <Button onClick={() => navigate('/simulateur-credit')} className="bg-white text-slate-900 hover:bg-slate-100">
                    Simuler un Crédit <CreditCard className="w-4 h-4 ml-2" />
                  </Button>
                </>
              )}
            </div>
            <div className="w-full md:w-1/3 flex justify-center">
               <div className="w-32 h-32 bg-blue-500/20 rounded-full flex items-center justify-center animate-pulse">
                  <Smartphone className="w-16 h-16 text-blue-400" />
               </div>
            </div>
          </div>
          {/* Decorative background circle */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl" />
        </motion.div>

        {/* Disclaimer */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-sm text-slate-400 mt-12"
        >
          <span className="text-amber-500">*</span> Simulation indicative basée sur les tarifs en vigueur. 
          Les tarifs réels peuvent varier selon les conditions des banques.
        </motion.p>
      </div>
    </section>
  );
}
