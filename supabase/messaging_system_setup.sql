-- =====================================================
-- User Messaging System Setup
-- Run this in your Supabase SQL Editor
-- =====================================================

-- 1. Create messages table
CREATE TABLE IF NOT EXISTS public.messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sender_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    recipient_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    subject TEXT,
    content TEXT NOT NULL,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Prevent users from messaging themselves
    CONSTRAINT no_self_messaging CHECK (sender_id != recipient_id)
);

-- 2. Create conversations table for grouping messages
CREATE TABLE IF NOT EXISTS public.conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_1 UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    participant_2 UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    last_message_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    
    -- Ensure unique conversation between two users
    UNIQUE(participant_1, participant_2),
    -- Prevent users from having conversations with themselves
    CONSTRAINT no_self_conversation CHECK (participant_1 != participant_2)
);

-- 3. Add conversation_id to messages table
ALTER TABLE public.messages 
ADD COLUMN IF NOT EXISTS conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE;

-- 4. Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_messages_sender ON public.messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_recipient ON public.messages(recipient_id);
CREATE INDEX IF NOT EXISTS idx_messages_conversation ON public.messages(conversation_id);
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON public.messages(created_at);
CREATE INDEX IF NOT EXISTS idx_conversations_participants ON public.conversations(participant_1, participant_2);

-- 5. Enable RLS
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;

-- RLS policies are managed centrally in supabase/combined_rls_policies.sql
-- to ensure a single source of truth and linter-compliant policy layout.
-- This script only enables RLS; run combined_rls_policies.sql to create/update policies.

-- 8. Create function to get or create conversation
CREATE OR REPLACE FUNCTION public.get_or_create_conversation(
  user1_id UUID,
  user2_id UUID
)
RETURNS UUID AS $$
DECLARE
  conversation_uuid UUID;
  ordered_user1 UUID;
  ordered_user2 UUID;
BEGIN
  -- Order user IDs to ensure consistent conversation lookup
  IF user1_id < user2_id THEN
    ordered_user1 := user1_id;
    ordered_user2 := user2_id;
  ELSE
    ordered_user1 := user2_id;
    ordered_user2 := user1_id;
  END IF;
  
  -- Try to find existing conversation
  SELECT id INTO conversation_uuid
  FROM public.conversations
  WHERE (participant_1 = ordered_user1 AND participant_2 = ordered_user2)
     OR (participant_1 = ordered_user2 AND participant_2 = ordered_user1);
  
  -- If no conversation exists, create one
  IF conversation_uuid IS NULL THEN
    INSERT INTO public.conversations (participant_1, participant_2)
    VALUES (ordered_user1, ordered_user2)
    RETURNING id INTO conversation_uuid;
  END IF;
  
  RETURN conversation_uuid;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 9. Create function to update conversation timestamp
CREATE OR REPLACE FUNCTION public.update_conversation_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.conversations
  SET last_message_at = NEW.created_at
  WHERE id = NEW.conversation_id;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 10. Create trigger to update conversation timestamp
DROP TRIGGER IF EXISTS update_conversation_on_message ON public.messages;
CREATE TRIGGER update_conversation_on_message
  AFTER INSERT ON public.messages
  FOR EACH ROW
  EXECUTE FUNCTION public.update_conversation_timestamp();

-- 11. Grant permissions
GRANT ALL ON public.messages TO authenticated;
GRANT ALL ON public.conversations TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_or_create_conversation(UUID, UUID) TO authenticated;

-- =====================================================
-- Messaging System Setup Complete!
-- 
-- This creates:
-- 1. ✅ Messages table for storing individual messages
-- 2. ✅ Conversations table for grouping messages between users
-- 3. ✅ RLS policies for secure access
-- 4. ✅ Helper functions for conversation management
-- 5. ✅ Triggers for automatic timestamp updates
-- 6. ✅ Indexes for optimal performance
-- 
-- Users can now:
-- - Send messages to other users
-- - View their conversations
-- - Mark messages as read
-- - Have secure, private messaging
-- =====================================================
 
-- =====================================================
-- Additional Setup: Media Item Favorites (Likes)
-- Sourced from: supabase/media_item_favorites_setup.sql
-- Idempotent: safe to re-run
-- =====================================================

-- Create like_count on media_items if missing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'media_items'
      AND column_name = 'like_count'
  ) THEN
    ALTER TABLE public.media_items
      ADD COLUMN like_count integer NOT NULL DEFAULT 0;
  END IF;
END $$;

-- Create media_item_likes table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.media_item_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  media_item_id UUID NOT NULL REFERENCES public.media_items(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, media_item_id)
);

