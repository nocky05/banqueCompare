import { Building2, ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { banks } from '@/data/banks';

interface BanksProps {
  onViewAllBanks: () => void;
}

export function Banks({ onViewAllBanks }: BanksProps) {
  const displayedBanks = banks.slice(0, 8);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4"
          >
            Les banques comparées
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            Nous analysons les tarifs et services des principales banques pour vous aider à faire le meilleur choix
          </motion.p>
        </div>

        {/* Bank logos grid */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12"
        >
          {displayedBanks.map((bank, index) => (
            <motion.div
              key={bank.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="bg-slate-50 rounded-xl p-6 flex flex-col items-center justify-center hover:bg-blue-50 hover:shadow-md transition-all group cursor-pointer"
            >
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center mb-3 group-hover:shadow-md transition-all overflow-hidden p-2">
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
                  <Building2 className="w-8 h-8 text-blue-600" />
                )}
              </div>
              <h4 className="font-semibold text-slate-900 text-center">{bank.name}</h4>
              <div className="flex items-center gap-1 mt-2">
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-xs text-slate-500">Tarifs à jour</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center"
        >
          <Button 
            variant="outline" 
            size="lg"
            onClick={onViewAllBanks}
            className="border-2"
          >
            Voir toutes les banques
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 grid sm:grid-cols-3 gap-6"
        >
          <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Check className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Tarifs vérifiés</h4>
              <p className="text-sm text-slate-600">Mise à jour mensuelle</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Check className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">Comparaison neutre</h4>
              <p className="text-sm text-slate-600">Aucune banque privilégiée</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-slate-50 rounded-xl p-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Check className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900">50+ critères analysés</h4>
              <p className="text-sm text-slate-600">Pour chaque banque</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
