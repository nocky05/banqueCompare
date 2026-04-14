import { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Smartphone, 
  Building2, 
  ArrowRightLeft, 
  ShieldCheck, 
  TrendingUp,
  Info,
  Loader2,
  ChevronRight,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/stores/useAuthStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { useNavigate } from 'react-router-dom';
import { getAIChatResponse } from '@/services/aiChat';
import { mobileMoneyProviders } from '@/data/mobileMoney';
import { cn } from '@/lib/utils';

export function AnalystePremium() {
  const { isPremium } = useAuthStore();
  const { profile } = useProfileStore();
  const navigate = useNavigate();

  const [transactionAmount, setTransactionAmount] = useState(50000);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  const mmComparison = useMemo(() => {
    return mobileMoneyProviders.map(provider => {
        let fee = 0;
        if (provider.id === 'wave') {
            fee = transactionAmount * 0.01;
        } else if (provider.paliers) {
            const palier = provider.paliers.find(p => transactionAmount >= p.min && transactionAmount <= p.max);
            fee = palier ? palier.fee : (transactionAmount * 0.02); // fallback
        }
        return { ...provider, fee };
    });
  }, [transactionAmount]);

  const bankFeeEstimate = useMemo(() => {
    if (profile.userBankDetails && profile.userBankDetails.withdrawalFee > 0) {
        return profile.userBankDetails.withdrawalFee;
    }
    // fallback moyen UEMOA
    return transactionAmount > 100000 ? 500 : 250; 
  }, [transactionAmount, profile.userBankDetails]);

  const handleGetAiAnalysis = async (providerName: string) => {
    if (!isPremium) {
      navigate('/tarifs');
      return;
    }

    setIsAiLoading(true);
    setAiAnalysis(null);
    try {
      const bankContext = profile.userBankDetails?.name 
        ? `sa banque actuelle (${profile.userBankDetails.name}, frais de retrait: ${profile.userBankDetails.withdrawalFee} F)` 
        : "une banque classique";

      const prompt = `En tant qu'analyste Fintech expert en Côte d'Ivoire, compare l'utilisation de ${bankContext} vs ${providerName} pour un utilisateur ${profile.type} gérant environ ${profile.revenus.toLocaleString()} FCFA/mois. 
      L'utilisateur veut faire une opération de ${transactionAmount.toLocaleString()} FCFA.
      Mentionne spécifiquement l'avantage "Bank to Wallet" et donne une stratégie pour optimiser ses frais mensuels en mixant les deux. Sois stratégique et donne un chiffre d'économie estimé.`;

      const response = await getAIChatResponse([{ role: 'user', content: prompt }]);
      setAiAnalysis(response);
    } catch (e) {
      setAiAnalysis("L'analyse IA est temporairement indisponible.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-10 text-center space-y-4">
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 border-0 px-4 py-1">
            <Sparkles className="w-3 h-3 mr-2" /> Espace Expert Premium
          </Badge>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">
            Analyste IA Premium <span className="text-blue-600">&</span> Mobile Money
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg font-medium">
            Optimisez votre mix financier : Bank vs Mobile Money. 
            Économisez sur chaque transfert et retrait.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Comparison Controller */}
          <Card className="lg:col-span-4 border-slate-200 shadow-sm">
            <CardHeader className="border-b border-slate-50">
              <CardTitle className="text-lg flex items-center gap-2">
                <ArrowRightLeft className="w-5 h-5 text-blue-600" />
                Simulateur de flux
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-medium">
                  <span className="text-slate-600">Montant de l'opération</span>
                  <span className="text-blue-600 font-bold">{transactionAmount.toLocaleString()} FCFA</span>
                </div>
                <input 
                  type="range"
                  min="500"
                  max="500000"
                  step="500"
                  value={transactionAmount}
                  onChange={(e) => setTransactionAmount(parseInt(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex gap-2">
                    {[5000, 50000, 100000, 250000].map(val => (
                        <button 
                            key={val}
                            onClick={() => setTransactionAmount(val)}
                            className={cn(
                                "flex-1 py-1 px-2 text-[10px] font-bold rounded-md border transition-all",
                                transactionAmount === val ? "bg-blue-600 border-blue-600 text-white shadow-sm" : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                            )}
                        >
                            {val.toLocaleString()}
                        </button>
                    ))}
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl space-y-3">
                <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-600 mt-0.5" />
                    <div>
                        <p className="text-xs font-bold text-slate-900 uppercase tracking-wider">Pourquoi comparer ?</p>
                        <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                            Les banques sont idéales pour les gros montants et la sécurité, 
                            le Mobile Money pour la rapidité et les petits flux quotidiens.
                        </p>
                    </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Results Grid */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="grid sm:grid-cols-3 gap-4">
                {mmComparison.map((provider) => (
                    <Card key={provider.id} className="relative overflow-hidden border-slate-200 hover:border-blue-200 transition-all group">
                        <CardContent className="p-5">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-blue-50 transition-colors">
                                    <Smartphone className="w-6 h-6 text-slate-400 group-hover:text-blue-500" />
                                </div>
                                <Badge variant="secondary" className="text-[10px] font-bold bg-slate-100 text-slate-500">
                                    Frais : {provider.fee.toLocaleString()} F
                                </Badge>
                            </div>
                            <h3 className="font-bold text-slate-900">{provider.name}</h3>
                            <p className="text-[11px] text-slate-500 mt-1">Transfert : {provider.transferFee}</p>
                            
                            <Button 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => handleGetAiAnalysis(provider.name)}
                                className="w-full mt-4 text-xs font-bold text-blue-600 hover:bg-blue-50 hover:text-blue-700 h-8"
                            >
                                Stratégie IA <ChevronRight className="w-3 h-3 ml-1" />
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Comparison vs Bank */}
            <Card className="border-slate-200 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Building2 className="w-5 h-5 text-blue-600" />
                            Contre une banque classique
                        </div>
                        {transactionAmount > 100000 && (
                            <Badge className="bg-emerald-100 text-emerald-700 border-0">Plus avantageux</Badge>
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="space-y-6">
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2 text-slate-600">
                                <Zap className="w-4 h-4 text-amber-500" />
                                <span>Frais d'opération bancaire estimé</span>
                            </div>
                            <span className="font-bold text-slate-900">{bankFeeEstimate.toLocaleString()} FCFA</span>
                        </div>
                        <Progress value={transactionAmount > 100000 ? 100 : 20} className="h-2" />
                        <div className="p-4 rounded-xl bg-blue-50 text-blue-700 text-xs leading-relaxed font-medium">
                            <Info className="w-4 h-4 inline mr-2 mb-0.5" />
                            Les banques africaines (UEMOA) ne facturent pas les virements entrants, 
                            mais peuvent appliquer des frais de retrait fixes de 500F hors réseau. 
                            Le Mobile Money est proportionnel au montant.
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* AI Analysis View */}
            <AnimatePresence>
                {aiAnalysis && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-4"
                    >
                        <Card className="border-blue-600 shadow-xl shadow-blue-50 bg-white relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-5">
                                <Sparkles className="w-32 h-32 text-blue-600" />
                            </div>
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
                                        <TrendingUp className="w-5 h-5 text-white" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-slate-900 text-lg">Optimisation Stratégique</h3>
                                        <p className="text-xs text-blue-600 font-bold uppercase tracking-widest">Analyse Premium en temps réel</p>
                                    </div>
                                </div>
                                <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line space-y-4 font-medium">
                                    {aiAnalysis}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}
            </AnimatePresence>

            {isAiLoading && (
                <div className="flex flex-col items-center justify-center p-12 space-y-4">
                    <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                    <p className="text-slate-500 font-medium animate-pulse">L'IA de BankCompare affine ses conseils...</p>
                </div>
            )}
            
            {!isPremium && !aiAnalysis && (
                <Card className="border-dashed border-2 border-slate-200 bg-slate-50">
                    <CardContent className="p-12 text-center space-y-4">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm">
                            <Sparkles className="w-8 h-8 text-amber-500" />
                        </div>
                        <h3 className="font-bold text-slate-900">Analyse Stratégique Verrouillée</h3>
                        <p className="text-sm text-slate-500 max-w-sm mx-auto">
                            Débloquez la puissance de notre IA pour savoir exactement comment mixer Banque et Mobile Money pour réduire vos frais au maximum.
                        </p>
                        <Button onClick={() => navigate('/tarifs')} className="bg-blue-600 text-white font-bold h-12 px-8 shadow-xl shadow-blue-100">
                            Devenir Membre Premium
                        </Button>
                    </CardContent>
                </Card>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
