-- Promote a user to admin in the profiles table
-- Usage:
-- 1. Replace <newly_created_user_id> with the actual user ID from the auth.users table.
-- 2. Run this script after creating the user via the Supabase Auth Dashboard or API.

UPDATE public.profiles
SET role = 'admin', membership_type = 'premium'
WHERE user_id = 'd216ff45-5254-428b-815d-4c41936b8114'; 


-- Option B (Recommended): Promote by admin email configured in app_settings (idempotent and portable)
-- This block will:
-- 1) Read admin email from public.app_settings (key = 'admin_email')
-- 2) Find the matching auth.users row
-- 3) Set profiles.role/membership and merge JWT user metadata to include role: 'admin'
DO $$
DECLARE
  admin_email_text TEXT;
  admin_email_json JSONB;
  admin_user_id UUID;
BEGIN
  -- Read admin email from app_settings. In init script, the value is a JSON string (e.g. '"email@example.com"').
  SELECT value INTO admin_email_json
  FROM public.app_settings
  WHERE key = 'admin_email';

  IF admin_email_json IS NOT NULL THEN
    -- Extract plain text from JSON value
    admin_email_text := TRIM(BOTH '"' FROM admin_email_json::text);

    -- Lookup the auth user by email
    SELECT id INTO admin_user_id
    FROM auth.users
    WHERE email = admin_email_text;

    IF admin_user_id IS NOT NULL THEN
      -- Ensure profile shows admin/premium
      UPDATE public.profiles
      SET role = 'admin', membership_type = 'premium'
      WHERE user_id = admin_user_id;

      -- Ensure JWT metadata contains role: 'admin' (and membership_type for convenience)
      UPDATE auth.users
      SET raw_user_meta_data = COALESCE(raw_user_meta_data, '{}'::jsonb)
        || jsonb_build_object('role', 'admin')
        || jsonb_build_object('membership_type', 'premium')
      WHERE id = admin_user_id;
    END IF;
  END IF;
END $$;
