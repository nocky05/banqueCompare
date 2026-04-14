import { motion } from 'framer-motion';
import { ShieldCheck, Scale, FileText, Info } from 'lucide-react';

export function LegalNotice() {
  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-8 py-12 text-white text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center justify-center w-16 h-16 bg-blue-500/20 rounded-2xl mb-6 backdrop-blur-sm"
            >
              <ShieldCheck className="w-8 h-8 text-blue-400" />
            </motion.div>
            <h1 className="text-3xl font-bold mb-4">Mentions Légales</h1>
            <p className="text-slate-400 max-w-lg mx-auto">
              Informations obligatoires et conditions d'utilisation de la plateforme BankCompare CI.
            </p>
          </div>

          {/* Content */}
          <div className="px-8 py-12 space-y-12">
            {/* Disclaimer Section - The one moved from footer */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <Info className="w-5 h-5 text-amber-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 underline decoration-amber-500/30 underline-offset-4">
                  Avertissement Important
                </h2>
              </div>
              <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-6">
                <p className="text-slate-700 leading-relaxed">
                  BankCompare CI est un comparateur indépendant. Les logos des banques sont utilisés à titre informatif et comparatif exclusivement. 
                  Tous droits réservés à leurs propriétaires respectifs. 
                </p>
                <p className="text-slate-700 leading-relaxed mt-4 font-medium">
                  Les tarifs affichés sont issus des grilles publiques officielles (BCEAO et banques commerciales). 
                  Bien que nous fassions tout notre possible pour maintenir ces données à jour, les banques peuvent modifier leurs tarifs sans préavis. 
                  Nous vous recommandons de vérifier systématiquement en agence avant toute signature.
                </p>
              </div>
            </section>

            {/* Legal Info */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                  <Scale className="w-5 h-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 underline decoration-blue-500/30 underline-offset-4">
                  Éditeur de la Plateforme
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-8 text-slate-600">
                <div className="space-y-2">
                  <p className="font-semibold text-slate-900">Société</p>
                  <p>BankCompare Côte d'Ivoire</p>
                  <p>Abidjan, Quartier Titre</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-slate-900">Contact</p>
                  <p>Email : contact@bankcompare.ci</p>
                  <p>Téléphone : +225 27 XX XX XX XX</p>
                </div>
              </div>
            </section>

            {/* IP Section */}
            <section className="space-y-4">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-purple-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 underline decoration-purple-500/30 underline-offset-4">
                  Propriété Intellectuelle
                </h2>
              </div>
              <p className="text-slate-600 leading-relaxed">
                L'ensemble de ce site relève de la législation internationale sur le droit d'auteur, le droit des marques et, de façon générale, sur la propriété intellectuelle. 
                Tous les droits de reproduction sont réservés.
              </p>
            </section>

            {/* Footer Sign-off */}
            <div className="pt-8 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-400">
                © 2025 BankCompare CI - IA Agent Banking Expert en Côte d'Ivoire.
                <br />
                Dernière mise à jour : {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
