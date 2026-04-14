import { useState, useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Sparkles, Percent, Calendar, Calculator, Info, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { useAuthStore } from '@/stores/useAuthStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { useNavigate } from 'react-router-dom';
import { getAIChatResponse } from '@/services/aiChat';
import { cn } from '@/lib/utils';
import type { CreditType } from '../types';

export function CreditSimulator() {
  const { isPremium } = useAuthStore();
  const { profile } = useProfileStore();
  const navigate = useNavigate();

  const [type, setType] = useState<CreditType>('conso');
  const [amount, setAmount] = useState(5000000);
  const [duration, setDuration] = useState(36); // months
  const [interestRate, setInterestRate] = useState(8.5);
  const [insuranceRate, setInsuranceRate] = useState(0.4);

  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  const simulation = useMemo(() => {
    const monthlyRate = (interestRate / 100) / 12;
    const monthlyInsurance = (amount * (insuranceRate / 100)) / 12;
    
    let monthlyPayment = 0;
    if (monthlyRate === 0) {
      monthlyPayment = amount / duration;
    } else {
      monthlyPayment = (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -duration));
    }

    const totalMonthlyPayment = monthlyPayment + monthlyInsurance;
    const totalCost = (totalMonthlyPayment * duration);
    const totalInterest = totalCost - amount - (monthlyInsurance * duration);
    const totalInsurance = monthlyInsurance * duration;
    
    // Check debt ratio if profile revenus available
    const debtRatio = profile.revenus > 0 ? (totalMonthlyPayment / profile.revenus) * 100 : 0;

    // Generate chart data (balance over time)
    const chartData = [];
    let remainingBalance = amount;
    for (let i = 0; i <= duration; i++) {
        if (i > 0) {
            const interestForMonth = remainingBalance * monthlyRate;
            const principalForMonth = monthlyPayment - interestForMonth;
            remainingBalance = Math.max(0, remainingBalance - principalForMonth);
        }
        chartData.push({
            month: i,
            balance: Math.round(remainingBalance),
            paidPrincipal: Math.round(amount - remainingBalance)
        });
    }

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalMonthlyPayment: Math.round(totalMonthlyPayment),
      totalCost: Math.round(totalCost),
      totalInterest: Math.round(totalInterest),
      totalInsurance: Math.round(totalInsurance),
      debtRatio,
      chartData
    };
  }, [amount, duration, interestRate, insuranceRate, profile.revenus, type]);

  const handleGetAiAnalysis = async () => {
    if (!isPremium) {
      navigate('/tarifs');
      return;
    }

    setIsAiLoading(true);
    setAiAnalysis(null);
    try {
      const prompt = `Analyse ce projet de crédit pour un profil ${profile.type} gagnant ${profile.revenus.toLocaleString()} FCFA/mois :
      - Type : ${type}
      - Montant : ${amount.toLocaleString()} FCFA
      - Durée : ${duration} mois
      - Taux : ${interestRate}%
      - Mensualité totale : ${simulation.totalMonthlyPayment.toLocaleString()} FCFA
      - Taux d'endettement : ${simulation.debtRatio.toFixed(1)}%
      
      Donne un avis expert sur la faisabilité, les risques éventuels (notamment si endettement > 33%) et une astuce pour négocier avec la banque en Côte d'Ivoire. Sois précis et professionnel.`;

      const response = await getAIChatResponse([{ role: 'user', content: prompt }]);
      setAiAnalysis(response);

      // Sauvegarder dans l'historique
      try {
        const { useHistoryStore } = await import('@/stores/useHistoryStore');
        const { addReport } = useHistoryStore.getState();
        await addReport(
          `Analyse Crédit ${type.charAt(0).toUpperCase() + type.slice(1)} - ${amount.toLocaleString()} F`,
          `Rapport de Simulation :\nMontant : ${amount.toLocaleString()} FCFA\nDurée : ${Math.floor(duration/12)} ans\nTaux : ${interestRate}%\nMensualité : ${simulation.totalMonthlyPayment.toLocaleString()} FCFA\nTaux d'endettement : ${simulation.debtRatio.toFixed(1)}%\n\nSynthèse Expert :\n${response}`
        );
      } catch (err) {
        console.error('Erreur sauvegarde historique:', err);
      }
    } catch (e) {
      setAiAnalysis("Désolé, l'analyse IA est indisponible.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-2">
              Simulateur de Crédit <Calculator className="w-8 h-8 text-blue-600" />
            </h1>
            <p className="text-slate-600 mt-2">Évaluez vos mensualités et votre capacité d'emprunt en quelques clics.</p>
          </div>
          
          <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
            {(['conso', 'immobilier', 'auto', 'scolaire'] as CreditType[]).map((t) => (
              <button
                key={t}
                onClick={() => {
                    setType(t);
                    if (t === 'immobilier') {
                        setAmount(25000000);
                        setDuration(180);
                        setInterestRate(6.5);
                    } else if (t === 'auto') {
                        setAmount(8000000);
                        setDuration(48);
                        setInterestRate(9);
                    } else if (t === 'scolaire') {
                        setAmount(500000);
                        setDuration(10);
                        setInterestRate(7.5);
                    } else {
                        setAmount(5000000);
                        setDuration(36);
                        setInterestRate(8.5);
                    }
                }}
                className={cn(
                  "px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all capitalize whitespace-nowrap",
                  type === t ? "bg-blue-600 text-white shadow-md" : "text-slate-600 hover:bg-slate-100"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Controls */}
          <Card className="lg:col-span-1 shadow-md border-0 bg-white">
            <CardContent className="p-6 space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Montant du prêt (FCFA)</label>
                  <span className="font-bold text-blue-600">{amount.toLocaleString()}</span>
                </div>
                <Slider
                  value={[amount]}
                  max={type === 'immobilier' ? 150000000 : 25000000}
                  min={type === 'immobilier' ? 5000000 : 500000}
                  step={500000}
                  onValueChange={(v) => setAmount(v[0])}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Durée (Mois)</label>
                  <span className="font-bold text-blue-600">{duration} mois</span>
                </div>
                <Slider
                  value={[duration]}
                  max={type === 'immobilier' ? 300 : 60}
                  min={6}
                  step={6}
                  onValueChange={(v) => setDuration(v[0])}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Taux d'intérêt annuel (%)</label>
                  <span className="font-bold text-emerald-600">{interestRate}%</span>
                </div>
                <Slider
                  value={[interestRate]}
                  max={18}
                  min={4}
                  step={0.1}
                  onValueChange={(v) => setInterestRate(v[0])}
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-slate-700">Assurance emprunteur (%)</label>
                  <span className="font-bold text-slate-600">{insuranceRate}%</span>
                </div>
                <Slider
                  value={[insuranceRate]}
                  max={2}
                  min={0.1}
                  step={0.05}
                  onValueChange={(v) => setInsuranceRate(v[0])}
                />
              </div>

              {profile.revenus > 0 && (
                <div className="pt-4 border-t border-slate-100 space-y-4">
                    <div className="flex justify-between items-center">
                        <span className="text-sm text-slate-500">Taux d'endettement</span>
                        <Badge className={cn(
                            simulation.debtRatio > 33 ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700",
                            "border-0"
                        )}>
                            {simulation.debtRatio.toFixed(1)}%
                        </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-xs text-slate-500">Capacité maximale (33%)</span>
                        <span className="text-xs font-bold text-slate-700">{(profile.revenus * 0.33).toLocaleString()} F</span>
                    </div>
                    {simulation.debtRatio > 33 && (
                      <div className="p-3 bg-red-50 border border-red-100 rounded-lg">
                        <p className="text-[10px] text-red-700 leading-tight">
                          Attention : Votre mensualité dépasse le seuil suggéré de 33%. Tentez d'allonger la durée ou de réduire le montant pour favoriser l'éligibilité.
                        </p>
                      </div>
                    )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Area */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-white border-b-4 border-blue-600 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 text-slate-500 mb-2">
                    <Calendar className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">Mensualité Totale</span>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 leading-none">
                    {simulation.totalMonthlyPayment.toLocaleString()} <span className="text-lg font-bold">FCFA</span>
                  </h2>
                  <p className="text-xs text-slate-400 mt-2 italic">Assurance incluse</p>
                </CardContent>
              </Card>

              <Card className="bg-white border-b-4 border-emerald-600 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 text-slate-500 mb-2">
                    <Percent className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">Coût Total du Crédit</span>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 leading-none">
                    {simulation.totalCost.toLocaleString()} <span className="text-lg font-bold">FCFA</span>
                  </h2>
                  <p className="text-xs text-emerald-600 mt-2 font-medium">Dont {simulation.totalInterest.toLocaleString()} F d'intérêts</p>
                </CardContent>
              </Card>
            </div>

            {/* Amortization Chart */}
            <Card className="shadow-md border-0 bg-white">
              <CardHeader className="border-b border-slate-50 pb-4">
                <CardTitle className="text-lg font-bold flex items-center justify-between">
                  Amortissement du prêt
                  <div className="flex gap-4">
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                        <span className="text-[10px] text-slate-500 font-normal">Capital remboursé</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                        <span className="text-[10px] text-slate-500 font-normal">Capital restant</span>
                    </div>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="h-[250px] w-full">
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={simulation.chartData}>
                      <defs>
                        <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" hide />
                      <YAxis hide />
                      <Tooltip 
                        formatter={(val) => [`${val.toLocaleString()} F`, '']}
                        labelFormatter={(label) => `Mois ${label}`}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area type="monotone" dataKey="paidPrincipal" stroke="#3b82f6" strokeWidth={3} fill="url(#colorPaid)" />
                      <Area type="monotone" dataKey="balance" stroke="#e2e8f0" strokeWidth={1} fill="#f8fafc" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 flex justify-between text-[11px] text-slate-400 font-medium px-2">
                    <span>DÉBUT</span>
                    <span>MOYENNE ÉCHÉANCE</span>
                    <span>FIN DE PRÊT</span>
                </div>
              </CardContent>
            </Card>

            {/* IA Expert Analysis */}
            <Card className="border border-blue-100 bg-blue-50/50 shadow-sm overflow-hidden">
                <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-200">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-lg">ExpertIA Crédit</h3>
                                <p className="text-sm text-slate-600">Obtenez un audit complet de votre dossier par notre intelligence artificielle.</p>
                            </div>
                        </div>
                        <Button
                            onClick={handleGetAiAnalysis}
                            disabled={isAiLoading}
                            className="bg-slate-900 hover:bg-slate-800 text-white shadow-xl shadow-slate-200 px-6 h-12"
                        >
                            {isAiLoading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                            {isPremium ? "Analyser mon projet" : "Débloquer l'Expert"}
                        </Button>
                    </div>

                    {aiAnalysis && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="mt-6 p-5 bg-white rounded-2xl border border-blue-100 shadow-inner"
                        >
                            <div className="flex items-center gap-2 mb-3 text-blue-600 font-bold text-sm uppercase tracking-widest">
                                <Info className="w-4 h-4" /> Analyse Stratégique
                            </div>
                            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                                {aiAnalysis}
                            </p>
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
