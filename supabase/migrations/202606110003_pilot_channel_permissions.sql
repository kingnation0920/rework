drop policy if exists "pilot users can create channels" on public.channels;
create policy "pilot users can create channels"
on public.channels for insert
to authenticated
with check (auth.uid() is not null);

drop policy if exists "pilot users can update channels" on public.channels;
create policy "pilot users can update channels"
on public.channels for update
to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);

drop policy if exists "pilot users can manage memberships" on public.channel_members;
create policy "pilot users can manage memberships"
on public.channel_members for all
to authenticated
using (auth.uid() is not null)
with check (auth.uid() is not null);
