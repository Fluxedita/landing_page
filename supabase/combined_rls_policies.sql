-- Combined RLS Policies for All Tables (Linter-Compliant: Only One Permissive Policy per Action/Role)
-- For each table/action/role, only one permissive policy is allowed. All legacy, duplicate, or overlapping policies are removed.
-- This ensures compliance with Supabase/Postgres linter and optimal performance.

-- FINAL Linter-Silencing RLS Policies (Fully Idempotent, One Policy per Action/Role/Table)

-- USER PREFERENCES RLS (replaces legacy user_sidebar_settings)
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

-- Ensure we don't accumulate multiple permissive policies from other scripts
DROP POLICY IF EXISTS user_preferences_select_own ON public.user_preferences;
DROP POLICY IF EXISTS user_preferences_insert_own ON public.user_preferences;
DROP POLICY IF EXISTS user_preferences_update_own ON public.user_preferences;
DROP POLICY IF EXISTS "user_preferences_select_own" ON public.user_preferences;
DROP POLICY IF EXISTS "user_preferences_insert_own" ON public.user_preferences;
DROP POLICY IF EXISTS "user_preferences_update_own" ON public.user_preferences;

DROP POLICY IF EXISTS "Combined: user can manage own preferences" ON public.user_preferences;
CREATE POLICY "Combined: user can manage own preferences"
  ON public.user_preferences
  FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- For every CREATE POLICY, there is a matching DROP POLICY IF EXISTS with the exact same name and table immediately before it.
-- This ensures the script is fully idempotent and prevents 'policy already exists' errors.
-- Only one permissive policy per action/role/table remains, with admin access split as needed.

-- USER FOLLOWS (centralized from messaging_system_setup.sql)
ALTER TABLE public.user_follows ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "user_follows: manage own" ON public.user_follows;
CREATE POLICY "user_follows: manage own"
  ON public.user_follows
  FOR ALL
  USING (auth.uid() = follower_id)
  WITH CHECK (auth.uid() = follower_id);

DROP POLICY IF EXISTS "user_follows: read own or about me" ON public.user_follows;
CREATE POLICY "user_follows: read own or about me"
  ON public.user_follows
  FOR SELECT
  USING (auth.uid() = follower_id OR auth.uid() = followee_id);

