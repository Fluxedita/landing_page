-- Add enabled_sections to user_preferences (replaces legacy user_sidebar_settings)
-- Idempotent migration: safe to run multiple times

-- Create the column if it does not exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'user_preferences'
      AND column_name = 'enabled_sections'
  ) THEN
    ALTER TABLE public.user_preferences
      ADD COLUMN enabled_sections JSONB DEFAULT '[]'::jsonb;
  END IF;
END $$;

-- Ensure RLS is enabled and policy exists (policy creation is centralized in combined_rls_policies.sql)
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

-- Optional: validate JSON array type for enabled_sections
CREATE OR REPLACE FUNCTION public.validate_enabled_sections()
RETURNS trigger AS $$
BEGIN
  IF NEW.enabled_sections IS NOT NULL AND jsonb_typeof(NEW.enabled_sections) <> 'array' THEN
    RAISE EXCEPTION 'enabled_sections must be a JSON array';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'trg_validate_enabled_sections'
  ) THEN
    CREATE TRIGGER trg_validate_enabled_sections
    BEFORE INSERT OR UPDATE ON public.user_preferences
    FOR EACH ROW EXECUTE FUNCTION public.validate_enabled_sections();
  END IF;
END $$;
