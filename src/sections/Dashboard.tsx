import { useState, useEffect } from 'react';
import { 
  Building2, 
  BarChart3, 
  Settings, 
  User,
  Crown,
  FileText,
  Clock,
  Sparkles,
  ChevronRight,
  Download,
  PiggyBank,
  Calculator,
  UserCog,
  Lock,
  LayoutDashboard
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useAuthStore } from '@/stores/useAuthStore';
import { useHistoryStore } from '@/stores/useHistoryStore';
import { useProfileStore } from '@/stores/useProfileStore';
import { useNavigate } from 'react-router-dom';
import { getAIChatResponse } from '@/services/aiChat';
import { cn } from '@/lib/utils';
import { banks } from '@/data/banks';

export function Dashboard() {
  const { user, isPremium, logout } = useAuthStore();
  const { reports, clearHistory } = useHistoryStore();
  const { profile } = useProfileStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedReport, setSelectedReport] = useState<{title: string, content: string, date: string} | null>(null);
  
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);

  useEffect(() => {
    if (!user) navigate('/');
  }, [user, navigate]);

  if (!user) return null;

  const handleRedownload = async (reportTitle: string, reportContent: string) => {
    try {
      // Chargement dynamique des bibliothèques nécessaires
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

      // BARRE D'ENTÊTE PREMIUM
      doc.setFillColor(37, 99, 235); // Blue 600
      doc.rect(0, 0, 210, 40, 'F');
      
      doc.setFont("helvetica", "bold");
      doc.setFontSize(24);
      doc.setTextColor(255, 255, 255);
      doc.text("BanqueCompare CI", 14, 20);
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.text("Expert IA en Services Financiers - Rapport Archivé", 14, 28);

      // TITRE DU RAPPORT
      let currentY = 55;
      doc.setFontSize(18);
      doc.setTextColor(30, 41, 59); // Slate 800
      doc.setFont("helvetica", "bold");
      doc.text(reportTitle, 14, currentY);

      currentY += 10;
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 116, 139); // Slate 500
      doc.text(`Rapport généré le ${new Date().toLocaleDateString('fr-FR')}`, 14, currentY);

      currentY += 15;

      // ANALYSE DU TEXTE (Parsing intelligent)
      const sections = reportContent.split('\n\n');
      
      sections.forEach(section => {
        if (section.startsWith('Score :')) {
          // Encadré de Score
          doc.setFillColor(248, 250, 252);
          doc.roundedRect(14, currentY, 182, 15, 3, 3, 'F');
          doc.setFont("helvetica", "bold");
          doc.setFontSize(12);
          doc.setTextColor(37, 99, 235);
          doc.text(section, 20, currentY + 10);
          currentY += 25;
        } 
        else if (section.startsWith('Économies :')) {
          // Encadré d'Économies
          doc.setFillColor(240, 253, 244); // Green 50
          doc.roundedRect(14, currentY, 182, 15, 3, 3, 'F');
          doc.setFont("helvetica", "bold");
          doc.setFontSize(12);
          doc.setTextColor(22, 163, 74); // Green 600
          doc.text(section, 20, currentY + 10);
          currentY += 25;
        }
        else if (section.includes('Justification :') || section.includes('Explication IA :') || section.includes('AVIS IA:')) {
          const lines = section.split('\n');
          const title = lines[0];
          const content = lines.slice(1).join('\n');

          doc.setFont("helvetica", "bold");
          doc.setFontSize(13);
          doc.setTextColor(147, 51, 234); // Purple 600
          doc.text(title, 14, currentY);
          
          currentY += 7;
          doc.setFont("helvetica", "normal");
          doc.setFontSize(10);
          doc.setTextColor(51, 65, 85);
          const splitText = doc.splitTextToSize(content, 175);
          doc.text(splitText, 14, currentY);
          currentY += (splitText.length * 5) + 12;
        }
        else {
          // Texte standard
          doc.setFont("helvetica", "normal");
          doc.setFontSize(10);
          doc.setTextColor(71, 85, 105);
          const lines = doc.splitTextToSize(section, 180);
          doc.text(lines, 14, currentY);
          currentY += (lines.length * 5) + 10;
        }

        // Vérification saut de page
        if (currentY > 270) {
          doc.addPage();
          currentY = 20;
        }
      });

      // FOOTER
      const pageCount = (doc as any).internal.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text(`BankCompare - Page ${i} sur ${pageCount} | Document confidentiel`, 105, 290, { align: "center" });
      }

      doc.save(`Rapport_${reportTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
    } catch (error) {
      console.error("Erreur génération PDF:", error);
    }
  };

  useEffect(() => {
    const fetchAiSummary = async () => {
      if (!isPremium || !profile || aiSummary) return;
      setIsSummaryLoading(true);
      try {
        const prompt = `Synthèse rapide pour le tableau de bord de l'utilisateur BankCompare :
         Profession : ${profile.type || 'Non défini'}
         Revenus : ${profile.revenus?.toLocaleString() || '0'} FCFA
         Objectifs : ${profile.objectifs?.join(', ') || 'Non défini'}
        Génère une synthèse de 2 phrases sur sa situation et ses opportunités d'économies. Parle directement à l'utilisateur. Ton professionnel et motivant.`;
        const res = await getAIChatResponse([{ role: 'user', content: prompt }]);
        setAiSummary(res);
      } catch (e) {
        console.error(e);
      } finally {
        setIsSummaryLoading(false);
      }
    };

    if (activeTab === 'overview') fetchAiSummary();
  }, [activeTab, isPremium, profile, aiSummary]);

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="flex items-center gap-4">
            {user.avatar_url ? (
              <img src={user.avatar_url} alt={user.name} className="w-16 h-16 rounded-2xl shadow-sm border border-slate-200" />
            ) : (
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center">
                <User className="w-8 h-8 text-slate-400" />
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Bienvenue, {user.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-slate-500 text-sm">{user.email}</p>
                {isPremium ? (
                  <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 border-0 flex items-center gap-1">
                    <Crown className="w-3 h-3" /> Membre Premium
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="font-normal">
                    Plan Standard
                  </Badge>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex gap-3">
            {!isPremium && (
              <Button onClick={() => navigate('/tarifs')} className="bg-amber-500 hover:bg-amber-600 text-white shadow-sm border-0">
                <Crown className="w-4 h-4 mr-2" />
                Passer Premium
              </Button>
            )}
            <Button variant="outline" onClick={() => navigate('/comparateur')}>
              <BarChart3 className="w-4 h-4 mr-2" />
              Nouvelle comparaison
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Sidebar Navigation */}
          <div className="md:col-span-3 space-y-2">
            <Button 
              variant={activeTab === 'overview' ? 'default' : 'ghost'} 
              className={`w-full justify-start ${activeTab === 'overview' ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 shadow-none' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <LayoutDashboard className="w-4 h-4 mr-3" />
              Vue d'ensemble
            </Button>
            <Button 
              variant={activeTab === 'history' ? 'default' : 'ghost'} 
              className={`w-full justify-start ${activeTab === 'history' ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 shadow-none' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              <FileText className="w-4 h-4 mr-3" />
              Mes Rapports
            </Button>
            <Button 
              variant={activeTab === 'settings' ? 'default' : 'ghost'} 
              className={`w-full justify-start ${activeTab === 'settings' ? 'bg-blue-50 text-blue-700 hover:bg-blue-100 shadow-none' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <Settings className="w-4 h-4 mr-3" />
              Paramètres
            </Button>
            <div className="pt-4 mt-4 border-t border-slate-200">
              <Button variant="ghost" className="w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700" onClick={logout}>
                Déconnexion
              </Button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="md:col-span-9 space-y-6">
            
            {activeTab === 'overview' && (
              <>
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card className="border-slate-200 shadow-sm">
                    <CardContent className="p-6">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <p className="text-sm text-slate-500 font-medium">Comparaisons générées</p>
                      <p className="text-2xl font-bold text-slate-900 mt-1">{reports.length}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-slate-200 shadow-sm">
                    <CardContent className="p-6">
                      <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                        <BarChart3 className="w-5 h-5 text-emerald-600" />
                      </div>
                      <p className="text-sm text-slate-500 font-medium">Économies potentielles</p>
                      <p className="text-2xl font-bold text-slate-900 mt-1">
                        {profile.userBankDetails?.name ? (
                          <>
                            {Math.round(useProfileStore.getState().getRecommendation()?.savings || 0).toLocaleString()} F
                            <span className="text-sm text-slate-500 font-normal">/an</span>
                          </>
                        ) : (
                          <span className="text-base text-blue-600 cursor-pointer" onClick={() => navigate('/profil')}>Évaluer ma banque</span>
                        )}
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border-slate-200 shadow-sm">
                    <CardContent className="p-6">
                      <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                        <Sparkles className="w-5 h-5 text-amber-600" />
                      </div>
                      <p className="text-sm text-slate-500 font-medium">Statut IA Expert</p>
                      <p className="text-lg font-bold text-slate-900 mt-1">{isPremium ? 'Illimité (Actif)' : 'Restreint'}</p>
                    </CardContent>
                  </Card>
                </div>

                 {/* AI Summary Card */}
                 <Card className={cn(
                   "border-blue-100 shadow-sm overflow-hidden transition-all",
                   isPremium ? "bg-gradient-to-r from-blue-50 to-indigo-50" : "bg-slate-50 grayscale-[0.5] opacity-80"
                 )}>
                   <CardContent className="p-6">
                     <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                       <div className={cn(
                         "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg",
                         isPremium ? "bg-blue-600 shadow-blue-200" : "bg-slate-300 shadow-slate-100"
                       )}>
                         <Sparkles className="w-6 h-6 text-white" />
                       </div>
                       <div className="flex-1 space-y-1">
                         <div className="flex items-center gap-2">
                            <h3 className="font-bold text-slate-900">Synthèse Personnalisée</h3>
                             {!isPremium && <LockBadge />}
                         </div>
                         
                         {isPremium ? (
                           <>
                             {isSummaryLoading ? (
                               <div className="flex items-center gap-2 text-slate-500 text-sm animate-pulse">
                                 Génération de votre analyse stratégique...
                               </div>
                             ) : (
                               <p className="text-slate-700 text-sm leading-relaxed italic">
                                 "{aiSummary || "Votre analyse est en cours de préparation..."}"
                               </p>
                             )}
                           </>
                         ) : (
                           <p className="text-slate-500 text-sm leading-relaxed">
                             Devenez membre Premium pour débloquer votre analyse stratégique basée sur votre profil {profile?.type ? `de ${profile.type}` : ''}.
                           </p>
                         )}
                       </div>
                       {!isPremium && (
                         <Button variant="outline" size="sm" onClick={() => navigate('/tarifs')} className="border-blue-200 text-blue-600 hover:bg-blue-50 shrink-0">
                           Débloquer
                         </Button>
                       )}
                     </div>
                   </CardContent>
                 </Card>

                {/* Quick Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card className="border-slate-200 shadow-sm hover:border-blue-300 transition-colors cursor-pointer group" onClick={() => navigate('/simulateur')}>
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                                <PiggyBank className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 text-sm">Simu. Épargne</p>
                                <p className="text-xs text-slate-500">Anticiper vos gains</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-slate-200 shadow-sm hover:border-blue-300 transition-colors cursor-pointer group" onClick={() => navigate('/simulateur-credit')}>
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                                <Calculator className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 text-sm">Simu. Crédit</p>
                                <p className="text-xs text-slate-500">Calculer un emprunt</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-slate-200 shadow-sm hover:border-blue-300 transition-colors cursor-pointer group" onClick={() => navigate('/analyste-premium')}>
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                                <Sparkles className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 text-sm">Analyse Expert</p>
                                <p className="text-xs text-slate-500">Banque vs Mobile Money</p>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="border-slate-200 shadow-sm hover:border-blue-300 transition-colors cursor-pointer group" onClick={() => navigate('/profil')}>
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center group-hover:bg-slate-100 transition-colors">
                                <UserCog className="w-5 h-5 text-slate-600" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-900 text-sm">Mon Profil</p>
                                <p className="text-xs text-slate-500">Mettre à jour</p>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Activity */}
                <Card className="border-slate-200 shadow-sm overflow-hidden">
                  <CardHeader className="bg-slate-50 border-b border-slate-100 pb-4">
                    <CardTitle className="text-lg flex justify-between items-center">
                      Activité Récente
                      {reports.length > 0 && (
                        <Button variant="ghost" size="sm" className="text-blue-600 text-sm h-8" onClick={() => setActiveTab('history')}>
                          Tout voir <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-slate-100">
                      {reports.length === 0 ? (
                        <div className="p-8 text-center text-slate-500">
                          Aucune comparaison générée. Rendez-vous sur le comparateur.
                        </div>
                      ) : (
                        reports.slice(0, 3).map(report => {
                          const associatedBank = banks.find(b => report.title.toLowerCase().includes(b.name.toLowerCase()));
                          
                          return (
                            <div key={report.id} className="p-4 sm:px-6 flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSelectedReport(report)}>
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-slate-100 shadow-sm p-1.5 overflow-hidden">
                                  {associatedBank?.logo ? (
                                    <img src={associatedBank.logo} alt="" className="w-full h-full object-contain" />
                                  ) : (
                                    <Building2 className="w-5 h-5 text-blue-500" />
                                  )}
                                </div>
                                <div>
                                  <p className="font-medium text-slate-900">{report.title}</p>
                                  <p className="text-sm text-slate-500 flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {new Date(report.date).toLocaleDateString()}
                                  </p>
                                </div>
                              </div>
                              <Button variant="outline" size="sm" onClick={(e) => { e.stopPropagation(); handleRedownload(report.title, report.content); }}>
                                <Download className="w-4 h-4 lg:mr-2" />
                                <span className="hidden lg:inline">Télécharger PDF</span>
                              </Button>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </CardContent>
                </Card>

              </>
            )}

            {activeTab === 'history' && (
              <Card className="border-slate-200 shadow-sm">
                <CardHeader className="flex flex-row justify-between items-center">
                  <CardTitle>Historique et Rapports IA</CardTitle>
                  {reports.length > 0 && (
                    <Button variant="ghost" className="text-red-500 hover:text-red-700 hover:bg-red-50" size="sm" onClick={clearHistory}>
                      Tout effacer
                    </Button>
                  )}
                </CardHeader>
                <CardContent>
                  {reports.length === 0 ? (
                    <div className="text-center py-12">
                      <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-slate-900">Aucun rapport complet</h3>
                      <p className="text-slate-500 mt-2">Générez une nouvelle comparaison pour démarrer votre historique.</p>
                      <Button onClick={() => navigate('/comparateur')} className="mt-6">Démarrer une analyse</Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {reports.map(report => (
                        <div key={report.id} className="flex justify-between items-center p-4 border border-slate-100 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer" onClick={() => setSelectedReport(report)}>
                          <div>
                            <p className="font-medium text-slate-900">{report.title}</p>
                            <p className="text-sm text-slate-500">{new Date(report.date).toLocaleString('fr-FR')}</p>
                          </div>
                          <Button variant="secondary" onClick={(e) => { e.stopPropagation(); handleRedownload(report.title, report.content); }}>
                            <Download className="w-4 h-4 mr-2" />
                            Récupérer PDF
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {activeTab === 'settings' && (
              <Card className="border-slate-200 shadow-sm">
                <CardHeader>
                  <CardTitle>Paramètres du compte</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid gap-4">
                    <div className="flex justify-between items-center p-4 border rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900">Plan actuel</p>
                        <p className="text-sm text-slate-500">{isPremium ? 'Premium (Facturation mensuelle)' : 'Free (Gratuit)'}</p>
                      </div>
                      <Button variant="outline" onClick={() => navigate('/tarifs')}>
                        {isPremium ? 'Gérer mon abonnement' : 'Mettre à niveau'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

          </div>
        </div>
      </div>

      {/* Report Viewer Modal */}
      <Dialog open={selectedReport !== null} onOpenChange={(open) => !open && setSelectedReport(null)}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-hidden flex flex-col">
          <DialogHeader className="border-b border-slate-100 pb-4 shrink-0">
            <DialogTitle className="text-xl flex items-center justify-between">
              {selectedReport?.title}
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => selectedReport && handleRedownload(selectedReport.title, selectedReport.content)}
                className="mr-6 bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200"
              >
                <Download className="w-4 h-4 mr-2" />
                Version PDF
              </Button>
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto p-2 sm:p-4">
            <pre className="whitespace-pre-wrap font-mono text-sm text-slate-700 bg-slate-50 p-6 rounded-lg border border-slate-100">
              {selectedReport?.content}
            </pre>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}


function LockBadge({ className }: { className?: string }) {
  return (
    <Badge variant="outline" className={cn("bg-slate-100 text-slate-500 border-slate-200 flex items-center px-3 py-1", className)}>
      <Lock className="w-3 h-3 mr-1" />
      Verrouillé
    </Badge>
  );
}
