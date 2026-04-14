-- 1. SECURISATION DE LA TABLE PROFILES
-- On suppose que la table 'profiles' existe ou doit être créée
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    type TEXT,
    revenus BIGINT DEFAULT 0,
    objectifs TEXT[],
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Les utilisateurs peuvent voir leur propre profil"
ON public.profiles FOR SELECT
USING (auth.uid() = id);

CREATE POLICY "Les utilisateurs peuvent modifier leur propre profil"
ON public.profiles FOR UPDATE
USING (auth.uid() = id);

CREATE POLICY "Les utilisateurs peuvent insérer leur propre profil"
ON public.profiles FOR INSERT
WITH CHECK (auth.uid() = id);

-- 2. SECURISATION DE LA TABLE USER_HISTORY (Simulations/Rapports)
CREATE TABLE IF NOT EXISTS public.user_history (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    type TEXT NOT NULL, -- 'epargne', 'credit', 'comparaison'
    date TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.user_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Les utilisateurs peuvent voir leur propre historique"
ON public.user_history FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Les utilisateurs peuvent ajouter à leur historique"
ON public.user_history FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Les utilisateurs peuvent supprimer leur historique"
ON public.user_history FOR DELETE
USING (auth.uid() = user_id);

-- 3. SECURISATION DES GRANTS (Prevention brute)
REVOKE ALL ON public.profiles FROM anon;
REVOKE ALL ON public.user_history FROM anon;

-- Commentaire de documentation
COMMENT ON TABLE public.profiles IS 'Données de profil utilisateur - Accès strict par propriétaire via RLS.';
COMMENT ON TABLE public.user_history IS 'Historique des simulations et archivage PDF - Accès strict par propriétaire via RLS.';
