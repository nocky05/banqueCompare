import { 
  ArrowLeft, 
  Building2, 
  Check, 
  X,
  Star,
  Clock,
  Smartphone,
  Globe,
  Wallet,
  CreditCard,
  Landmark,
  ExternalLink,
  MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import { ScoreCircle } from '@/components/ui/custom/ScoreCircle';
import type { Bank } from '@/types';

interface BankDetailProps {
  bank: Bank | null;
  onBack: () => void;
  onOpenChat: () => void;
}

export function BankDetail({ bank, onBack, onOpenChat }: BankDetailProps) {
  if (!bank) {
    return (
      <section className="min-h-screen bg-slate-50 pt-24 pb-12 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-500">Banque non trouvée</p>
          <Button onClick={onBack} className="mt-4">
            Retour
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-700 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Retour
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 mb-6"
        >
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm border border-slate-100 p-2 overflow-hidden">
              {bank.logo ? (
                <img 
                  src={bank.logo} 
                  alt={bank.name} 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://cdn-icons-png.flaticon.com/512/2830/2830284.png';
                  }}
                />
              ) : (
                <Building2 className="w-12 h-12 text-blue-600" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">{bank.name}</h1>
                  <p className="text-slate-500 mt-1">{bank.fullName}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                      <Check className="w-3 h-3 mr-1" />
                      Tarifs vérifiés
                    </Badge>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                      <Star className="w-3 h-3 mr-1" />
                      {bank.appRating}/5
                    </Badge>
                  </div>
                </div>
                <ScoreCircle score={bank.score} size="md" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Tabs defaultValue="tarifs" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="tarifs">Grille tarifaire</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="avis">Avis clients</TabsTrigger>
            </TabsList>

            {/* Tarifs */}
            <TabsContent value="tarifs">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Comptes</h3>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-700">Compte courant standard</span>
                      <span className="font-semibold text-slate-900">
                        {bank.fees.accountMaintenance.toLocaleString()} FCFA/mois
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-700">Compte épargne</span>
                      <Badge className="bg-emerald-100 text-emerald-700">Gratuit (dès 50K)</Badge>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Cartes bancaires</h3>
                  <div className="space-y-3 mb-6">
                    {bank.cardTypes.map((card, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <span className="text-slate-700">{card.name}</span>
                        <span className="font-semibold text-slate-900">
                          {card.monthlyFee.toLocaleString()} FCFA/mois
                        </span>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Opérations</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-700">Retrait même réseau</span>
                      <Badge className="bg-emerald-100 text-emerald-700">Gratuit</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-700">Retrait autre réseau</span>
                      <span className="font-semibold text-slate-900">
                        {bank.fees.withdrawalOtherNetwork.toLocaleString()} FCFA
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-700">Virement national</span>
                      <Badge className="bg-emerald-100 text-emerald-700">Gratuit</Badge>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                      <span className="text-slate-700">Virement international</span>
                      <span className="font-semibold text-slate-900">
                        {bank.fees.transferInternational.toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Services */}
            <TabsContent value="services">
              <Card>
                <CardContent className="p-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Wallet className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Retraits gratuits</p>
                        <p className="text-sm text-slate-500">{bank.services.freeWithdrawalsPerMonth} par mois</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Clock className="w-6 h-6 text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Service client</p>
                        <p className="text-sm text-slate-500">{bank.services.customerServiceHours}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                        <Smartphone className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Application mobile</p>
                        <p className="text-sm text-slate-500">{bank.services.hasMobileApp ? 'Disponible' : 'Non disponible'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
                        <Globe className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Banque en ligne</p>
                        <p className="text-sm text-slate-500">{bank.services.hasOnlineBanking ? 'Disponible' : 'Non disponible'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                        <Landmark className="w-6 h-6 text-pink-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Compte épargne</p>
                        <p className="text-sm text-slate-500">{bank.services.hasSavingsAccount ? 'Disponible' : 'Non disponible'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                      <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <CreditCard className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Produits crédit</p>
                        <p className="text-sm text-slate-500">{bank.services.hasLoanProducts ? 'Disponible' : 'Non disponible'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-lg font-semibold text-slate-900 mb-4">Avantages</h3>
                    <div className="space-y-2">
                      {bank.advantages.map((advantage, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-700">{advantage}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {bank.disadvantages.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Inconvénients</h3>
                      <div className="space-y-2">
                        {bank.disadvantages.map((disadvantage, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                            <span className="text-slate-700">{disadvantage}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Avis */}
            <TabsContent value="avis">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">Avis clients</h3>
                      <p className="text-slate-500">{bank.reviews.length} avis vérifiés</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                      <span className="text-2xl font-bold text-slate-900">{bank.appRating}</span>
                      <span className="text-slate-500">/5</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {bank.reviews.map((review) => (
                      <div key={review.id} className="p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                              <span className="text-white font-semibold">
                                {review.author.charAt(0)}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">{review.author}</p>
                              <p className="text-xs text-slate-500">Membre depuis {review.memberSince}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-slate-700">{review.comment}</p>
                        <p className="text-xs text-slate-400 mt-2">{review.date}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <Button 
            size="lg"
            className="flex-1 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 py-6"
          >
            <ExternalLink className="w-5 h-5 mr-2" />
            Ouvrir un compte chez {bank.name}
          </Button>
          <Button 
            size="lg"
            variant="outline"
            onClick={onOpenChat}
            className="flex-1 py-6 border-2"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Poser une question
          </Button>
        </motion.div>

        {/* Update date */}
        <p className="text-center text-sm text-slate-400 mt-8">
          Dernière mise à jour: 15 mars 2024
        </p>
      </div>
    </section>
  );
}
