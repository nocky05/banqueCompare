import { useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { HowItWorks } from '@/sections/HowItWorks';
import { SocialProof } from '@/sections/SocialProof';
import { Banks } from '@/sections/Banks';
import { FAQ } from '@/sections/FAQ';
import { CTA } from '@/sections/CTA';
import { Footer } from '@/sections/Footer';
import { ProfileForm } from '@/sections/ProfileForm';
import { Results } from '@/sections/Results';
import { Comparator } from '@/sections/Comparator';
import { BankDetail } from '@/sections/BankDetail';
import { ChatAssistant } from '@/components/ui/custom/ChatAssistant';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

import { useProfileStore } from '@/stores/useProfileStore';
import { useComparisonStore } from '@/stores/useComparisonStore';
import { useChatStore } from '@/stores/useChatStore';
import { useAuthStore } from '@/stores/useAuthStore';

function HomePage() {
  const navigate = useNavigate();

  const handleStartComparison = () => {
    navigate('/profil');
    toast.success('Commencez par décrire votre profil', {
      description: 'Cela ne prend que 2 minutes !',
    });
  };

  const handleWatchDemo = () => {
    toast.info('Démo vidéo', {
      description: 'Cette fonctionnalité sera bientôt disponible.',
    });
  };

  const handleViewAllBanks = () => {
    navigate('/comparateur');
  };

  const handleFooterNavigate = (view: string) => {
    const routes: Record<string, string> = {
      'home': '/',
      'profile': '/profil',
      'comparator': '/comparateur',
      'results': '/resultat',
      'simulateur': '/simulateur',
      'credit': '/simulateur-credit',
      'legal-notice': '/mentions-legales'
    };
    navigate(routes[view] || '/');
  };

  return (
    <>
      <Hero
        onStartComparison={handleStartComparison}
        onWatchDemo={handleWatchDemo}
      />
      <HowItWorks />
      <SocialProof />
      <Banks onViewAllBanks={handleViewAllBanks} />
      <FAQ />
      <CTA onStartComparison={handleStartComparison} />
      <Footer onNavigate={handleFooterNavigate} />
    </>
  );
}

import { Pricing } from '@/sections/Pricing';

import { Dashboard } from '@/sections/Dashboard';
import { SavingsSimulator } from '@/sections/SavingsSimulator';
import { CreditSimulator } from '@/sections/CreditSimulator';
import { AnalystePremium } from '@/sections/AnalystePremium';
import { AuthPage } from '@/sections/Auth';
import { AuthCallback } from '@/sections/AuthCallback';
import { LegalNotice } from '@/sections/LegalNotice';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Initialisation de Supabase Auth
  useEffect(() => {
    useAuthStore.getState().initialize();
  }, []);

  // Chat Store
  const { chatMessages, sendMessage, isChatOpen, setIsChatOpen } = useChatStore();

  // Helper for old view names
  const getViewName = () => {
    const path = location.pathname;
    if (path === '/') return 'home';
    if (path.startsWith('/profil')) return 'profile';
    if (path.startsWith('/comparateur')) return 'comparator';
    if (path.startsWith('/resultat')) return 'results';
    if (path.startsWith('/banque')) return 'bank-detail';
    if (path.startsWith('/tarifs')) return 'tarifs';
    if (path.startsWith('/simulateur-credit')) return 'credit';
    if (path.startsWith('/simulateur')) return 'simulateur';
    if (path.startsWith('/analyste-premium')) return 'analyste';
    if (path.startsWith('/dashboard')) return 'dashboard';
    if (path.startsWith('/connexion')) return 'auth';
    if (path.startsWith('/mentions-legales')) return 'legal-notice';
    return '';
  };

  const handleNavigate = (view: string) => {
    const routes: Record<string, string> = {
      'home': '/',
      'profile': '/profil',
      'comparator': '/comparateur',
      'results': '/resultat',
      'bank-detail': '/comparateur', // fallback if no ID
      'tarifs': '/tarifs',
      'simulateur': '/simulateur',
      'credit': '/simulateur-credit',
      'analyste': '/analyste-premium',
      'dashboard': '/dashboard',
      'auth': '/connexion',
      'legal-notice': '/mentions-legales'
    };
    navigate(routes[view] || '/');
  };

  // Ne pas afficher de Header ni Footer si on est sur la page d'authentification
  const isAuthPage = location.pathname === '/connexion';

  return (
    <div className="min-h-screen bg-background relative flex flex-col">
      {!isAuthPage && (
        <Header
          onNavigate={handleNavigate}
          currentView={getViewName()}
        />
      )}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/connexion" element={<AuthPage />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
          <Route path="/tarifs" element={<Pricing />} />
          <Route path="/simulateur" element={<SavingsSimulator />} />
          <Route path="/simulateur-credit" element={<CreditSimulator />} />
          <Route path="/analyste-premium" element={<AnalystePremium />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profil" element={<ProfileFormWrapper />} />
          <Route path="/resultat" element={<ResultsWrapper />} />
          <Route path="/comparateur" element={<ComparatorWrapper />} />
          <Route path="/banque/:id" element={<BankDetailWrapper />} />
          <Route path="/mentions-legales" element={<LegalNotice />} />
        </Routes>
      </main>

      <ChatAssistant
        messages={chatMessages}
        onSendMessage={sendMessage}
        isOpen={isChatOpen}
        onToggle={() => setIsChatOpen(!isChatOpen)}
      />

      <Toaster position="top-center" />
    </div>
  );
}

function ProfileFormWrapper() {
  const { profile, currentStep, updateProfile, nextStep, prevStep, completeProfile } = useProfileStore();
  const navigate = useNavigate();

  return (
    <ProfileForm
      profile={profile}
      currentStep={currentStep}
      onUpdateProfile={updateProfile}
      onNextStep={nextStep}
      onPrevStep={prevStep}
      onComplete={() => {
        completeProfile();
        navigate('/resultat');
      }}
      onCancel={() => navigate('/')}
    />
  );
}

function ResultsWrapper() {
  const { profile, getRecommendation, resetProfile } = useProfileStore();
  const { setIsChatOpen } = useChatStore();
  const navigate = useNavigate();
  const recommendation = getRecommendation();

  return (
    <Results
      profile={profile}
      recommendation={recommendation}
      onViewDetails={(bankId) => navigate(`/banque/${bankId}`)}
      onCompareOthers={() => navigate('/comparateur')}
      onModifyProfile={() => {
        resetProfile();
        navigate('/profil');
      }}
      onOpenChat={() => setIsChatOpen(true)}
    />
  );
}

function ComparatorWrapper() {
  const { selectedBanks, toggleBankSelection, clearSelection } = useComparisonStore();
  const { isLoggedIn } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      toast.error('Création de compte requise', {
        description: 'Le moteur de comparaison exclusif nécessite au minimum un compte gratuit pour y accéder.',
      });
      navigate('/connexion');
    }
  }, [isLoggedIn, navigate]);

  if (!isLoggedIn) return null;

  return (
    <Comparator
      selectedBanks={selectedBanks}
      onToggleBank={toggleBankSelection}
      onClearSelection={clearSelection}
      onViewBankDetails={(bankId) => navigate(`/banque/${bankId}`)}
    />
  );
}

import { useParams } from 'react-router-dom';
import { banks } from '@/data/banks';

function BankDetailWrapper() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { setIsChatOpen } = useChatStore();

  const bank = banks.find(b => b.id === id) || null;

  return (
    <BankDetail
      bank={bank}
      onBack={() => navigate('/comparateur')}
      onOpenChat={() => setIsChatOpen(true)}
    />
  );
}

export default App;
