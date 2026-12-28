-- Artlyo artist accounts: profiles, artworks, inquiry inbox, approval and photo storage.
-- Run once in the Supabase SQL Editor, after schema.sql. Safe to run again.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  name text not null check (char_length(name) between 1 and 80),
  location text not null default '' check (char_length(location) <= 80),
  country text not null default '' check (char_length(country) <= 80),
  bio text not null default '' check (char_length(bio) <= 2000),
  website text not null default ''
    check (website = '' or (website ~* '^https?://' and char_length(website) <= 200)),
  instagram text not null default ''
    check (instagram = '' or instagram ~ '^[A-Za-z0-9._]{1,30}$'),
  avatar_path text,
  banner_path text,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  constraint profiles_own_images check (
    (avatar_path is null or avatar_path like id::text || '/%')
    and (banner_path is null or banner_path like id::text || '/%')
  )
);

create table if not exists public.artworks (
  id uuid primary key default gen_random_uuid(),
  artist_id uuid not null default auth.uid()
    references public.profiles (id) on delete cascade,
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 100),
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 3000),
  price integer not null check (price between 1 and 10000000),
  category text not null
    check (category in ('painting', 'sculpture', 'digital', 'photography', 'mixed-media')),
  medium text not null check (char_length(medium) between 1 and 120),
  dimensions text not null default '' check (char_length(dimensions) <= 80),
  year integer not null check (year between 1000 and 2200),
  image_path text not null,
  status text not null default 'available'
    check (status in ('available', 'reserved', 'sold')),
  published boolean not null default true,
  created_at timestamptz not null default now(),
  constraint artworks_own_image check (image_path like artist_id::text || '/%')
);

create index if not exists artworks_artist_id_idx on public.artworks (artist_id);

-- People who may approve artists. Rows are added by hand in the SQL Editor.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

-- Links a buyer's message to the artist who should see it.
alter table public.inquiries
  add column if not exists artist_id uuid references public.profiles (id) on delete set null;

create index if not exists inquiries_artist_id_idx on public.inquiries (artist_id);

-- ---------------------------------------------------------------------------
-- Functions
-- ---------------------------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

create or replace function public.list_artists_for_review()
returns table (
  id uuid,
  slug text,
  name text,
  email text,
  location text,
  country text,
  bio text,
  website text,
  instagram text,
  status text,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  return query
    select p.id, p.slug, p.name, u.email::text, p.location, p.country, p.bio,
           p.website, p.instagram, p.status, p.created_at
    from public.profiles p
    join auth.users u on u.id = p.id
    order by (p.status = 'pending') desc, p.created_at desc;
end;
$$;

create or replace function public.set_artist_status(target_id uuid, new_status text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Not allowed' using errcode = '42501';
  end if;

  update public.profiles set status = new_status where id = target_id;
end;
$$;

revoke execute on function public.is_admin() from public;
revoke execute on function public.list_artists_for_review() from public, anon;
revoke execute on function public.set_artist_status(uuid, text) from public, anon;

-- is_admin() is used inside the read rules below, which also run for visitors.
grant execute on function public.is_admin() to anon, authenticated, service_role;
grant execute on function public.list_artists_for_review() to authenticated;
grant execute on function public.set_artist_status(uuid, text) to authenticated;

-- ---------------------------------------------------------------------------
-- Column permissions: artists can never change their own approval status
-- ---------------------------------------------------------------------------

revoke all on public.profiles, public.artworks, public.admins from anon, authenticated;

grant select on public.profiles to anon, authenticated;
grant insert (id, slug, name) on public.profiles to authenticated;
grant update (name, location, country, bio, website, instagram, avatar_path, banner_path)
  on public.profiles to authenticated;

grant select on public.artworks to anon, authenticated;
grant insert (slug, title, description, price, category, medium, dimensions, year,
              image_path, status, published)
  on public.artworks to authenticated;
grant update (title, description, price, category, medium, dimensions, year,
              image_path, status, published)
  on public.artworks to authenticated;
grant delete on public.artworks to authenticated;

grant select on public.admins to authenticated;
grant select on public.inquiries to authenticated;

grant all on public.profiles, public.artworks, public.admins to service_role;

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.artworks enable row level security;
alter table public.admins enable row level security;

drop policy if exists "Read approved or own profile" on public.profiles;
create policy "Read approved or own profile" on public.profiles
  for select to anon, authenticated
  using (status = 'approved' or id = (select auth.uid()) or (select public.is_admin()));

drop policy if exists "Create own profile" on public.profiles;
create policy "Create own profile" on public.profiles
  for insert to authenticated
  with check (id = (select auth.uid()));

drop policy if exists "Edit own profile" on public.profiles;
create policy "Edit own profile" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists "Read public or own artworks" on public.artworks;
create policy "Read public or own artworks" on public.artworks
  for select to anon, authenticated
  using (
    artist_id = (select auth.uid())
    or (select public.is_admin())
    or (
      published
      and exists (
        select 1 from public.profiles p
        where p.id = artist_id and p.status = 'approved'
      )
    )
  );

drop policy if exists "Add own artworks" on public.artworks;
create policy "Add own artworks" on public.artworks
  for insert to authenticated
  with check (artist_id = (select auth.uid()));

drop policy if exists "Edit own artworks" on public.artworks;
create policy "Edit own artworks" on public.artworks
  for update to authenticated
  using (artist_id = (select auth.uid()))
  with check (artist_id = (select auth.uid()));

drop policy if exists "Delete own artworks" on public.artworks;
create policy "Delete own artworks" on public.artworks
  for delete to authenticated
  using (artist_id = (select auth.uid()));

drop policy if exists "See own admin row" on public.admins;
create policy "See own admin row" on public.admins
  for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists "Artist reads own inquiries" on public.inquiries;
create policy "Artist reads own inquiries" on public.inquiries
  for select to authenticated
  using (artist_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Photo storage: public to view, each artist writes only to their own folder
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('artist-media', 'artist-media', true, 10485760, array['image/jpeg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Artist reads own media" on storage.objects;
create policy "Artist reads own media" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'artist-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Artist uploads own media" on storage.objects;
create policy "Artist uploads own media" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'artist-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

drop policy if exists "Artist deletes own media" on storage.objects;
create policy "Artist deletes own media" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'artist-media'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
