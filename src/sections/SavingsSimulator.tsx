import { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Sparkles, Loader2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/stores/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { getAIChatResponse } from '@/services/aiChat';
import { cn } from '@/lib/utils';

export function SavingsSimulator() {
  const { isPremium } = useAuthStore();
  const navigate = useNavigate();

  const [initialDeposit, setInitialDeposit] = useState(100000);
  const [monthlyDeposit, setMonthlyDeposit] = useState(25000);
  const [years, setYears] = useState(10);
  const [interestRate, setInterestRate] = useState(4.5);

  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const data = useMemo(() => {
    let currentBalance = initialDeposit;
    let baselineBalance = initialDeposit; // Comparaison avec taux standard 3.5%
    let totalInvested = initialDeposit;
    const result = [];
    const baselineRate = 3.5;

    // Point de départ (Année 0)
    result.push({
      year: 'Départ',
      capital: totalInvested,
      interets: 0,
      total: currentBalance,
      baselineTotal: baselineBalance
    });

    for (let i = 1; i <= years; i++) {
        // Simulation mois par mois pour plus de précision (capitalisation mensuelle)
        for (let m = 1; m <= 12; m++) {
            totalInvested += monthlyDeposit;
            // Taux choisi
            currentBalance = (currentBalance + monthlyDeposit) * (1 + (interestRate / 100) / 12);
            // Taux de référence (BCEAO standard)
            baselineBalance = (baselineBalance + monthlyDeposit) * (1 + (baselineRate / 100) / 12);
        }

        result.push({
            year: `${i} an${i > 1 ? 's' : ''}`,
            capital: totalInvested,
            interets: Math.max(0, Math.round(currentBalance) - totalInvested),
            total: Math.round(currentBalance),
            baselineTotal: Math.round(baselineBalance)
        });
    }
    return result;
  }, [initialDeposit, monthlyDeposit, years, interestRate]);

  const finalAmount = data[data.length - 1].total;
  const totalInterests = data[data.length - 1].interets;

  const handleGetAiAdvice = async () => {
    if (!isPremium) {
      navigate('/tarifs');
      return;
    }

    setIsAiLoading(true);
    setAiAdvice(null);
    try {
      const prompt = `Agis comme un conseiller financier expert de la plateforme BanqueCompare. 
L'utilisateur souhaite investir un capital initial de ${initialDeposit.toLocaleString()} FCFA, 
avec des versements mensuels de ${monthlyDeposit.toLocaleString()} FCFA, 
sur une durée de ${years} ans, à un taux estimé de ${interestRate}%. 
À terme, il obtiendra un capital total de ${finalAmount.toLocaleString()} FCFA dont ${totalInterests.toLocaleString()} FCFA d'intérêts cumulés.
Fais-lui un court bilan qualitatif de sa stratégie en 3 ou 4 phrases maximum. Sois encourageant, donne une astuce pour diversifier, et parle avec un ton premium et sûr.`;

      const response = await getAIChatResponse([{ role: 'user', content: prompt }]);
      setAiAdvice(response);

      // Sauvegarder dans l'historique
      try {
        const { useHistoryStore } = await import('@/stores/useHistoryStore');
        const { addReport } = useHistoryStore.getState();
        await addReport(
          `Plan Épargne Pro - ${finalAmount.toLocaleString()} F`,
          `Simulation Épargne :\nCapital Initial : ${initialDeposit.toLocaleString()} FCFA\nVers. Mensuel : ${monthlyDeposit.toLocaleString()} FCFA\nDurée : ${years} ans\nIntérêts : ${totalInterests.toLocaleString()} FCFA\n\nConseils de l'IA :\n${response}`
        );
      } catch (err) {
        console.error('Erreur sauvegarde historique:', err);
      }
    } catch (e) {
      setAiAdvice("Désolé, l'IA est indisponible pour le moment.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
            Simulateur d'Épargne <Sparkles className="w-6 h-6 text-emerald-500" />
          </h1>
          <p className="text-slate-600 mt-2">Prévoyez la croissance de votre patrimoine grâce aux intérêts composés.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Controls */}
          <Card className="lg:col-span-1 shadow-md border-0 bg-white">
            <CardContent className="p-6 space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Apport initial (FCFA)</label>
                  <span className="font-semibold text-blue-600">{initialDeposit.toLocaleString()}</span>
                </div>
                <Slider
                  value={[initialDeposit]}
                  max={5000000}
                  step={50000}
                  onValueChange={(v) => setInitialDeposit(v[0])}
                  disabled={!isPremium}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Versement mensuel (FCFA)</label>
                  <span className="font-semibold text-blue-600">{monthlyDeposit.toLocaleString()}</span>
                </div>
                <Slider
                  value={[monthlyDeposit]}
                  max={1000000}
                  step={5000}
                  onValueChange={(v) => setMonthlyDeposit(v[0])}
                  disabled={!isPremium}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Durée (Années)</label>
                  <span className="font-semibold text-blue-600">{years}</span>
                </div>
                <Slider
                  value={[years]}
                  max={30}
                  step={1}
                  onValueChange={(v) => setYears(v[0])}
                  disabled={!isPremium}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700 flex items-center gap-1">
                    Taux d'intérêt estimé (%)
                    {!isPremium && <Lock className="w-3 h-3 text-amber-500" />}
                  </label>
                  <span className="font-semibold text-emerald-600">{interestRate}%</span>
                </div>
                {isPremium ? (
                  <Slider
                    value={[interestRate]}
                    max={15}
                    step={0.1}
                    onValueChange={(v) => setInterestRate(v[0])}
                  />
                ) : (
                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-100 mt-2">
                    <p className="text-xs text-amber-800">Taux bloqué à 4.5% (Livret classique). Passez Premium pour simuler des placements boursiers (jusqu'à 15%).</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Chart & Results */}
          <div className="lg:col-span-2 space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-blue-600 to-blue-700 text-white border-0 shadow-lg relative overflow-hidden">
                <CardContent className="p-6">
                  <p className="text-blue-100 font-medium mb-1 text-sm">Capital final estimé</p>
                  <h2 className="text-2xl md:text-3xl font-bold">{finalAmount.toLocaleString()} <span className="text-lg">F</span></h2>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 shadow-lg relative overflow-hidden">
                <CardContent className="p-6">
                  <p className="text-emerald-100 font-medium mb-1 text-sm">Intérêts cumulés</p>
                  <h2 className="text-2xl md:text-3xl font-bold">+{totalInterests.toLocaleString()} <span className="text-lg">F</span></h2>
                </CardContent>
              </Card>

              <Card className="bg-white border border-blue-100 shadow-lg relative overflow-hidden group">
                <CardContent className="p-6">
                  <p className="text-slate-500 font-medium mb-1 text-sm">Gain vs Standard (3.5%)</p>
                  <h2 className={cn(
                    "text-2xl md:text-3xl font-bold",
                    finalAmount > data[data.length - 1].baselineTotal ? "text-blue-600" : "text-slate-400"
                  )}>
                    +{Math.max(0, finalAmount - data[data.length - 1].baselineTotal).toLocaleString()} <span className="text-lg">F</span>
                  </h2>
                  <div className="absolute bottom-0 left-0 h-1 bg-blue-500 transition-all duration-500 w-0 group-hover:w-full" />
                </CardContent>
              </Card>
            </div>

            <Card className="shadow-md border-0 bg-white relative">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                   <h3 className="text-lg font-semibold text-slate-900">Évolution de votre patrimoine</h3>
                   <div className="flex gap-4">
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-blue-500" />
                        <span className="text-xs text-slate-500">Votre plan</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-slate-200" />
                        <span className="text-xs text-slate-500">Standard</span>
                      </div>
                   </div>
                </div>
                <div className="h-[320px] w-full">
                  {!isPremium && years > 10 ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 bg-white/60 backdrop-blur-sm z-10 rounded-xl">
                      <Lock className="w-12 h-12 text-amber-500 mb-4" />
                      <h3 className="text-xl font-bold text-slate-900 mb-2">Simulation longue durée restreinte</h3>
                      <p className="text-center text-slate-600 mb-6 max-w-md">Les projections supérieures à 10 ans et les taux personnalisés nécessitent une analyse IA poussée disponible via l'abonnement Premium.</p>
                      <Button onClick={() => navigate('/tarifs')} className="bg-amber-500 hover:bg-amber-600">Débloquer le Simulateur Pro</Button>
                    </div>
                  ) : null}
                  <ResponsiveContainer width="100%" height={320}>
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                         <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="year" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#64748b', fontSize: 11 }} 
                        interval={Math.ceil(years / 5)}
                      />
                      <YAxis 
                        tickFormatter={(val) => val >= 1000000 ? `${(val / 1000000).toFixed(1)}M` : `${val/1000}k`} 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fill: '#64748b', fontSize: 11 }} 
                      />
                      <Tooltip
                        formatter={(value: number) => [`${value.toLocaleString()} F`, '']}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area type="monotone" dataKey="baselineTotal" stroke="#cbd5e1" fill="url(#colorBaseline)" strokeWidth={2} name="Standard (3.5%)" />
                      <Area type="monotone" dataKey="total" stroke="#3b82f6" fill="url(#colorTotal)" strokeWidth={3} name="Votre plan" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* AI Advisor Section */}
            <Card className="border border-purple-200 shadow-sm relative overflow-hidden bg-gradient-to-r from-purple-50 to-blue-50">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-600" /> Analyste IA Premium
                    </h3>
                    <p className="text-slate-600 text-sm mt-1">Obtenez une analyse personnalisée de votre projection financière pour optimiser vos rendements.</p>
                  </div>
                  <Button
                    onClick={handleGetAiAdvice}
                    disabled={isAiLoading}
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-md w-full sm:w-auto flex-shrink-0"
                  >
                    {isAiLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                    {isPremium ? "Analyser mon plan" : "Débloquer l'IA"}
                  </Button>
                </div>

                {aiAdvice && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 pt-6 border-t border-purple-100"
                  >
                    <div className="bg-white rounded-xl p-5 shadow-sm border border-purple-100">
                      <h4 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Conclusion de l'Expert
                      </h4>
                      <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-line">
                        {aiAdvice}
                      </p>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </section>
  );
}
