drop policy if exists "pilot users can read active channels" on public.channels;
create policy "pilot users can read active channels"
on public.channels for select
to authenticated
using (archived_at is null and auth.uid() is not null);

drop policy if exists "pilot users can read channel messages" on public.messages;
create policy "pilot users can read channel messages"
on public.messages for select
to authenticated
using (auth.uid() is not null);

drop policy if exists "pilot users can create channel messages" on public.messages;
create policy "pilot users can create channel messages"
on public.messages for insert
to authenticated
with check (author_id = auth.uid());

drop policy if exists "pilot users can update own channel messages" on public.messages;
create policy "pilot users can update own channel messages"
on public.messages for update
to authenticated
using (author_id = auth.uid())
with check (author_id = auth.uid());
