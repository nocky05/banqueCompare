import { Building2, Mail, MapPin, Phone } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: 'home' | 'profile' | 'comparator' | 'results' | 'bank-detail' | 'simulateur' | 'credit') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const footerLinks = {
    product: [
      { label: 'Accueil', action: () => onNavigate('home') },
      { label: 'Comparateur', action: () => onNavigate('comparator') },
      { label: 'Calculateur Épargne', action: () => onNavigate('simulateur') },
      { label: 'Simulateur Crédit', action: () => onNavigate('credit') },
    ],
    company: [
      { label: 'À propos', action: () => {} },
      { label: 'Blog', action: () => {} },
      { label: 'Carrières', action: () => {} },
    ],
    legal: [
      { label: 'Confidentialité', action: () => {} },
      { label: 'Conditions d\'utilisation', action: () => {} },
      { label: 'Mentions légales', action: () => onNavigate('legal-notice' as any) },
    ],
  };

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <button 
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2 mb-6"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl text-white">BanqueCompare</span>
            </button>
            
            <p className="text-slate-400 mb-6 max-w-sm">
              La première plateforme de comparaison bancaire en Côte d&apos;Ivoire. 
              Trouvez la banque la moins chère pour votre profil en 2 minutes.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-slate-500" />
                <span>contact@banquecompare.ci</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-slate-500" />
                <span>+225 27 XX XX XX XX</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-slate-500" />
                <span>Abidjan, Côte d&apos;Ivoire</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Produit</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={link.action}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Entreprise</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={link.action}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4">Légal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={link.action}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-500">
              © 2024 BanqueCompare. Tous droits réservés.
            </p>
            <p className="text-sm text-slate-500 text-center md:text-right">
              <span className="text-amber-500">*</span> Simulation indicative - 
              BanqueCompare n&apos;est pas une banque. Les tarifs sont fournis à titre indicatif.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
