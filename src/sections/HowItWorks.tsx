import { FileText, Calculator, Target, Rocket, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    id: 1,
    icon: FileText,
    title: 'Décrivez votre profil',
    description: 'Répondez à quelques questions sur votre situation et vos besoins bancaires',
    duration: '2 min',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 2,
    icon: Calculator,
    title: 'Notre algorithme analyse',
    description: 'Nous comparons automatiquement toutes les banques selon vos critères personnels',
    duration: 'Instantané',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 3,
    icon: Target,
    title: 'Recevez votre recommandation',
    description: 'Obtenez la banque la mieux adaptée à votre profil avec une explication détaillée',
    duration: 'Immédiat',
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    id: 4,
    icon: Rocket,
    title: 'Ouvrez votre compte',
    description: 'Redirection sécurisée vers la banque recommandée pour ouvrir votre compte',
    duration: '10 min',
    color: 'from-amber-500 to-amber-600'
  }
];

export function HowItWorks() {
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
            Comment ça marche ?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            En 4 étapes simples, trouvez la banque qui vous fera économiser de l&apos;argent
          </motion.p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-slate-100">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2">
                    <ArrowRight className="w-4 h-4 text-slate-300" />
                  </div>
                </div>
              )}
              
              <div className="bg-slate-50 rounded-2xl p-6 h-full hover:shadow-lg transition-shadow">
                {/* Step number and icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-4xl font-bold text-slate-200">{step.id}</span>
                </div>
                
                {/* Duration badge */}
                <span className="inline-block bg-white text-slate-600 text-xs font-medium px-3 py-1 rounded-full mb-3 shadow-sm">
                  {step.duration}
                </span>
                
                {/* Content */}
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
