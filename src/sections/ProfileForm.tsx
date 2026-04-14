import { useState } from 'react';
import { 
  ArrowRight, 
  ArrowLeft, 
  User, 
  GraduationCap, 
  Briefcase, 
  Wallet,
  Heart,
  Home,
  CreditCard,
  Target,
  Mail,
  Lock,
  Building2,
  Globe,
  Hammer,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import type { UserType, FamilyStatus, UserProfile } from '@/types';
import { usageOptions, objectifOptions, banks } from '@/data/banks';

import { useAuthStore } from '@/stores/useAuthStore';
import { useProfileStore } from '@/stores/useProfileStore';

interface ProfileFormProps {
  profile: UserProfile;
  currentStep: number;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  onNextStep: () => void;
  onPrevStep: () => void;
  onComplete: () => void;
  onCancel: () => void;
}

const userTypes = [
  { id: 'salarie' as UserType, label: 'Salarié', icon: Briefcase, description: 'Secteur privé, revenu fixe' },
  { id: 'fonctionnaire' as UserType, label: 'Fonctionnaire', icon: Building2, description: 'Secteur public, privilèges taux' },
  { id: 'etudiant' as UserType, label: 'Étudiant', icon: GraduationCap, description: 'Moins de 25-28 ans' },
  { id: 'entrepreneur' as UserType, label: 'Entrepreneur', icon: User, description: 'Chef d\'entreprise, PME' },
  { id: 'independant' as UserType, label: 'Indépendant', icon: Hammer, description: 'Freelance, profession libérale' },
  { id: 'diaspora' as UserType, label: 'Diaspora', icon: Globe, description: 'Ivoirien résidant à l\'étranger' },
];

const familyStatuses = [
  { id: 'celibataire' as FamilyStatus, label: 'Célibataire', icon: User },
  { id: 'couple' as FamilyStatus, label: 'En couple', icon: Heart },
  { id: 'famille' as FamilyStatus, label: 'Famille', icon: Home },
];

export function ProfileForm({
  profile,
  currentStep,
  onUpdateProfile,
  onNextStep,
  onPrevStep,
  onComplete,
  onCancel,
}: ProfileFormProps) {
  const [isLoading, setIsLoading] = useState(false);

  const { user } = useAuthStore();
  const { syncProfile } = useProfileStore();

  const handleComplete = async () => {
    setIsLoading(true);
    
    // Si l'utilisateur est connecté, on sauvegarde son profil sur Supabase
    if (user && user.id) {
      await syncProfile(user.id);
    }
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    toast.success('Profil enregistré !', {
      description: 'Découvrez maintenant les meilleures banques pour vous.',
    });
    onComplete();
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <User className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Quel est votre profil ?</h2>
        <p className="text-slate-600">Cela nous aide à personnaliser votre recommandation</p>
      </div>

      <div className="bg-blue-50/50 p-5 rounded-xl border border-blue-100 mb-6">
        <div className="flex justify-between items-center mb-4">
          <label className="text-sm font-bold text-blue-900 uppercase tracking-wider">Votre âge</label>
          <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">{profile.age} ans</span>
        </div>
        <Slider
          value={[profile.age]}
          min={18}
          max={75}
          step={1}
          onValueChange={(v) => onUpdateProfile({ age: v[0] })}
        />
        <div className="flex justify-between text-[10px] text-blue-400 font-bold mt-2">
           <span>18 ANS</span>
           <span>75 ANS</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {userTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => onUpdateProfile({ type: type.id })}
            className={cn(
              'flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all text-center h-full',
              profile.type === type.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
            )}
          >
            <div className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center',
              profile.type === type.id ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-500'
            )}>
              <type.icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 text-sm leading-tight">{type.label}</h3>
              <p className="text-[10px] text-slate-500 mt-1 leading-tight">{type.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Wallet className="w-8 h-8 text-emerald-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Vos revenus mensuels</h2>
        <p className="text-slate-600">Cela nous aide à estimer vos frais bancaires</p>
      </div>

      <div className="bg-slate-50 rounded-xl p-6">
        <div className="text-center mb-6">
          <span className="text-4xl font-bold text-slate-900">
            {profile.revenus.toLocaleString()}
          </span>
          <span className="text-xl text-slate-500 ml-2">FCFA</span>
        </div>

        <Slider
          value={[profile.revenus]}
          onValueChange={(value) => onUpdateProfile({ revenus: value[0] })}
          max={2000000}
          min={0}
          step={50000}
          className="mb-4"
        />

        <div className="flex justify-between text-sm text-slate-500">
          <span>0 FCFA</span>
          <span>2 000 000 FCFA</span>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="font-semibold text-slate-900 mb-4">Votre situation</h3>
        <div className="grid grid-cols-3 gap-3">
          {familyStatuses.map((status) => (
            <button
              key={status.id}
              onClick={() => onUpdateProfile({ situation: status.id })}
              className={cn(
                'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all',
                profile.situation === status.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-200 hover:border-blue-300 hover:bg-slate-50'
              )}
            >
              <status.icon className={cn(
                'w-6 h-6',
                profile.situation === status.id ? 'text-blue-500' : 'text-slate-400'
              )} />
              <span className={cn(
                'text-sm font-medium',
                profile.situation === status.id ? 'text-blue-700' : 'text-slate-600'
              )}>
                {status.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <CreditCard className="w-8 h-8 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Votre usage bancaire</h2>
        <p className="text-slate-600">Sélectionnez tout ce qui vous correspond</p>
      </div>

      <div className="space-y-3">
        {usageOptions.map((option) => (
          <label
            key={option.id}
            className={cn(
              'flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
              profile.usages.includes(option.id)
                ? 'border-purple-500 bg-purple-50'
                : 'border-slate-200 hover:border-purple-300 hover:bg-slate-50'
            )}
          >
            <Checkbox
              checked={profile.usages.includes(option.id)}
              onCheckedChange={(checked) => {
                if (checked) {
                  onUpdateProfile({ usages: [...profile.usages, option.id] });
                } else {
                  onUpdateProfile({ usages: profile.usages.filter(u => u !== option.id) });
                }
              }}
              className="mt-1"
            />
            <div className="flex-1">
              <h4 className="font-medium text-slate-900">{option.label}</h4>
              <p className="text-sm text-slate-500">{option.description}</p>
            </div>
          </label>
        ))}
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="font-semibold text-slate-900 mb-4">
          Nombre de retraits par mois
        </h3>
        <div className="bg-slate-50 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-2xl font-bold text-slate-900">{profile.nbRetraits}</span>
            <span className="text-slate-500">retraits/mois</span>
          </div>
          <Slider
            value={[profile.nbRetraits]}
            onValueChange={(value) => onUpdateProfile({ nbRetraits: value[0] })}
            max={15}
            min={0}
            step={1}
          />
          <div className="flex justify-between text-sm text-slate-500 mt-2">
            <span>0</span>
            <span>8</span>
            <span>15+</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Target className="w-8 h-8 text-amber-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Vos objectifs</h2>
        <p className="text-slate-600">Qu&apos;est-ce qui est important pour vous ?</p>
      </div>

      <div className="space-y-3">
        {objectifOptions.map((option) => (
          <label
            key={option.id}
            className={cn(
              'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
              profile.objectifs.includes(option.id)
                ? 'border-amber-500 bg-amber-50'
                : 'border-slate-200 hover:border-amber-300 hover:bg-slate-50'
            )}
          >
            <Checkbox
              checked={profile.objectifs.includes(option.id)}
              onCheckedChange={(checked) => {
                if (checked) {
                  onUpdateProfile({ objectifs: [...profile.objectifs, option.id] });
                } else {
                  onUpdateProfile({ objectifs: profile.objectifs.filter(o => o !== option.id) });
                }
              }}
            />
            <span className="font-medium text-slate-900">{option.label}</span>
          </label>
        ))}
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="font-semibold text-slate-900 mb-4">
          Votre banque actuelle (optionnel)
        </h3>
        <select
          value={profile.currentBankIdentifier || ''}
          onChange={(e) => {
            const selectedName = e.target.value;
            if (!selectedName) {
              onUpdateProfile({ currentBankIdentifier: '', userBankDetails: undefined });
              return;
            }
            
            const bankData = banks.find(b => b.name === selectedName);
            onUpdateProfile({ 
                currentBankIdentifier: selectedName,
                userBankDetails: {
                  name: selectedName,
                  monthlyFee: bankData?.monthlyCost || 0,
                  withdrawalFee: bankData?.fees?.withdrawalSameNetwork || 0,
                  transferFee: bankData?.fees?.transferNational || 0,
                  otherFees: 0,
                  hasApp: bankData?.services?.hasMobileApp ?? false,
                  hasWeb: bankData?.services?.hasOnlineBanking ?? false
                }
            });
          }}
          className="w-full p-4 rounded-xl border-2 border-slate-200 focus:border-blue-500 transition-all outline-none bg-white text-slate-700 font-medium"
        >
          <option value="">-- Choisir ma banque --</option>
          {banks.map(bank => (
            <option key={bank.id} value={bank.name}>{bank.name}</option>
          ))}
          <option value="Autre">Autre banque / Agence locale</option>
        </select>
        <p className="text-[11px] text-slate-500 mt-3 flex items-center gap-1">
          <Info className="w-3 h-3" />
          Optionnel : Permet de calculer vos économies en temps réel.
        </p>
      </div>

      <div className="border-t border-slate-200 pt-6">
        <h3 className="font-semibold text-slate-900 mb-4">
          Votre email (optionnel)
        </h3>
        <p className="text-sm text-slate-500 mb-3">
          Pour sauvegarder vos résultats et recevoir des alertes tarifaires
        </p>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <Input
            type="email"
            placeholder="vous@exemple.com"
            value={profile.email}
            onChange={(e) => onUpdateProfile({ email: e.target.value })}
            className="pl-10"
          />
        </div>

        <label className="flex items-center gap-3 mt-4 cursor-pointer">
          <Checkbox
            checked={profile.acceptNewsletter}
            onCheckedChange={(checked) => onUpdateProfile({ acceptNewsletter: checked as boolean })}
          />
          <span className="text-sm text-slate-600">
            J&apos;accepte de recevoir des conseils personnalisés et des alertes tarifaires
          </span>
        </label>
      </div>

      <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 p-4 rounded-xl">
        <Lock className="w-4 h-4" />
        <span>Vos données sont sécurisées et ne seront jamais vendues à des tiers</span>
      </div>
    </div>
  );

  const steps = [
    { number: 1, title: 'Profil', render: renderStep1 },
    { number: 2, title: 'Revenus', render: renderStep2 },
    { number: 3, title: 'Usage', render: renderStep3 },
    { number: 4, title: 'Objectifs', render: renderStep4 },
  ];

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return profile.type !== null;
      case 2:
        return profile.situation !== null;
      case 3:
        return true; // Optional
      case 4:
        return true; // Optional
      default:
        return false;
    }
  };

  return (
    <section className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={currentStep === 1 ? onCancel : onPrevStep}
              className="flex items-center gap-2 text-slate-500 hover:text-slate-700 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              {currentStep === 1 ? 'Retour à l\'accueil' : 'Retour'}
            </button>
            <span className="text-sm text-slate-500">
              Étape {currentStep} sur 4
            </span>
          </div>
          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Form card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          {steps[currentStep - 1].render()}

          {/* Navigation buttons */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            {currentStep < 4 ? (
              <Button
                onClick={onNextStep}
                disabled={!canProceed()}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 py-6 text-lg"
              >
                Continuer
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 py-6 text-lg"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                    Analyse en cours...
                  </>
                ) : (
                  <>
                    <Target className="w-5 h-5 mr-2" />
                    Voir ma recommandation
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {/* Time estimate */}
        <p className="text-center text-sm text-slate-500 mt-6">
          💡 Temps estimé: 2 minutes
        </p>
      </div>
    </section>
  );
}
