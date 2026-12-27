create table public.items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  list text not null check (list in ('scan', 'fav', 'shelf')),
  code text not null check (code ~ '^[0-9]{1,14}$'),
  name text not null default '' check (char_length(name) <= 200),
  brand text not null default '' check (char_length(brand) <= 100),
  img text not null default '' check (char_length(img) <= 300),
  kind text not null default 'food' check (kind in ('food', 'beauty')),
  score smallint check (score between 0 and 100),
  cat text check (char_length(cat) <= 40),
  gone boolean not null default false,
  at timestamptz not null default now(),
  primary key (user_id, list, code)
);
comment on table public.items is 'Each person''s scanned and saved products. gone marks a removed one, so other phones remove it too.';
alter table public.items enable row level security;
create policy "own items read" on public.items for select to authenticated using ((select auth.uid()) = user_id);
create policy "own items add" on public.items for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own items change" on public.items for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own items delete" on public.items for delete to authenticated using ((select auth.uid()) = user_id);
revoke all on public.items from anon;
grant select, insert, update, delete on public.items to authenticated;

-- Lets a signed-in person delete only their own account; items go with it.
create function public.delete_my_account() returns void language sql security definer set search_path = '' as $$
  delete from auth.users where id = (select auth.uid());
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
