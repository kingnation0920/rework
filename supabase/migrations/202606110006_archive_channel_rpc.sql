create or replace function public.archive_channel(target_channel_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'Not authenticated';
  end if;

  update public.channels
  set
    archived_at = now(),
    archived_by = auth.uid(),
    updated_at = now()
  where id = target_channel_id
    and archived_at is null;
end;
$$;

grant execute on function public.archive_channel(uuid) to authenticated;
