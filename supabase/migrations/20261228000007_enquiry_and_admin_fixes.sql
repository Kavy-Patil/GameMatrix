-- GameVault: fixes for problems found in migrations 2, 4 and 5

-- ========================================================
-- 1. ACCEPT PHONE ENQUIRIES
-- ========================================================
-- The enquiry form offers WhatsApp, email and phone, but the first version of this policy left out
-- 'phone', so the database refused every enquiry sent with a phone number.
DROP POLICY IF EXISTS "Public can submit enquiries with validation" ON public.enquiries;
CREATE POLICY "Public can submit enquiries with validation"
  ON public.enquiries
  FOR INSERT
  WITH CHECK (
    status = 'NEW' AND
    lower(contact_method) IN ('whatsapp', 'email', 'phone', 'discord', 'telegram') AND
    length(customer_name) BETWEEN 2 AND 100 AND
    length(contact_value) BETWEEN 3 AND 120 AND
    length(game_id) BETWEEN 1 AND 200 AND
    length(game_title) BETWEEN 1 AND 300 AND
    length(coalesce(message, '')) <= 2000
  );

-- ========================================================
-- 2. MAKE THE ADMIN PROTECTION WORK
-- ========================================================
-- The first version was SECURITY DEFINER, so current_user was always the owner of the function and
-- the check could never fail. It also returned NEW for deletions, which is NULL there and made
-- PostgreSQL skip every deletion without an error.
CREATE OR REPLACE FUNCTION public.prevent_admin_self_promotion()
RETURNS TRIGGER AS $$
BEGIN
  IF current_user IN ('anon', 'authenticated') THEN
    RAISE EXCEPTION 'Self-service creation or modification of administrator privileges is strictly forbidden.'
      USING ERRCODE = 'P0001';
  END IF;
  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY INVOKER SET search_path = '';

-- ========================================================
-- 3. LET AN ADMIN ACCOUNT WITH HISTORY BE REMOVED
-- ========================================================
-- Removing an account sets admin_user_id to NULL in its audit records (ON DELETE SET NULL). The
-- trigger refused that too, so an account that had ever done anything could not be removed.
-- Every other change to an audit record is still refused.
CREATE OR REPLACE FUNCTION public.prevent_audit_log_modification()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'UPDATE'
    AND OLD.admin_user_id IS NOT NULL
    AND NEW.admin_user_id IS NULL
    AND to_jsonb(NEW) - 'admin_user_id' = to_jsonb(OLD) - 'admin_user_id'
    AND NOT EXISTS (SELECT 1 FROM auth.users WHERE id = OLD.admin_user_id)
  THEN
    RETURN NEW;
  END IF;
  RAISE EXCEPTION 'Audit log records are strictly immutable and cannot be modified or deleted (Tamper-Resistant Audit Trail).'
    USING ERRCODE = 'P0001';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = '';

-- ========================================================
-- 4. NO INVENTED RATINGS
-- ========================================================
-- A game without a rating used to get 4.5 stars. 0 means "not rated" in the site.
ALTER TABLE public.games ALTER COLUMN rating SET DEFAULT 0;
