import { useState, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Building2, 
  Check,
  BarChart3,
  ChevronDown,
  X,
  Sparkles,
  Loader2,
  Edit2,
  Wallet,
  CreditCard,
  Smartphone,
  Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { searchBanksWithAI } from '@/services/aiSearch';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { motion, AnimatePresence } from 'framer-motion';
import { ScoreCircle } from '@/components/ui/custom/ScoreCircle';
import { ComparisonModal } from '@/components/ui/custom/ComparisonModal';
import { MyBankEditor } from '@/components/ui/custom/MyBankEditor';
import { useComparisonStore } from '@/stores/useComparisonStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { banks } from '@/data/banks';

interface ComparatorProps {
  selectedBanks: string[];
  onToggleBank: (bankId: string) => void;
  onClearSelection: () => void;
  onViewBankDetails: (bankId: string) => void;
}

export function Comparator({
  selectedBanks,
  onToggleBank,
  onClearSelection,
  onViewBankDetails,
}: ComparatorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAiMode, setIsAiMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResults, setAiResults] = useState<typeof banks>([]);
  const [sortBy, setSortBy] = useState<'score' | 'price-asc' | 'price-desc'>('score');
  const [showComparisonModal, setShowComparisonModal] = useState(false);
  const [showMyBankEditor, setShowMyBankEditor] = useState(false);

  const { compareWithMyBank, toggleCompareWithMyBank } = useComparisonStore();
  const { profile } = useProfileStore();

  const handleAiSearch = async () => {
    if (!searchQuery.trim() || searchQuery.length < 3) return;
    setIsLoading(true);
    const results = await searchBanksWithAI(searchQuery, profile);
    setAiResults(results);
    setIsLoading(false);
  };

  useEffect(() => {
    if (!isAiMode || !searchQuery.trim() || searchQuery.length < 3) {
      if (!searchQuery.trim()) setAiResults([]);
      return;
    }

    const timer = setTimeout(() => {
      handleAiSearch();
    }, 600);

    return () => clearTimeout(timer);
  }, [searchQuery, isAiMode]);

  // Filter and sort banks
  const getFilteredBanks = () => {
    if (isAiMode && aiResults.length > 0) return aiResults;
    if (isAiMode && searchQuery && aiResults.length === 0 && !isLoading) return [];
    
    return banks
      .filter(bank => 
        bank.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bank.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bank.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
      );
  };

  const filteredBanks = getFilteredBanks().sort((a, b) => {
    switch (sortBy) {
      case 'score':
        return b.score - a.score;
      case 'price-asc':
        return a.monthlyCost - b.monthlyCost;
      case 'price-desc':
        return b.monthlyCost - a.monthlyCost;
      default:
        return 0;
    }
  });

  const selectedBanksData = banks.filter(bank => selectedBanks.includes(bank.id));

  return (
    <section className="min-h-screen bg-slate-50 pt-20 sm:pt-24 pb-24 sm:pb-12">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-8">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-4 sm:mb-8"
        >
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 mb-1 sm:mb-2">
            Comparateur de banques
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Trouvez la banque qui correspond le mieux à vos besoins
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-3 sm:p-4 mb-4 sm:mb-6"
        >
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="flex flex-col gap-3 flex-1">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />
                <Input
                  placeholder={isAiMode ? "Ex: Je cherche une banque avec peu de frais et une bonne app..." : "Rechercher une banque..."}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => isAiMode && e.key === 'Enter' && handleAiSearch()}
                  className="pl-9 sm:pl-10 text-sm"
                />
                {isAiMode && (
                  <Button 
                    size="sm" 
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-8 rounded-lg"
                    onClick={handleAiSearch}
                    disabled={isLoading}
                  >
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 mr-1" />}
                    {isLoading ? "" : "Rechercher"}
                  </Button>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  variant={isAiMode ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    setIsAiMode(!isAiMode);
                    if (isAiMode) setAiResults([]);
                  }}
                  className={`h-8 text-[10px] sm:text-xs font-medium transition-all ${isAiMode ? 'bg-gradient-to-r from-purple-600 to-blue-600 border-none' : ''}`}
                >
                  <Sparkles className={`w-3 h-3 mr-1.5 ${isAiMode ? 'text-white' : 'text-purple-500'}`} />
                  Recherche IA {isAiMode ? 'Activée' : 'Désactivée'}
                </Button>
                
                <Button
                  variant={compareWithMyBank ? "default" : "outline"}
                  size="sm"
                  onClick={() => {
                    const hasDetails = profile.userBankDetails?.name && profile.userBankDetails.name.length > 0;
                    if (!hasDetails && !compareWithMyBank) {
                      setShowMyBankEditor(true);
                      return;
                    }
                    toggleCompareWithMyBank();
                  }}
                  className={`h-8 text-[10px] sm:text-xs font-medium transition-all ${compareWithMyBank ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-none' : ''}`}
                >
                  <Building2 className={`w-3 h-3 mr-1.5 ${compareWithMyBank ? 'text-white' : 'text-blue-500'}`} />
                  {compareWithMyBank ? 'Ma Banque: Inclus' : 'Comparer ma banque'}
                </Button>

                {isAiMode && (
                  <span className="text-[10px] text-slate-500 animate-pulse">
                    Propulsé par GPT-4
                  </span>
                )}
              </div>
            </div>

            {/* Sort */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2 text-sm w-full sm:w-auto justify-center">
                  <Filter className="w-4 h-4" />
                  <span className="hidden sm:inline">Trier par</span>
                  <span className="sm:hidden">
                    {sortBy === 'score' ? 'Score' : sortBy === 'price-asc' ? 'Prix ↑' : 'Prix ↓'}
                  </span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => setSortBy('score')}>
                  <Check className={`w-4 h-4 mr-2 ${sortBy === 'score' ? 'opacity-100' : 'opacity-0'}`} />
                  Meilleur score
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-asc')}>
                  <Check className={`w-4 h-4 mr-2 ${sortBy === 'price-asc' ? 'opacity-100' : 'opacity-0'}`} />
                  Prix croissant
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('price-desc')}>
                  <Check className={`w-4 h-4 mr-2 ${sortBy === 'price-desc' ? 'opacity-100' : 'opacity-0'}`} />
                  Prix décroissant
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Results count */}
          <p className="text-xs sm:text-sm text-slate-500 mt-3">
            {filteredBanks.length} banque{filteredBanks.length > 1 ? 's' : ''} trouvée{filteredBanks.length > 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Banks list */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-3 sm:space-y-4"
        >
          {/* User's Current Bank Card (Special) */}
          {compareWithMyBank && profile.userBankDetails && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="absolute -top-2 -right-2 z-10">
                <Badge className="bg-blue-600 text-white border-0 shadow-lg">MA BANQUE</Badge>
              </div>
              <Card className="border-2 border-blue-200 bg-blue-50/30 overflow-hidden shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-3 sm:p-4 lg:p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 sm:w-14 sm:h-14 bg-white rounded-xl flex items-center justify-center shadow-sm border border-blue-100 flex-shrink-0">
                      <Building2 className="w-5 h-5 sm:w-7 sm:h-7 text-blue-600" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-slate-900 text-sm sm:text-base lg:text-lg">
                            {profile.userBankDetails.name}
                          </h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <Wallet className="w-3 h-3 text-blue-500" />
                              {profile.userBankDetails.monthlyFee.toLocaleString()} F/mois
                            </span>
                            <span className="text-xs text-slate-500 flex items-center gap-1">
                              <CreditCard className="w-3 h-3 text-emerald-500" />
                              Retrait: {profile.userBankDetails.withdrawalFee.toLocaleString()} F
                            </span>
                          </div>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => setShowMyBankEditor(true)}
                          className="h-8 text-blue-600 hover:text-blue-700 hover:bg-blue-100/50 gap-1"
                        >
                          <Edit2 className="w-3 h-3" />
                          <span className="hidden sm:inline">Modifier</span>
                        </Button>
                      </div>
                      
                      <div className="flex gap-2 mt-3">
                        <Badge 
                          variant="outline" 
                          className={cn(
                            "text-[10px] sm:text-xs py-1 px-2 flex items-center gap-1.5 transition-colors",
                            profile.userBankDetails.hasApp 
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                              : "bg-slate-50 text-slate-400 border-slate-200"
                          )}
                        >
                          <Smartphone className={cn("w-3 h-3", profile.userBankDetails.hasApp ? "text-emerald-500" : "text-slate-400")} />
                          {profile.userBankDetails.hasApp ? "Application ✓" : "Sans App"}
                        </Badge>
                        <Badge 
                          variant="outline" 
                          className={cn(
                            "text-[10px] sm:text-xs py-1 px-2 flex items-center gap-1.5 transition-colors",
                            profile.userBankDetails.hasWeb 
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                              : "bg-slate-50 text-slate-400 border-slate-200"
                          )}
                        >
                          <Globe className={cn("w-3 h-3", profile.userBankDetails.hasWeb ? "text-emerald-500" : "text-slate-400")} />
                          {profile.userBankDetails.hasWeb ? "E-Banking ✓" : "Sans Web"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {filteredBanks.map((bank, index) => (
            <motion.div
              key={bank.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="hover:shadow-md transition-shadow overflow-hidden">
                <CardContent className="p-3 sm:p-4 lg:p-6">
                  {/* Mobile Layout */}
                  <div className="flex items-start gap-2 sm:gap-4">
                    {/* Checkbox - smaller on mobile */}
                    <div className="pt-1 flex-shrink-0">
                      <Checkbox
                        checked={selectedBanks.includes(bank.id)}
                        onCheckedChange={() => onToggleBank(bank.id)}
                        className="w-4 h-4 sm:w-5 sm:h-5"
                      />
                    </div>

                    {/* Logo - smaller on mobile */}
                    <div 
                      className="w-10 h-10 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-white rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0 cursor-pointer shadow-sm border border-slate-100 p-1.5"
                      onClick={() => onViewBankDetails(bank.id)}
                    >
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
                        <Building2 className="w-5 h-5 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-blue-600" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Header row - name and badges */}
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
                            <h3 
                              className="font-semibold text-slate-900 text-sm sm:text-base lg:text-lg cursor-pointer hover:text-blue-600 truncate"
                              onClick={() => onViewBankDetails(bank.id)}
                            >
                              {bank.name}
                            </h3>
                            {bank.isRecommended && (
                              <Badge className="bg-blue-100 text-blue-700 text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5">
                                Recommandée
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-slate-500 truncate hidden sm:block">{bank.fullName}</p>
                          
                          {/* Digital Accessibility Badges */}
                          <div className="flex gap-1.5 sm:gap-2 mt-2">
                            <Badge 
                              variant="outline" 
                              className={cn(
                                "text-[9px] sm:text-[10px] py-0.5 px-1.5 flex items-center gap-1 transition-colors",
                                bank.services.hasMobileApp 
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                                  : "bg-slate-50 text-slate-400 border-slate-100"
                              )}
                            >
                              <Smartphone className={cn("w-2.5 h-2.5", bank.services.hasMobileApp ? "text-emerald-500" : "text-slate-400")} />
                              <span className="hidden xs:inline">{bank.services.hasMobileApp ? "App ✓" : "Sans App"}</span>
                              <span className="xs:hidden">{bank.services.hasMobileApp ? "App" : "Non"}</span>
                            </Badge>
                            <Badge 
                              variant="outline" 
                              className={cn(
                                "text-[9px] sm:text-[10px] py-0.5 px-1.5 flex items-center gap-1 transition-colors",
                                bank.services.hasOnlineBanking 
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                                  : "bg-slate-50 text-slate-400 border-slate-100"
                              )}
                            >
                              <Globe className={cn("w-2.5 h-2.5", bank.services.hasOnlineBanking ? "text-emerald-500" : "text-slate-400")} />
                              <span className="hidden xs:inline">{bank.services.hasOnlineBanking ? "Web ✓" : "Sans Web"}</span>
                              <span className="xs:hidden">{bank.services.hasOnlineBanking ? "Web" : "Non"}</span>
                            </Badge>
                          </div>

                          {/* Features - hidden on very small screens */}
                          <div className="hidden sm:flex flex-wrap gap-1.5 sm:gap-2 mt-2">
                            {bank.features.slice(0, 2).map((feature, idx) => (
                              <span 
                                key={idx}
                                className="text-[10px] sm:text-xs bg-slate-100 text-slate-600 px-2 py-0.5 sm:py-1 rounded-full truncate max-w-[150px] lg:max-w-none"
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Score and Cost - stacked on mobile */}
                        <div className="flex items-center gap-2 sm:gap-4 sm:text-right mt-1 sm:mt-0">
                          <div className="scale-75 sm:scale-90 lg:scale-100 origin-left sm:origin-right">
                            <ScoreCircle score={bank.score} size="sm" showStars={false} />
                          </div>
                          <div className="text-right">
                            <p className="text-base sm:text-xl lg:text-2xl font-bold text-slate-900 leading-none">
                              {bank.monthlyCost.toLocaleString()}
                            </p>
                            <p className="text-[10px] sm:text-xs text-slate-500">FCFA/mois</p>
                            
                            {/* Savings Indicator */}
                            {compareWithMyBank && profile.userBankDetails && (profile.userBankDetails.monthlyFee > bank.monthlyCost) && (
                              <motion.div 
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="mt-1 flex items-center justify-end"
                              >
                                <Badge className="bg-emerald-500 hover:bg-emerald-500 text-[9px] sm:text-[10px] h-4 sm:h-5 py-0 px-1.5 border-0 font-medium">
                                  -{((profile.userBankDetails.monthlyFee - bank.monthlyCost) * 12).toLocaleString()} F/an
                                </Badge>
                              </motion.div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Actions - full width on mobile */}
                      <div className="flex items-center gap-2 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-slate-100">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onViewBankDetails(bank.id)}
                          className="flex-1 sm:flex-none text-xs sm:text-sm h-8 sm:h-9"
                        >
                          Détails
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => onViewBankDetails(bank.id)}
                          className={`flex-1 sm:flex-none text-xs sm:text-sm h-8 sm:h-9 ${bank.isRecommended ? 'bg-emerald-500 hover:bg-emerald-600' : ''}`}
                        >
                          <span className="hidden sm:inline">Choisir cette banque</span>
                          <span className="sm:hidden">Choisir</span>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty state */}
        {filteredBanks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-slate-400" />
            </div>
            <p className="text-slate-500">Aucune banque trouvée</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-blue-600 hover:text-blue-700 text-sm mt-2"
            >
              Réinitialiser la recherche
            </button>
          </motion.div>
        )}

        {/* Selection bar - fixed at bottom on mobile */}
        <AnimatePresence>
          {(selectedBanks.length > 0 || compareWithMyBank) && (
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="fixed bottom-0 left-0 right-0 sm:bottom-6 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 
                       bg-white sm:rounded-xl shadow-[0_-4px_20px_rgba(0,0,0,0.15)] sm:shadow-2xl 
                       p-3 sm:p-4 flex items-center justify-between sm:gap-4 z-40 
                       border-t sm:border border-slate-200"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="bg-blue-500 text-white w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium">
                  {selectedBanks.length + (compareWithMyBank ? 1 : 0)}
                </span>
                <span className="text-slate-700 text-sm">
                  <span className="hidden sm:inline">banque{(selectedBanks.length + (compareWithMyBank ? 1 : 0)) > 1 ? 's' : ''} sélectionnée{(selectedBanks.length + (compareWithMyBank ? 1 : 0)) > 1 ? 's' : ''}</span>
                  <span className="sm:hidden">sélectionnée{(selectedBanks.length + (compareWithMyBank ? 1 : 0)) > 1 ? 's' : ''}</span>
                </span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <button 
                  onClick={onClearSelection}
                  className="text-slate-500 hover:text-slate-700 text-sm p-2"
                >
                  <X className="w-5 h-5 sm:hidden" />
                  <span className="hidden sm:inline">Effacer</span>
                </button>
                <Button 
                  onClick={() => setShowComparisonModal(true)}
                  className="bg-gradient-to-r from-blue-500 to-blue-600 text-sm h-9 sm:h-10"
                  size="sm"
                >
                  <BarChart3 className="w-4 h-4 mr-1.5 sm:mr-2" />
                  <span className="hidden sm:inline">Comparer</span>
                  <span className="sm:hidden">Comparer</span>
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Comparison Modal */}
        <ComparisonModal
          isOpen={showComparisonModal}
          onClose={() => setShowComparisonModal(false)}
          banks={[
            ...selectedBanksData,
            ...(compareWithMyBank && profile.userBankDetails ? [{
              id: 'my-bank',
              name: profile.userBankDetails.name || 'Ma Banque',
              fullName: profile.userBankDetails.name || 'Ma Banque Actuelle',
              logo: '',
              score: 0,
              monthlyCost: profile.userBankDetails.monthlyFee,
              yearlyCost: profile.userBankDetails.monthlyFee * 12,
              features: ['Vos conditions actuelles'],
              advantages: [],
              disadvantages: [],
              appRating: profile.userBankDetails.hasApp ? 4 : 0,
              cardTypes: [],
              fees: {
                accountMaintenance: profile.userBankDetails.monthlyFee,
                cardFee: 0,
                withdrawalSameNetwork: 0,
                withdrawalOtherNetwork: profile.userBankDetails.withdrawalFee,
                transferNational: profile.userBankDetails.transferFee,
                transferInternational: 0,
                cardPayment: 0
              },
              services: {
                freeWithdrawalsPerMonth: 0,
                customerServiceHours: 'Inconnu',
                hasMobileApp: profile.userBankDetails.hasApp,
                hasOnlineBanking: profile.userBankDetails.hasWeb,
                hasSavingsAccount: false,
                hasLoanProducts: false
              },
              reviews: []
            } as any] : [])
          ]}
          onSelectBank={onViewBankDetails}
        />

        {/* My Bank Editor Modal */}
        <MyBankEditor 
          isOpen={showMyBankEditor}
          onClose={() => {
            setShowMyBankEditor(false);
            if (profile.userBankDetails?.name) {
              // Si déjà rempli ou vient d'être rempli, on l'active
              if (!compareWithMyBank) toggleCompareWithMyBank();
            }
          }}
        />
      </div>
    </section>
  );
}
