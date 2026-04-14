import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function AuthCallback() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    // Supabase intercepte automatiquement l'URL avec les informations (hash auth)
    const handleCallback = async () => {
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        setStatus('error');
      } else if (data.session) {
        setStatus('success');
      } else {
        // En cas de hash incomplet ou de clic expiré, ça tombe souvent en erreur ici
        setStatus('error');
      }
    };

    handleCallback();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full shadow-lg border-0">
        <CardContent className="pt-6 pb-8 px-8 text-center flex flex-col items-center">
          
          {status === 'loading' && (
            <>
              <Loader2 className="w-16 h-16 text-blue-500 animate-spin mb-4" />
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Vérification en cours...</h2>
              <p className="text-slate-500">Veuillez patienter pendant que nous validons votre adresse e-mail.</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Compte validé !</h2>
              <p className="text-slate-500 mb-6">Votre adresse e-mail a bien été confirmée. Vous pouvez maintenant profiter pleinement de BanqueCompare.</p>
              <Button onClick={() => navigate('/dashboard')} className="w-full bg-emerald-600 hover:bg-emerald-700">
                Accéder à mon tableau de bord
              </Button>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <XCircle className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Lien invalide ou expiré</h2>
              <p className="text-slate-500 mb-6">Ce lien de confirmation n'est plus valide. Veuillez vous connecter pour recevoir un nouveau lien.</p>
              <Button onClick={() => navigate('/connexion')} variant="outline" className="w-full">
                Retour à la connexion
              </Button>
            </>
          )}

        </CardContent>
      </Card>
    </div>
  );
}
