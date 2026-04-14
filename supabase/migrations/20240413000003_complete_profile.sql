-- Migration 003: Finalisation du profil utilisateur
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS age INTEGER DEFAULT 25,
ADD COLUMN IF NOT EXISTS situation TEXT,
ADD COLUMN IF NOT EXISTS usages TEXT[] DEFAULT '{}',
ADD COLUMN IF NOT EXISTS nb_retraits INTEGER DEFAULT 6,
ADD COLUMN IF NOT EXISTS current_bank_id TEXT,
ADD COLUMN IF NOT EXISTS user_bank_details JSONB DEFAULT '{
    "name": "",
    "monthlyFee": 0,
    "withdrawalFee": 0,
    "transferFee": 0,
    "hasApp": true,
    "hasWeb": true
  }';

COMMENT ON COLUMN public.profiles.user_bank_details IS 'Détails techniques de la banque actuelle de l utilisateur pour calcul des économies.';
