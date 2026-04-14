-- Ajout des colonnes manquantes à la table profiles pour supporter l'auth et le statut premium
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS full_name TEXT,
ADD COLUMN IF NOT EXISTS avatar_url TEXT,
ADD COLUMN IF NOT EXISTS is_premium BOOLEAN DEFAULT false;

-- Mise à jour des commentaires
COMMENT ON COLUMN public.profiles.full_name IS 'Nom complet de l''utilisateur (synchro Auth)';
COMMENT ON COLUMN public.profiles.is_premium IS 'Statut premium pour accès aux simulateurs avancés et IA Analyste.';