-- Helpful indexes
CREATE INDEX IF NOT EXISTS media_item_likes_user_idx ON public.media_item_likes(user_id);
CREATE INDEX IF NOT EXISTS media_item_likes_item_idx ON public.media_item_likes(media_item_id);

-- Ensure RLS is enabled (policies added in combined_rls_policies.sql)
ALTER TABLE public.media_item_likes ENABLE ROW LEVEL SECURITY;

-- Trigger functions to maintain like_count
-- Increment on like insert
CREATE OR REPLACE FUNCTION public.tf_media_item_like_inc()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.media_items
  SET like_count = COALESCE(like_count, 0) + 1
  WHERE id = NEW.media_item_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Decrement on like delete (clamped at 0)
CREATE OR REPLACE FUNCTION public.tf_media_item_like_dec()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.media_items
  SET like_count = GREATEST(COALESCE(like_count, 0) - 1, 0)
  WHERE id = OLD.media_item_id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Attach triggers (drop if exist first for idempotency)
DROP TRIGGER IF EXISTS trg_media_item_like_inc ON public.media_item_likes;
CREATE TRIGGER trg_media_item_like_inc
AFTER INSERT ON public.media_item_likes
FOR EACH ROW EXECUTE FUNCTION public.tf_media_item_like_inc();

DROP TRIGGER IF EXISTS trg_media_item_like_dec ON public.media_item_likes;
CREATE TRIGGER trg_media_item_like_dec
AFTER DELETE ON public.media_item_likes
FOR EACH ROW EXECUTE FUNCTION public.tf_media_item_like_dec();


-- =====================================================
-- Additional Setup: Media Set Favorites (Likes on gallery_data)
-- Sourced from: supabase/media_set_favorites_setup.sql
-- Idempotent: safe to re-run
-- =====================================================

-- like_count on gallery_data
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'gallery_data' AND column_name = 'like_count'
  ) THEN
    ALTER TABLE public.gallery_data
      ADD COLUMN like_count integer NOT NULL DEFAULT 0;
  END IF;
END $$;

-- media_set_likes table
CREATE TABLE IF NOT EXISTS public.media_set_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  gallery_data_id uuid NOT NULL REFERENCES public.gallery_data(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_media_set_like UNIQUE (user_id, gallery_data_id)
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_media_set_likes_user ON public.media_set_likes(user_id);
CREATE INDEX IF NOT EXISTS idx_media_set_likes_gallery ON public.media_set_likes(gallery_data_id);

-- Enable RLS (policies defined in combined_rls_policies.sql)
ALTER TABLE public.media_set_likes ENABLE ROW LEVEL SECURITY;

-- Trigger functions to maintain like_count on gallery_data
CREATE OR REPLACE FUNCTION public.increment_gallery_data_like_count() RETURNS trigger AS $$
BEGIN
  UPDATE public.gallery_data
  SET like_count = COALESCE(like_count, 0) + 1
  WHERE id = NEW.gallery_data_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.decrement_gallery_data_like_count() RETURNS trigger AS $$
BEGIN
  UPDATE public.gallery_data
  SET like_count = GREATEST(COALESCE(like_count, 0) - 1, 0)
  WHERE id = OLD.gallery_data_id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop and recreate triggers to ensure they exist once
DROP TRIGGER IF EXISTS trg_media_set_like_insert ON public.media_set_likes;
CREATE TRIGGER trg_media_set_like_insert
AFTER INSERT ON public.media_set_likes
FOR EACH ROW EXECUTE FUNCTION public.increment_gallery_data_like_count();

DROP TRIGGER IF EXISTS trg_media_set_like_delete ON public.media_set_likes;
CREATE TRIGGER trg_media_set_like_delete
AFTER DELETE ON public.media_set_likes
FOR EACH ROW EXECUTE FUNCTION public.decrement_gallery_data_like_count();


-- =====================================================
-- Additional Setup: Social Visibility (user_follows and preferences)
-- Sourced from: supabase/social_visibility_setup.sql
-- Idempotent: safe to re-run
-- =====================================================

-- Create user_follows table (if not exists)
CREATE TABLE IF NOT EXISTS public.user_follows (
  follower_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  followee_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (follower_id, followee_id)
);

ALTER TABLE public.user_follows ENABLE ROW LEVEL SECURITY;
-- Policies are centralized in supabase/combined_rls_policies.sql

-- Add liked_sets_visibility to user_preferences
DO $$ BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'user_preferences' AND column_name = 'liked_sets_visibility'
  ) THEN
    ALTER TABLE public.user_preferences
      ADD COLUMN liked_sets_visibility TEXT NOT NULL DEFAULT 'private' CHECK (liked_sets_visibility IN ('private','followers','public'));
  END IF;
END $$;

-- =====================================================
-- End of additional merged setups
-- =====================================================
