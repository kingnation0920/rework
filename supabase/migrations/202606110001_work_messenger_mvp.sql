create extension if not exists "pgcrypto";

create table if not exists public.invites (
  email text primary key,
  role text not null default 'member' check (role in ('admin', 'member')),
  invited_by uuid null references auth.users(id) on delete set null,
  accepted_at timestamptz null,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  display_name text not null,
  role text not null default 'member' check (role in ('admin', 'member')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.channels (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  visibility text not null default 'private' check (visibility in ('private', 'public')),
  ai_enabled boolean not null default false,
  created_by uuid null references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.channel_members (
  channel_id uuid not null references public.channels(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'member')),
  created_at timestamptz not null default now(),
  primary key (channel_id, user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channels(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz null,
  deleted_at timestamptz null,
  deleted_by uuid null references public.profiles(id) on delete set null
);

create table if not exists public.message_versions (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages(id) on delete cascade,
  old_body text not null,
  new_body text not null,
  edited_by uuid not null references public.profiles(id) on delete cascade,
  edited_at timestamptz not null default now()
);

create table if not exists public.attachments (
  id uuid primary key default gen_random_uuid(),
  message_id uuid not null references public.messages(id) on delete cascade,
  channel_id uuid not null references public.channels(id) on delete cascade,
  uploaded_by uuid not null references public.profiles(id) on delete cascade,
  file_name text not null,
  storage_provider text not null default 'supabase' check (storage_provider in ('supabase', 'google_drive')),
  storage_path text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes >= 0),
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid null references public.profiles(id) on delete set null,
  action text not null,
  target_type text not null,
  target_id text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.room_summaries (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channels(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  summary text not null,
  risk_note text not null default '',
  next_action text not null default '',
  created_by uuid null references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.agent_permissions (
  channel_id uuid primary key references public.channels(id) on delete cascade,
  enabled boolean not null default false,
  scope text not null default 'summaries_only' check (scope in ('summaries_only', 'read_recent', 'read_all')),
  updated_by uuid null references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.agent_runs (
  id uuid primary key default gen_random_uuid(),
  channel_id uuid not null references public.channels(id) on delete cascade,
  requested_by uuid not null references public.profiles(id) on delete cascade,
  provider text not null,
  model text not null,
  prompt_version text not null,
  status text not null default 'queued' check (status in ('queued', 'running', 'succeeded', 'failed')),
  result jsonb null,
  created_at timestamptz not null default now(),
  completed_at timestamptz null
);

create index if not exists idx_channel_members_user on public.channel_members(user_id);
create index if not exists idx_messages_channel_created on public.messages(channel_id, created_at);
create index if not exists idx_attachments_channel on public.attachments(channel_id);
create index if not exists idx_audit_logs_actor_created on public.audit_logs(actor_id, created_at desc);

alter table public.invites enable row level security;
alter table public.profiles enable row level security;
alter table public.channels enable row level security;
alter table public.channel_members enable row level security;
alter table public.messages enable row level security;
alter table public.message_versions enable row level security;
alter table public.attachments enable row level security;
alter table public.audit_logs enable row level security;
alter table public.room_summaries enable row level security;
alter table public.agent_permissions enable row level security;
alter table public.agent_runs enable row level security;

create or replace function public.current_user_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.current_user_is_channel_member(target_channel_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.channel_members
    where channel_id = target_channel_id
      and user_id = auth.uid()
  );
$$;

create policy "invites are admin readable"
on public.invites for select
to authenticated
using (public.current_user_is_admin());

create policy "profiles are visible to authenticated users"
on public.profiles for select
to authenticated
using (true);

create policy "users can update own profile"
on public.profiles for update
to authenticated
using (id = auth.uid())
with check (id = auth.uid());

create policy "members can read own channels"
on public.channels for select
to authenticated
using (visibility = 'public' or public.current_user_is_channel_member(id));

create policy "admins can create channels"
on public.channels for insert
to authenticated
with check (public.current_user_is_admin());

create policy "members can read memberships in own channels"
on public.channel_members for select
to authenticated
using (public.current_user_is_channel_member(channel_id));

create policy "admins can manage memberships"
on public.channel_members for all
to authenticated
using (public.current_user_is_admin())
with check (public.current_user_is_admin());

create policy "members can read channel messages"
on public.messages for select
to authenticated
using (public.current_user_is_channel_member(channel_id));

create policy "members can create channel messages"
on public.messages for insert
to authenticated
with check (author_id = auth.uid() and public.current_user_is_channel_member(channel_id));

create policy "authors can soft update messages"
on public.messages for update
to authenticated
using (author_id = auth.uid() and public.current_user_is_channel_member(channel_id))
with check (author_id = auth.uid() and public.current_user_is_channel_member(channel_id));

create policy "admins can read message versions"
on public.message_versions for select
to authenticated
using (public.current_user_is_admin());

create policy "members can read channel attachments"
on public.attachments for select
to authenticated
using (public.current_user_is_channel_member(channel_id));

create policy "members can add channel attachments"
on public.attachments for insert
to authenticated
with check (uploaded_by = auth.uid() and public.current_user_is_channel_member(channel_id));

create policy "admins can read audit logs"
on public.audit_logs for select
to authenticated
using (public.current_user_is_admin());

create policy "members can add own audit events"
on public.audit_logs for insert
to authenticated
with check (actor_id = auth.uid());

create policy "members can read room summaries"
on public.room_summaries for select
to authenticated
using (public.current_user_is_channel_member(channel_id));

create policy "members can read agent permissions"
on public.agent_permissions for select
to authenticated
using (public.current_user_is_channel_member(channel_id));

create policy "admins can manage agent permissions"
on public.agent_permissions for all
to authenticated
using (public.current_user_is_admin())
with check (public.current_user_is_admin());

create policy "admins can manage agent runs"
on public.agent_runs for all
to authenticated
using (public.current_user_is_admin())
with check (public.current_user_is_admin());

insert into public.invites (email, role)
values
  ('lab.rework26@gmail.com', 'admin'),
  ('newdlckdgus@gmail.com', 'member'),
  ('assaaza@gmail.com', 'member'),
  ('kingnation77@gmail.com', 'member')
on conflict (email) do update set role = excluded.role;

insert into storage.buckets (id, name, public, file_size_limit)
values ('work-attachments', 'work-attachments', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = 52428800;

create policy "members can upload private channel files"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'work-attachments'
  and exists (
    select 1
    from public.channel_members cm
    where cm.user_id = auth.uid()
      and name like cm.channel_id::text || '/%'
  )
);

create policy "members can read private channel files"
on storage.objects for select
to authenticated
using (
  bucket_id = 'work-attachments'
  and exists (
    select 1
    from public.channel_members cm
    where cm.user_id = auth.uid()
      and name like cm.channel_id::text || '/%'
  )
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  invited_role text;
begin
  select role into invited_role
  from public.invites
  where lower(email) = lower(new.email);

  if invited_role is null then
    return new;
  end if;

  insert into public.profiles (id, email, display_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)),
    invited_role
  )
  on conflict (id) do update
  set email = excluded.email,
      role = excluded.role,
      updated_at = now();

  update public.invites
  set accepted_at = coalesce(accepted_at, now())
  where lower(email) = lower(new.email);

  insert into public.channel_members (channel_id, user_id, role)
  select id, new.id, case when invited_role = 'admin' then 'owner' else 'member' end
  from public.channels
  on conflict (channel_id, user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

insert into public.channels (slug, name, description, visibility, ai_enabled)
values
  ('ops', '운영', '일정, 파일, 내부 공지와 운영 이슈를 모읍니다.', 'private', true),
  ('test', '테스트', '5명 파일럿 사용자가 메시지와 파일 업로드를 검증합니다.', 'private', false)
on conflict (slug) do update
set name = excluded.name,
    description = excluded.description,
    ai_enabled = excluded.ai_enabled;

insert into public.agent_permissions (channel_id, enabled, scope)
select id, ai_enabled, 'summaries_only'
from public.channels
on conflict (channel_id) do update
set enabled = excluded.enabled,
    scope = excluded.scope,
    updated_at = now();
