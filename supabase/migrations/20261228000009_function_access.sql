-- GameVault: the trigger functions are only for the database itself
--
-- By default everybody may call a new function, and Supabase's security check warns about that.
-- The triggers keep working: PostgreSQL does not check this right when a trigger fires.
REVOKE EXECUTE ON FUNCTION
  public.check_enquiry_submission_safety(),
  public.prevent_admin_self_promotion(),
  public.prevent_audit_log_modification()
FROM PUBLIC, anon, authenticated;
