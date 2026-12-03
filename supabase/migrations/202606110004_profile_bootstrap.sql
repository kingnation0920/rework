create or replace function public.ensure_current_profile()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  user_email text;
  invited_role text;
begin
  select email into user_email
  from auth.users
  where id = auth.uid();

  if user_email is null then
    raise exception 'Not authenticated';
  end if;

  select role into invited_role
  from public.invites
  where lower(email) = lower(user_email);

  insert into public.profiles (id, email, display_name, role)
  values (
    auth.uid(),
    user_email,
    split_part(user_email, '@', 1),
    coalesce(invited_role, 'member')
  )
  on conflict (id) do update
  set email = excluded.email,
      display_name = coalesce(public.profiles.display_name, excluded.display_name),
      role = coalesce(public.profiles.role, excluded.role),
      updated_at = now();

  insert into public.channel_members (channel_id, user_id, role)
  select id, auth.uid(), case when coalesce(invited_role, 'member') = 'admin' then 'owner' else 'member' end
  from public.channels
  where archived_at is null
  on conflict (channel_id, user_id) do nothing;
end;
$$;

grant execute on function public.ensure_current_profile() to authenticated;

drop policy if exists "users can insert own profile" on public.profiles;
create policy "users can insert own profile"
on public.profiles for insert
to authenticated
with check (id = auth.uid());
