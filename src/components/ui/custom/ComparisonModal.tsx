import { useState } from 'react';
import { X, Check, Minus, Download, Calculator, Sparkles, Loader2, Building2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { Bank } from '@/types';
import { ScoreCircle } from './ScoreCircle';
import { getAIChatResponse } from '@/services/aiChat';
import { useHistoryStore } from '@/stores/useHistoryStore';

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  banks: Bank[];
  onSelectBank: (bankId: string) => void;
  className?: string;
}

export function ComparisonModal({
  isOpen,
  onClose,
  banks,
  onSelectBank,
  className
}: ComparisonModalProps) {
  const [aiOpinion, setAiOpinion] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const { addReport } = useHistoryStore();

  const [isDownloading, setIsDownloading] = useState(false);

  if (banks.length === 0) return null;

  const getAiOpinion = async () => {
    setIsAiLoading(true);
    try {
      const names = banks.map(b => b.name).join(' vs ');
      const prompt = `L'utilisateur compare spécifiquement ces banques dans le tableau : ${names}. Fais une conclusion experte, pointue et très courte (3 phrases maximum) pour trancher et l'aider à choisir. Donne un verdict net.`;
      const response = await getAIChatResponse([{ role: 'user', content: prompt }]);
      setAiOpinion(response);
    } catch (e) {
      setAiOpinion("Désolé, l'expert IA est momentanément indisponible.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const comparisonRows = [
    { label: 'Score Global', key: 'score', type: 'score' as const, shortLabel: 'Score' },
    { label: 'Coût mensuel', key: 'monthlyCost', type: 'cost' as const, shortLabel: '/mois' },
    { label: 'Coût annuel', key: 'yearlyCost', type: 'cost' as const, shortLabel: '/an' },
    { label: 'Frais tenue compte', key: 'fees.accountMaintenance', type: 'fee' as const, shortLabel: 'Tenue' },
    { label: 'Frais carte', key: 'fees.cardFee', type: 'fee' as const, shortLabel: 'Carte' },
    { label: 'Retrait même réseau', key: 'fees.withdrawalSameNetwork', type: 'fee' as const, shortLabel: 'Retrait +' },
    { label: 'Retrait autre réseau', key: 'fees.withdrawalOtherNetwork', type: 'fee' as const, shortLabel: 'Retrait -' },
    { label: 'Virement national', key: 'fees.transferNational', type: 'fee' as const, shortLabel: 'Virement' },
    { label: 'Paiement en ligne', key: 'fees.cardPayment', type: 'fee' as const, shortLabel: 'Paiement' },
    { label: 'Retraits gratuits/mois', key: 'services.freeWithdrawalsPerMonth', type: 'text' as const, shortLabel: 'Gratuits' },
    { label: 'Service client', key: 'services.customerServiceHours', type: 'text' as const, shortLabel: 'Service' },
    { label: 'Qualité Application', key: 'appRating', type: 'rating' as const, shortLabel: 'App' },
    { label: 'Application mobile', key: 'services.hasMobileApp', type: 'boolean' as const, shortLabel: 'Mobile' },
    { label: 'E-Banking / Web', key: 'services.hasOnlineBanking', type: 'boolean' as const, shortLabel: 'Web' },
    { label: 'Compte épargne', key: 'services.hasSavingsAccount', type: 'boolean' as const, shortLabel: 'Épargne' },
    { label: 'Produits crédit', key: 'services.hasLoanProducts', type: 'boolean' as const, shortLabel: 'Crédit' },
    { label: 'Sync Mobile Money', key: 'services.hasMobileMoneySync', type: 'boolean' as const, shortLabel: 'Sync MM' },
    { label: 'Biométrie / SMS', key: 'services.hasBiometricSecurity', type: 'boolean' as const, shortLabel: 'Sécu' },
  ];

  const getValue = (bank: Bank, key: string) => {
    const keys = key.split('.');
    let value: any = bank;
    for (const k of keys) {
      value = value?.[k];
    }
    return value;
  };

  // Find best values for highlighting
  const getBestValue = (key: string) => {
    const values = banks.map(b => getValue(b, key));
    if (key.includes('score') || key.includes('appRating') || key.includes('freeWithdrawals')) {
      return Math.max(...values.filter(v => typeof v === 'number'));
    }
    if (key.includes('Cost') || key.includes('Fee') || key.includes('fees.')) {
      return Math.min(...values.filter(v => typeof v === 'number' && v > 0));
    }
    return null;
  };

  // Calculate grid columns based on number of banks
  const getGridCols = () => {
    if (banks.length === 1) return '100px 1fr';
    if (banks.length === 2) return '90px 1fr 1fr';
    return '80px 1fr 1fr 1fr';
  };
  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      // Chargement dynamique de jsPDF si non présent
      if (!(window as any).jspdf) {
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
          script.onload = () => {
            const autoTableScript = document.createElement('script');
            autoTableScript.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.8.1/jspdf.plugin.autotable.min.js";
            autoTableScript.onload = () => resolve();
            autoTableScript.onerror = reject;
            document.head.appendChild(autoTableScript);
          };
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }

      const { jsPDF } = (window as any).jspdf;
      const doc = new jsPDF();

      // En-tête du PDF
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.setTextColor(30, 64, 175); // blue-800
      doc.text("Comparaison Bancaire", 14, 20);
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 116, 139); // slate-500
      doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR')} par BanqueCompare (Dashboard Premium)`, 14, 28);

      let currentY = 40;

      // Avis IA
      if (aiOpinion) {
        doc.setFont("helvetica", "bold");
        doc.setFontSize(13);
        doc.setTextColor(147, 51, 234); // purple-600
        doc.text("Avis de l'Expert IA", 14, currentY);
        
        currentY += 8;
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.setTextColor(30, 41, 59); // slate-800
        const splitOpinion = doc.splitTextToSize(aiOpinion, 180);
        doc.text(splitOpinion, 14, currentY);
        currentY += (splitOpinion.length * 5) + 15;
      }

      // Tableau Comparatif AutoTable
      const tableHeader = ["Critère", ...banks.map(b => b.name)];
      
      const tableBody = comparisonRows.map(row => {
        const rowData = [row.label];
        banks.forEach(bank => {
          let value: any = bank;
          const keys = row.key.split('.');
          for (const k of keys) { value = value?.[k]; }
          
          let displayValue = String(value);
          if (row.type === 'cost' || row.type === 'fee') {
            displayValue = value === 0 ? 'Gratuit' : `${value} FCFA`;
          } else if (row.type === 'boolean') {
            displayValue = value ? 'Oui' : 'Non';
          } else if (row.type === 'rating') {
            displayValue = `${value}/5`;
          } else if (row.type === 'score') {
            displayValue = `${value}/10`;
          }
          rowData.push(displayValue);
        });
        return rowData;
      });

      (doc as any).autoTable({
        startY: currentY,
        head: [tableHeader],
        body: tableBody,
        theme: 'grid',
        headStyles: { fillColor: [37, 99, 235], textColor: 255 },
        styles: { fontSize: 9, cellPadding: 4 },
        columnStyles: {
          0: { fontStyle: 'bold', fillColor: [248, 250, 252] }
        }
      });

      // Téléchargement effectif du PDF
      const pdfName = `Rapport_Comparaison_${new Date().getTime()}.pdf`;
      doc.save(pdfName);

      // Génération du texte pour sauvegarde pure dans le Dashboard (léger pour la bdd locale)
      let textContent = `RAPPORT DE COMPARAISON : BANQUECOMPARE\nDate: ${new Date().toLocaleDateString('fr-FR')}\n\n`;
      if (aiOpinion) textContent += `AVIS IA:\n${aiOpinion}\n\n`;
      banks.forEach(b => textContent += `- ${b.name} (${b.score}/10)\n`);

      addReport(`Comparaison: ${banks.map(b => b.name).join(' vs ')}`, textContent);
    } catch (error) {
      console.error("Erreur génération PDF:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={cn(
        'max-w-[95vw] sm:max-w-3xl lg:max-w-5xl max-h-[95vh] sm:max-h-[90vh] p-0 overflow-hidden',
        className
      )}>
        <DialogHeader className="px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-100 flex-shrink-0">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg sm:text-xl font-semibold flex items-center gap-2">
              <Calculator className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" />
              Comparaison de vos banques
            </DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            {banks.length} banque{banks.length > 1 ? 's' : ''} sélectionnée{banks.length > 1 ? 's' : ''}
          </p>
        </DialogHeader>

        {aiOpinion && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-b border-blue-100 p-4 shrink-0 transition-all">
            <div className="flex items-start gap-3">
              <div className="mt-1 bg-gradient-to-br from-purple-500 to-blue-500 p-1.5 rounded-full shrink-0 shadow-sm">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm text-slate-900 mb-1">Avis de l'Expert IA</h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-line">{aiOpinion}</p>
              </div>
            </div>
          </div>
        )}

        <ScrollArea className="flex-1 max-h-[calc(95vh-180px)] sm:max-h-[60vh]">
          <div className="p-3 sm:p-6 min-w-[500px] sm:min-w-0">
            {/* Header with bank names */}
            <div 
              className="grid gap-2 sm:gap-4 mb-4 sm:mb-6 sticky top-0 z-20 bg-white shadow-sm border-b border-slate-100 pt-3 pb-3 sm:pt-6 sm:pb-4 px-3 sm:px-6 -mx-3 sm:-mx-6 px-4"
              style={{ gridTemplateColumns: getGridCols() }}
            >
              <div className="font-medium text-slate-500 text-xs sm:text-sm flex items-center">Critère</div>
              {banks.map(bank => (
                <div key={bank.id} className="text-center">
                  <div className="w-8 h-8 sm:w-12 sm:h-12 bg-white rounded-lg sm:rounded-xl flex items-center justify-center mx-auto mb-1 sm:mb-2 text-blue-600 shadow-sm border border-slate-100 p-1">
                    {bank.id === 'my-bank' ? (
                      <Building2 className="w-5 h-5 sm:w-7 sm:h-7" />
                    ) : bank.logo ? (
                      <img 
                        src={bank.logo} 
                        alt={bank.name} 
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://raw.githubusercontent.com/lucide-react/lucide/main/icons/building-2.svg';
                        }}
                      />
                    ) : (
                      <span className="text-sm sm:text-lg font-bold">{bank.name[0]}</span>
                    )}
                  </div>
                  <h4 className="font-semibold text-slate-900 text-xs sm:text-sm truncate">{bank.name}</h4>
                  <div className="scale-75 sm:scale-100 origin-center">
                    <ScoreCircle score={bank.score} size="sm" showStars={false} />
                  </div>
                </div>
              ))}
            </div>

            {/* Comparison rows */}
            <div className="space-y-0.5 sm:space-y-1">
              {comparisonRows.map((row, idx) => {
                const bestValue = getBestValue(row.key);
                
                return (
                  <div 
                    key={row.key}
                    className={cn(
                      'grid gap-2 sm:gap-4 py-2 sm:py-3 px-1 sm:px-2 rounded-lg text-xs sm:text-sm',
                      idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'
                    )}
                    style={{ gridTemplateColumns: getGridCols() }}
                  >
                    <div className="font-medium text-slate-700 flex items-center">
                      <span className="hidden sm:inline">{row.label}</span>
                      <span className="sm:hidden">{row.shortLabel}</span>
                    </div>
                    {banks.map(bank => {
                      const value = getValue(bank, row.key);
                      const isBest = value === bestValue && bestValue !== null && bestValue !== undefined;
                      
                      return (
                        <div 
                          key={bank.id} 
                          className={cn(
                            'text-center',
                            isBest && 'font-semibold text-emerald-600'
                          )}
                        >
                          {row.type === 'score' && (
                            <div className="scale-75 sm:scale-100 origin-center">
                              <ScoreCircle score={value} size="sm" showStars={false} />
                            </div>
                          )}
                          {row.type === 'cost' && (
                            <span className={isBest ? 'text-emerald-600 font-semibold' : ''}>
                              <span className="hidden sm:inline">{value.toLocaleString()} FCFA</span>
                              <span className="sm:hidden">{value >= 1000 ? (value/1000).toFixed(0) + 'k' : value}</span>
                            </span>
                          )}
                          {row.type === 'fee' && (
                            value === 0 ? (
                              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 text-[10px] sm:text-xs px-1 sm:px-2">
                                <span className="hidden sm:inline">Gratuit</span>
                                <span className="sm:hidden">0</span>
                              </Badge>
                            ) : (
                              <span className={isBest ? 'text-emerald-600 font-semibold' : ''}>
                                <span className="hidden sm:inline">{value.toLocaleString()} FCFA</span>
                                <span className="sm:hidden">{value >= 1000 ? (value/1000).toFixed(0) + 'k' : value}</span>
                              </span>
                            )
                          )}
                          {row.type === 'rating' && (
                            <div className="flex items-center justify-center gap-0.5">
                              <span className={isBest ? 'font-semibold text-emerald-600' : ''}>{value}</span>
                              <span className="text-slate-400 text-[10px]">/5</span>
                            </div>
                          )}
                          {row.type === 'boolean' && (
                            value ? (
                              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-500 mx-auto" />
                            ) : (
                              <Minus className="w-4 h-4 sm:w-5 sm:h-5 text-slate-300 mx-auto" />
                            )
                          )}
                          {row.type === 'text' && (
                            <span className="truncate block" title={value}>
                              <span className="hidden sm:inline">{value}</span>
                              <span className="sm:hidden">{String(value).length > 10 ? String(value).substring(0, 8) + '...' : value}</span>
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Action buttons */}
            <div 
              className="grid gap-2 sm:gap-4 mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-100"
              style={{ gridTemplateColumns: getGridCols() }}
            >
              <div></div>
              {banks.map(bank => (
                <div key={bank.id}>
                  {bank.id !== 'my-bank' ? (
                    <Button
                      onClick={() => onSelectBank(bank.id)}
                      className="w-full text-xs sm:text-sm h-8 sm:h-10"
                      variant={bank.score >= 9 ? 'default' : 'outline'}
                      size="sm"
                    >
                      <span className="hidden sm:inline">Choisir {bank.name}</span>
                      <span className="sm:hidden">Choisir</span>
                    </Button>
                  ) : (
                    <div className="flex items-center justify-center h-8 sm:h-10 text-slate-400 text-[10px] sm:text-xs italic">
                      Votre banque actuelle
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-4 flex-shrink-0">
          <div className="flex items-center gap-2 sm:gap-4">
            <Button 
              variant="default" 
              size="sm" 
              onClick={getAiOpinion}
              disabled={isAiLoading}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 h-8"
            >
              {isAiLoading ? <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 animate-spin" /> : <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />}
              <span className="hidden sm:inline">Avis de l'Expert IA</span>
              <span className="sm:hidden">Avis IA</span>
            </Button>
            <Button 
              onClick={handleDownload} 
              disabled={isDownloading}
              variant="ghost" 
              size="sm" 
              className="text-slate-500 hover:text-slate-900 border border-slate-200 text-xs sm:text-sm h-8"
            >
              {isDownloading ? <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2 animate-spin" /> : <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" />}
              <span className="hidden sm:inline">{isDownloading ? "Génération PDF..." : "Télécharger PDF (Avis inclus)"}</span>
              <span className="sm:hidden">{isDownloading ? "..." : "PDF"}</span>
            </Button>
          </div>
          <p className="text-[10px] sm:text-xs text-slate-400">
            * Tarifs indicatifs
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
