-- Enable RLS on the banks table
ALTER TABLE public.banks ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public select access
CREATE POLICY "Allow public read-only access to banks"
ON public.banks
FOR SELECT
TO public
USING (true);

-- Revoke all modification rights from anonymous/authenticated roles to be safe
-- RLS already blocks them if no policy exists, but this is an extra layer
REVOKE INSERT, UPDATE, DELETE ON public.banks FROM anon;
REVOKE INSERT, UPDATE, DELETE ON public.banks FROM authenticated;

-- Comment on why this is done
COMMENT ON TABLE public.banks IS 'Bank comparison data - Public read-only via RLS.';
