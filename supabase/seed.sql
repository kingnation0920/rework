insert into public.invites (email, role)
values
  ('lab.rework26@gmail.com', 'admin'),
  ('newdlckdgus@gmail.com', 'member'),
  ('assaaza@gmail.com', 'member'),
  ('kingnation77@gmail.com', 'member')
on conflict (email) do update set role = excluded.role;
