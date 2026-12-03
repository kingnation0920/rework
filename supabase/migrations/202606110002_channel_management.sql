alter table public.channels
add column if not exists updated_at timestamptz null,
add column if not exists archived_at timestamptz null,
add column if not exists archived_by uuid null references public.profiles(id) on delete set null;

drop policy if exists "members can read own channels" on public.channels;
create policy "members can read own active channels"
on public.channels for select
to authenticated
using (
  archived_at is null
  and (visibility = 'public' or public.current_user_is_channel_member(id))
);

drop policy if exists "admins can update channels" on public.channels;
create policy "admins can update channels"
on public.channels for update
to authenticated
using (public.current_user_is_admin())
with check (public.current_user_is_admin());
