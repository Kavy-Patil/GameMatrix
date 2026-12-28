-- GameVault: who may use which table through the API
--
-- Supabase projects created since 30 May 2026 no longer open new tables to the API by themselves, so
-- without this file the site gets "permission denied" and no enquiry can be sent. Older projects opened
-- everything, which is more than the site needs. The row level security policies still apply on top.

REVOKE ALL ON public.games, public.enquiries, public.admin_users, public.admin_audit_logs FROM anon, authenticated;

-- Visitors: read the catalog and send an enquiry, nothing else
GRANT SELECT ON public.games TO anon, authenticated;
GRANT INSERT ON public.enquiries TO anon, authenticated;

-- Signed-in accounts: the policies only let administrators through
GRANT INSERT, UPDATE, DELETE ON public.games TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.enquiries TO authenticated;
GRANT SELECT, INSERT ON public.admin_audit_logs TO authenticated;
GRANT SELECT ON public.admin_users TO authenticated;

-- Server-side tools that use the secret key
GRANT ALL ON public.games, public.enquiries, public.admin_users, public.admin_audit_logs TO service_role;

-- This function runs with the rights of its owner, so it must not look up names in other schemas
ALTER FUNCTION public.check_enquiry_submission_safety() SET search_path = '';
