-- 1) Table
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  -- type of notification, e.g. 'comment_flagged', 'system', etc.
  type text not null,

  -- what this notification refers to (e.g. 'comment')
  ref_type text not null,
  -- the id of the thing it refers to (e.g. comments.id)
  ref_id uuid,

  -- payload with extra context: page_slug, snippet, flagger_id, etc.
  payload jsonb default '{}'::jsonb,

  -- optional: who this notification is targeted to
  -- for global admin notifications, you can leave this null and rely on role checks
  target_user uuid null references auth.users(id) on delete set null,

  -- unread/read status
  read boolean not null default false,

  created_at timestamptz not null default now()
);

-- 2) Helpful indexes
create index if not exists idx_notifications_type on public.notifications(type);
create index if not exists idx_notifications_read on public.notifications(read);
create index if not exists idx_notifications_target_user on public.notifications(target_user);
create index if not exists idx_notifications_created_at on public.notifications(created_at desc);

-- 3) Enable RLS
alter table public.notifications enable row level security;

-- 4) RLS Policies
-- Assumptions:
-- - Admins are determined via profiles.membership_type = 'admin'
-- - Regular users should not read others' notifications unless explicitly targeted to them
-- - Anyone authenticated can insert a system notification (created by the server API), but
--   in practice your API route runs with the end-user's JWT. You can narrow this if you run with a service key.

-- Helper: a function to check admin status from the current JWT
-- If you already have a function like this, you can reuse it.
-- Define a safe is_admin() that delegates to is_admin_user() and runs as SECURITY DEFINER
-- Avoid joining auth.users inside policy-time function to prevent permission errors
create or replace function public.is_admin() returns boolean
language sql stable security definer
as $fn$
  select public.is_admin_user();
$fn$;
grant execute on function public.is_admin() to authenticated;

-- Read policy:
-- Admins can read all notifications.
-- Non-admins can read only notifications explicitly targeted to them.
drop policy if exists notifications_read_policy on public.notifications;
create policy notifications_read_policy
on public.notifications
for select
using (
  public.is_admin() OR (target_user is not null and target_user = auth.uid())
);

-- Insert policy:
-- Allow authenticated users to insert. Typically your API inserts these.
-- If you want to restrict, you can require public.is_admin() or check payload content.
drop policy if exists notifications_insert_policy on public.notifications;
create policy notifications_insert_policy
on public.notifications
for insert
to authenticated
with check (true);

-- Update policy:
-- Allow updates to mark read=true.
-- Admins can update anything; non-admins can only update their own targeted notifications.
drop policy if exists notifications_update_policy on public.notifications;
create policy notifications_update_policy
on public.notifications
for update
to authenticated
using (
  public.is_admin() OR (target_user is not null and target_user = auth.uid())
)
with check (
  public.is_admin() OR (target_user is not null and target_user = auth.uid())
);

-- Optional: Delete policy for admins only
drop policy if exists notifications_delete_policy on public.notifications;
create policy notifications_delete_policy
on public.notifications
for delete
to authenticated
using (public.is_admin());

-- 5) (Optional) Suggested types you might standardize on:
-- type: 'comment_flagged'
-- ref_type: 'comment'