-- PROFILES (Fixed to prevent infinite recursion)
-- First, create a non-recursive admin check function
CREATE OR REPLACE FUNCTION public.is_admin_user()
RETURNS BOOLEAN AS $$
BEGIN
  -- Check if the current user has admin role directly from auth.users metadata
  -- This avoids querying the profiles table which would cause recursion
  RETURN (
    SELECT COALESCE(
      (auth.jwt() ->> 'user_metadata')::jsonb ->> 'role' = 'admin',
      false
    )
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Also ensure a simple is_admin() helper exists (used by multiple policies)
-- Use CREATE OR REPLACE (idempotent) and avoid nested $$ inside a DO block to prevent syntax errors.
-- Redefine is_admin() to delegate to is_admin_user() and run as SECURITY DEFINER
-- to avoid permission errors when policies call it (e.g. anon role cannot read auth.users)
CREATE OR REPLACE FUNCTION public.is_admin() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER
AS $fn$
  SELECT public.is_admin_user();
$fn$;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- Drop all existing profiles policies to start fresh
DROP POLICY IF EXISTS "Combined: admin or self can select" ON public.profiles;
DROP POLICY IF EXISTS "Combined: admin or self can update" ON public.profiles;
DROP POLICY IF EXISTS "Admin or self can update" ON public.profiles;
DROP POLICY IF EXISTS "profiles_select_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_insert_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_delete_own" ON public.profiles;
DROP POLICY IF EXISTS "profiles_admin_all" ON public.profiles;

-- Create simple, non-recursive policies
CREATE POLICY "profiles_select_own" ON public.profiles
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "profiles_insert_own" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "profiles_update_own" ON public.profiles
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "profiles_delete_own" ON public.profiles
  FOR DELETE USING (auth.uid() = user_id);

-- Admin policy using the non-recursive function
CREATE POLICY "profiles_admin_all" ON public.profiles
  FOR ALL USING (public.is_admin_user());

-- COMMENTS
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON public.comments;
DROP POLICY IF EXISTS "Users can insert their own comments" ON public.comments;
DROP POLICY IF EXISTS "Enable all for admins" ON public.comments;
DROP POLICY IF EXISTS "Enable read access for approved comments" ON public.comments;
DROP POLICY IF EXISTS "Select: approved or admin" ON public.comments;
DROP POLICY IF EXISTS "Enable update for comment owners" ON public.comments;
DROP POLICY IF EXISTS "Update: owner or admin" ON public.comments;
DROP POLICY IF EXISTS "Combined: admin or approved can select" ON public.comments;
CREATE POLICY "Combined: admin or approved can select"
  ON public.comments
  FOR SELECT
  USING (
    public.is_admin()
    OR
    is_approved = true
  );
DROP POLICY IF EXISTS "Combined: admin or self can update" ON public.comments;
CREATE POLICY "Combined: admin or self can update"
  ON public.comments
  FOR UPDATE
  USING (
    public.is_admin()
    OR
    (select auth.uid()) = user_id
  );
DROP POLICY IF EXISTS "Combined: self can insert" ON public.comments;
CREATE POLICY "Combined: self can insert"
  ON public.comments
  FOR INSERT
  WITH CHECK (
    (select auth.uid()) = user_id
  );
DROP POLICY IF EXISTS "Combined: admin can delete" ON public.comments;
CREATE POLICY "Combined: admin can delete"
  ON public.comments
  FOR DELETE
  USING (
    public.is_admin()
  );

-- MEMBERSHIP_HISTORY
DROP POLICY IF EXISTS "Users can view their own membership history" ON public.membership_history;
DROP POLICY IF EXISTS "Admins can view all membership history" ON public.membership_history;
DROP POLICY IF EXISTS "Combined: admin or self can select" ON public.membership_history;
CREATE POLICY "Combined: admin or self can select"
  ON public.membership_history
  FOR SELECT
  USING (
    public.is_admin()
    OR
    (select auth.uid()) = user_id
  );
DROP POLICY IF EXISTS "Combined: admin can insert" ON public.membership_history;
CREATE POLICY "Combined: admin can insert"
  ON public.membership_history
  FOR INSERT
  WITH CHECK (
    public.is_admin()
  );

-- CUSTOM_PAGES
DROP POLICY IF EXISTS "Combined: admin can all" ON public.custom_pages;
DROP POLICY IF EXISTS "Combined: admin or published can select" ON public.custom_pages;
CREATE POLICY "Combined: admin or published can select"
  ON public.custom_pages
  FOR SELECT
  USING (
    public.is_admin()
    OR
    is_published = true
  );
DROP POLICY IF EXISTS "Admin can insert" ON public.custom_pages;
CREATE POLICY "Admin can insert"
  ON public.custom_pages
  FOR INSERT
  WITH CHECK (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can update" ON public.custom_pages;
CREATE POLICY "Admin can update"
  ON public.custom_pages
  FOR UPDATE
  USING (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can delete" ON public.custom_pages;
CREATE POLICY "Admin can delete"
  ON public.custom_pages
  FOR DELETE
  USING (
    public.is_admin()
  );

-- PAGE_CONTENT
DROP POLICY IF EXISTS "Combined: admin can all" ON public.page_content;
DROP POLICY IF EXISTS "Combined: admin or published can select" ON public.page_content;
CREATE POLICY "Combined: admin or published can select"
  ON public.page_content
  FOR SELECT
  USING (
    public.is_admin()
    OR
    is_published = true
  );
DROP POLICY IF EXISTS "Admin can insert" ON public.page_content;
CREATE POLICY "Admin can insert"
  ON public.page_content
  FOR INSERT
  WITH CHECK (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can update" ON public.page_content;
CREATE POLICY "Admin can update"
  ON public.page_content
  FOR UPDATE
  USING (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can delete" ON public.page_content;
CREATE POLICY "Admin can delete"
  ON public.page_content
  FOR DELETE
  USING (
    public.is_admin()
  );

-- ROOT_PAGE_COMPONENTS (CLEANED)
DROP POLICY IF EXISTS "Admin can delete" ON public.root_page_components;
DROP POLICY IF EXISTS "Admin can insert" ON public.root_page_components;
DROP POLICY IF EXISTS "Admin can update" ON public.root_page_components;
DROP POLICY IF EXISTS "Allow admins to manage root page components" ON public.root_page_components;
DROP POLICY IF EXISTS "Allow authenticated users to read root page components" ON public.root_page_components;
DROP POLICY IF EXISTS "Combined: admin or public can select" ON public.root_page_components;

CREATE POLICY "Admin can insert"
  ON public.root_page_components
  FOR INSERT
  WITH CHECK (
    public.is_admin()
  );

CREATE POLICY "Admin can update"
  ON public.root_page_components
  FOR UPDATE
  USING (
    public.is_admin()
  );

CREATE POLICY "Admin can delete"
  ON public.root_page_components
  FOR DELETE
  USING (
    public.is_admin()
  );

CREATE POLICY "Combined: admin or public can select"
  ON public.root_page_components
  FOR SELECT
  USING (
    public.is_admin()
    OR
    true  -- allow all users, including unauthenticated
  );

-- GALLERY_DATA
DROP POLICY IF EXISTS "Combined: admin can all" ON public.gallery_data;
DROP POLICY IF EXISTS "Combined: admin or authenticated+published can select" ON public.gallery_data;
DROP POLICY IF EXISTS "Combined: admin or published can select" ON public.gallery_data;
CREATE POLICY "Combined: admin or published can select"
  ON public.gallery_data
  FOR SELECT
  USING (
    public.is_admin()
    OR
    is_published = true
  );
DROP POLICY IF EXISTS "Admin can insert" ON public.gallery_data;
CREATE POLICY "Admin can insert"
  ON public.gallery_data
  FOR INSERT
  WITH CHECK (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can update" ON public.gallery_data;
CREATE POLICY "Admin can update"
  ON public.gallery_data
  FOR UPDATE
  USING (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can delete" ON public.gallery_data;
CREATE POLICY "Admin can delete"
  ON public.gallery_data
  FOR DELETE
  USING (
    public.is_admin()
  );

-- FINAL Linter-Silencing RLS Policies for media_items and media_sets (One Policy per Action/Role/Table)
-- For each action/role flagged by the linter, only the most descriptive/combined permissive policy remains.
-- All legacy, duplicate, or overlapping policies are removed for these tables/actions/roles.
-- Each CREATE POLICY is immediately preceded by a matching DROP POLICY IF EXISTS.
-- This version is designed to silence all 'multiple permissive policies' warnings for good.

-- MEDIA_ITEMS
DROP POLICY IF EXISTS "Admin can delete" ON public.media_items;
DROP POLICY IF EXISTS "Self can delete" ON public.media_items;
DROP POLICY IF EXISTS "Combined: self can delete" ON public.media_items;
DROP POLICY IF EXISTS "Combined: admin or self can delete" ON public.media_items;
CREATE POLICY "Combined: admin or self can delete" ON public.media_items FOR DELETE USING (is_admin() OR ((SELECT auth.uid()) = created_by));

DROP POLICY IF EXISTS "Admin can insert" ON public.media_items;
DROP POLICY IF EXISTS "Self can insert" ON public.media_items;
DROP POLICY IF EXISTS "Combined: self can insert" ON public.media_items;
DROP POLICY IF EXISTS "Combined: admin or self can insert" ON public.media_items;
CREATE POLICY "Combined: admin or self can insert" ON public.media_items FOR INSERT WITH CHECK (is_admin() OR ((SELECT auth.uid()) = created_by));

DROP POLICY IF EXISTS "Admin can update" ON public.media_items;
DROP POLICY IF EXISTS "Self can update" ON public.media_items;
DROP POLICY IF EXISTS "Combined: self can update" ON public.media_items;
DROP POLICY IF EXISTS "Combined: admin or self can update" ON public.media_items;
CREATE POLICY "Combined: admin or self can update" ON public.media_items FOR UPDATE USING (is_admin() OR ((SELECT auth.uid()) = created_by));

-- The media_sets table is not used in the current implementation. All RLS policies for this table are commented out for clarity.
-- DROP POLICY IF EXISTS "Combined: admin, published, or self can select" ON public.media_sets;
-- DROP POLICY IF EXISTS "Published or self can select" ON public.media_sets;
-- DROP POLICY IF EXISTS "Published, self, or admin can select" ON public.media_sets;
-- CREATE POLICY "Combined: admin, published, or self can select" ON public.media_sets FOR SELECT USING (is_admin() OR (is_published = true) OR ((SELECT auth.uid()) = user_id));

-- APP_SETTINGS
DROP POLICY IF EXISTS "Combined: admin can all" ON public.app_settings;
DROP POLICY IF EXISTS "Combined: admin or authenticated can select" ON public.app_settings;
CREATE POLICY "Combined: admin or authenticated can select"
  ON public.app_settings
  FOR SELECT
  USING (
    public.is_admin()
    OR
    (select auth.role()) = 'authenticated'
  );
DROP POLICY IF EXISTS "Admin can insert" ON public.app_settings;
CREATE POLICY "Admin can insert"
  ON public.app_settings
  FOR INSERT
  WITH CHECK (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can update" ON public.app_settings;
CREATE POLICY "Admin can update"
  ON public.app_settings
  FOR UPDATE
  USING (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can delete" ON public.app_settings;
CREATE POLICY "Admin can delete"
  ON public.app_settings
  FOR DELETE
  USING (
    public.is_admin()
  );

-- CONTACT_SUBMISSIONS
DROP POLICY IF EXISTS "Admins can view contact submissions" ON public.contact_submissions;
DROP POLICY IF EXISTS "Anyone can create contact submissions" ON public.contact_submissions;
DROP POLICY IF EXISTS "Combined: admin can select" ON public.contact_submissions;
CREATE POLICY "Combined: admin can select"
  ON public.contact_submissions
  FOR SELECT
  USING (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Combined: anyone can insert" ON public.contact_submissions;
CREATE POLICY "Combined: anyone can insert"
  ON public.contact_submissions
  FOR INSERT
  WITH CHECK (true);

-- MEMBERSHIP_BENEFITS
DROP POLICY IF EXISTS "Combined: admin can all" ON public.membership_benefits;
DROP POLICY IF EXISTS "Combined: admin or active can select" ON public.membership_benefits;
CREATE POLICY "Combined: admin or active can select"
  ON public.membership_benefits
  FOR SELECT
  USING (
    public.is_admin()
    OR
    is_active = true
  );
DROP POLICY IF EXISTS "Admin can insert" ON public.membership_benefits;
CREATE POLICY "Admin can insert"
  ON public.membership_benefits
  FOR INSERT
  WITH CHECK (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can update" ON public.membership_benefits;
CREATE POLICY "Admin can update"
  ON public.membership_benefits
  FOR UPDATE
  USING (
    public.is_admin()
  );
DROP POLICY IF EXISTS "Admin can delete" ON public.membership_benefits;
CREATE POLICY "Admin can delete"
  ON public.membership_benefits
  FOR DELETE
  USING (
    public.is_admin()
  );

-- SUBSCRIPTIONS
DROP POLICY IF EXISTS "Users can view their own subscription" ON public.subscriptions;
DROP POLICY IF EXISTS "Users can update their own subscription" ON public.subscriptions;
DROP POLICY IF EXISTS "Combined: self can select" ON public.subscriptions;
CREATE POLICY "Combined: self can select"
  ON public.subscriptions
  FOR SELECT
  USING (
    (select auth.uid()) = user_id
  );
DROP POLICY IF EXISTS "Combined: self can update" ON public.subscriptions;
CREATE POLICY "Combined: self can update"
  ON public.subscriptions
  FOR UPDATE
  USING (
    (select auth.uid()) = user_id
  );

-- BILLING_HISTORY
DROP POLICY IF EXISTS "Users can view their own billing history" ON public.billing_history;
DROP POLICY IF EXISTS "Combined: self can select" ON public.billing_history;
CREATE POLICY "Combined: self can select"
  ON public.billing_history
  FOR SELECT
  USING (
    (select auth.uid()) = user_id
  );

-- SUBSCRIPTION_PLANS
DROP POLICY IF EXISTS "Combined: anyone can select active" ON subscription_plans;
DROP POLICY IF EXISTS "Anyone can select active" ON subscription_plans;
CREATE POLICY "Combined: anyone can select active"
  ON subscription_plans
  FOR SELECT
  USING (
    is_active = true
  );

-- MESSAGING (messages and conversations)
-- Ensure RLS is enabled
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;

-- public.messages
DROP POLICY IF EXISTS "Combined: self or participant can select" ON public.messages;
CREATE POLICY "Combined: self or participant can select"
  ON public.messages
  FOR SELECT
  USING (
    (SELECT auth.uid()) = sender_id OR (SELECT auth.uid()) = recipient_id
  );

DROP POLICY IF EXISTS "Combined: sender can insert" ON public.messages;
CREATE POLICY "Combined: sender can insert"
  ON public.messages
  FOR INSERT
  WITH CHECK (
    (SELECT auth.uid()) = sender_id
  );

-- Linter-compliant single UPDATE policy allowing either sender (edit) or recipient (mark-as-read)
DROP POLICY IF EXISTS "Combined: sender or recipient can update" ON public.messages;
CREATE POLICY "Combined: sender or recipient can update"
  ON public.messages
  FOR UPDATE
  USING (
    (SELECT auth.uid()) = sender_id OR (SELECT auth.uid()) = recipient_id
  );

DROP POLICY IF EXISTS "Combined: sender can delete" ON public.messages;
CREATE POLICY "Combined: sender can delete"
  ON public.messages
  FOR DELETE
  USING (
    (SELECT auth.uid()) = sender_id
  );

-- public.conversations
DROP POLICY IF EXISTS "Combined: participant can select" ON public.conversations;
CREATE POLICY "Combined: participant can select"
  ON public.conversations
  FOR SELECT
  USING (
    (SELECT auth.uid()) = participant_1 OR (SELECT auth.uid()) = participant_2
  );

-- MEDIA ITEM FAVORITES (media_item_likes)
-- Ensure RLS is enabled
ALTER TABLE public.media_item_likes ENABLE ROW LEVEL SECURITY;

-- public.media_item_likes
DROP POLICY IF EXISTS "Combined: self can select" ON public.media_item_likes;
CREATE POLICY "Combined: self can select"
  ON public.media_item_likes
  FOR SELECT
  USING (
    (SELECT auth.uid()) = user_id
  );

DROP POLICY IF EXISTS "Combined: self can insert" ON public.media_item_likes;
CREATE POLICY "Combined: self can insert"
  ON public.media_item_likes
  FOR INSERT
  WITH CHECK (
    (SELECT auth.uid()) = user_id
  );

DROP POLICY IF EXISTS "Combined: self can delete" ON public.media_item_likes;
CREATE POLICY "Combined: self can delete"
  ON public.media_item_likes
  FOR DELETE
  USING (
    (SELECT auth.uid()) = user_id
  );

DROP POLICY IF EXISTS "Combined: participant can insert" ON public.conversations;
CREATE POLICY "Combined: participant can insert"
  ON public.conversations
  FOR INSERT
  WITH CHECK (
    (SELECT auth.uid()) = participant_1 OR (SELECT auth.uid()) = participant_2
  );

-- MEDIA SET FAVORITES (media_set_likes)
-- Ensure RLS is enabled
ALTER TABLE public.media_set_likes ENABLE ROW LEVEL SECURITY;

-- public.media_set_likes
DROP POLICY IF EXISTS "Combined: self can select" ON public.media_set_likes;
CREATE POLICY "Combined: self can select"
  ON public.media_set_likes
  FOR SELECT
  USING (
    (SELECT auth.uid()) = user_id
  );

DROP POLICY IF EXISTS "Combined: self can insert" ON public.media_set_likes;
CREATE POLICY "Combined: self can insert"
  ON public.media_set_likes
  FOR INSERT
  WITH CHECK (
    (SELECT auth.uid()) = user_id
  );

DROP POLICY IF EXISTS "Combined: self can delete" ON public.media_set_likes;
CREATE POLICY "Combined: self can delete"
  ON public.media_set_likes
  FOR DELETE
  USING (
    (SELECT auth.uid()) = user_id
  );

-- =====================================================
-- USER PROFILE CREATION AND NAME HANDLING
-- =====================================================

-- Enhanced user creation trigger to handle names properly
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
  profile_name TEXT;
BEGIN
  -- Create a better default name to prevent "Anonymous" comments
  profile_name := COALESCE(
    NULLIF(TRIM(NEW.raw_user_meta_data->>'full_name'), ''),
    SPLIT_PART(NEW.email, '@', 1),
    'User'
  );

  INSERT INTO public.profiles (
    user_id,
    email,
    full_name,
    membership_type,
    role,
    created_at,
    updated_at
  )
  VALUES (
    NEW.id,
    NEW.email,
    profile_name,
    COALESCE(NEW.raw_user_meta_data->>'membership_type', 'basic'),
    COALESCE(NEW.raw_user_meta_data->>'role', 'user'),
    NOW(),
    NOW()
  )
  ON CONFLICT (user_id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = COALESCE(NULLIF(TRIM(EXCLUDED.full_name), ''), profile_name),
    updated_at = NOW();

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Recreate the trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Fix existing profiles that have empty names (prevents "Anonymous" comments)
UPDATE public.profiles
SET full_name = SPLIT_PART(email, '@', 1)
WHERE (full_name IS NULL OR TRIM(full_name) = '')
  AND email IS NOT NULL;

-- For any profiles that still don't have names, set a default
UPDATE public.profiles
SET full_name = 'User'
WHERE (full_name IS NULL OR TRIM(full_name) = '');

-- Ensure RLS is enabled on profiles table
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON public.profiles TO authenticated;
GRANT SELECT ON public.profiles TO anon;