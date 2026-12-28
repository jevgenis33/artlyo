-- Artlyo payments: seller details, shipping prices, Stripe accounts and orders.
-- Run once in the Supabase SQL Editor, after artist-accounts.sql. Safe to run again.

-- ---------------------------------------------------------------------------
-- Seller details (public: buyers must see who sells the artwork)
-- ---------------------------------------------------------------------------

alter table public.profiles
  add column if not exists seller_type text check (seller_type in ('private', 'business')),
  add column if not exists business_name text not null default ''
    check (char_length(business_name) <= 120),
  add column if not exists business_reg_no text not null default ''
    check (char_length(business_reg_no) <= 40),
  add column if not exists business_address text not null default ''
    check (char_length(business_address) <= 200),
  add column if not exists business_email text not null default ''
    check (char_length(business_email) <= 120);

alter table public.profiles drop constraint if exists profiles_business_details;
alter table public.profiles add constraint profiles_business_details check (
  seller_type is distinct from 'business'
  or (business_name <> '' and business_address <> '' and business_email <> '')
);

grant update (seller_type, business_name, business_reg_no, business_address, business_email)
  on public.profiles to authenticated;

-- Whole euros. Empty: the artwork can't be bought online, only inquired about.
alter table public.artworks
  add column if not exists shipping_price integer
    check (shipping_price between 0 and 10000);

grant insert (shipping_price), update (shipping_price) on public.artworks to authenticated;

-- ---------------------------------------------------------------------------
-- Server-only tables: no visitor or artist can read them directly
-- ---------------------------------------------------------------------------

-- Test and live Stripe accounts are separate, so an artist can have one of each.
create table if not exists public.seller_accounts (
  artist_id uuid not null references public.profiles (id) on delete cascade,
  livemode boolean not null,
  stripe_account_id text not null unique,
  ready boolean not null default false,
  locale text not null default 'en',
  created_at timestamptz not null default now(),
  primary key (artist_id, livemode)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 1001) unique,
  -- Secret part of the buyer's order link.
  token text not null unique
    default replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''),
  livemode boolean not null,
  locale text not null default 'en',
  status text not null default 'pending' check (status in (
    'pending', 'expired', 'paid', 'shipped', 'releasing', 'completed', 'refunding', 'refunded'
  )),

  -- Copies, so an order stays complete when the artwork or profile changes later.
  artwork_id uuid references public.artworks (id) on delete set null,
  artwork_title text not null,
  artist_id uuid references public.profiles (id) on delete set null,
  artist_name text not null,
  seller_type text not null check (seller_type in ('private', 'business')),
  seller_details text not null default '',
  stripe_account_id text not null,

  -- Cents.
  item_amount integer not null check (item_amount > 0),
  shipping_amount integer not null check (shipping_amount >= 0),
  commission_amount integer not null check (commission_amount between 0 and item_amount),
  artist_amount integer not null
    generated always as (item_amount - commission_amount + shipping_amount) stored,
  total_amount integer not null generated always as (item_amount + shipping_amount) stored,

  stripe_session_id text unique,
  payment_intent_id text unique,
  charge_id text,
  transfer_id text,
  attempts integer not null default 0,

  buyer_name text not null default '',
  buyer_email text not null default '',
  buyer_phone text not null default '',
  shipping_address jsonb,

  carrier text not null default '' check (char_length(carrier) <= 60),
  tracking text not null default '' check (char_length(tracking) <= 300),

  -- An open issue pauses the payment to the artist.
  issue text check (issue in ('problem', 'withdrawal', 'dispute', 'payout_failed')),
  issue_message text not null default '' check (char_length(issue_message) <= 2000),
  issue_at timestamptz,

  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '35 minutes',
  paid_at timestamptz,
  shipped_at timestamptz,
  delivered_at timestamptz,
  release_at timestamptz,
  completed_at timestamptz,
  refunded_at timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists orders_artist_id_idx on public.orders (artist_id, created_at desc);
create index if not exists orders_release_idx on public.orders (release_at) where status = 'shipped';

-- One artwork can never be in two open orders.
create unique index if not exists orders_one_open_per_artwork on public.orders (artwork_id)
  where status in ('pending', 'paid', 'shipped', 'releasing', 'refunding');

alter table public.seller_accounts enable row level security;
alter table public.orders enable row level security;
revoke all on public.seller_accounts, public.orders from anon, authenticated;
grant all on public.seller_accounts, public.orders to service_role;

-- ---------------------------------------------------------------------------
-- Functions, callable only by the server
-- ---------------------------------------------------------------------------

/* Holds an artwork while its buyer pays. The row lock makes buyers queue, so only one succeeds. */
create or replace function public.reserve_artwork(
  p_artwork_id uuid,
  p_livemode boolean,
  p_commission_percent numeric,
  p_locale text
)
returns public.orders
language plpgsql
security definer
set search_path = ''
as $$
declare
  work public.artworks;
  seller public.profiles;
  account public.seller_accounts;
  result public.orders;
begin
  select * into work from public.artworks where id = p_artwork_id for update;
  select * into seller from public.profiles where id = work.artist_id;
  select * into account from public.seller_accounts
    where artist_id = work.artist_id and livemode = p_livemode;

  if work.id is null
    or not work.published
    or work.status <> 'available'
    or work.shipping_price is null
    or seller.status <> 'approved'
    or seller.seller_type is null
    or account.ready is not true
  then
    raise exception 'ARTWORK_UNAVAILABLE';
  end if;

  -- Stripe closes an unpaid checkout at expires_at. The margin covers late messages from Stripe.
  update public.orders set status = 'expired', updated_at = now()
    where artwork_id = work.id and status = 'pending'
      and expires_at < now() - interval '10 minutes';

  if exists (
    select 1 from public.orders
    where artwork_id = work.id
      and status in ('pending', 'paid', 'shipped', 'releasing', 'refunding')
  ) then
    raise exception 'ARTWORK_RESERVED';
  end if;

  insert into public.orders (
    livemode, locale, artwork_id, artwork_title, artist_id, artist_name, seller_type,
    seller_details, stripe_account_id, item_amount, shipping_amount, commission_amount
  ) values (
    p_livemode, p_locale, work.id, work.title, seller.id, seller.name, seller.seller_type,
    case when seller.seller_type = 'business'
      then concat_ws(', ', seller.business_name, nullif(seller.business_reg_no, ''),
                     seller.business_address, seller.business_email)
      else '' end,
    account.stripe_account_id, work.price * 100, work.shipping_price * 100,
    round(work.price * p_commission_percent)
  )
  returning * into result;
  return result;
end;
$$;

/* Returns 'paid' the first time, 'already' for repeats, 'conflict' if the order was given up. */
create or replace function public.mark_order_paid(
  p_order_id uuid,
  p_payment_intent_id text,
  p_charge_id text,
  p_buyer_name text,
  p_buyer_email text,
  p_buyer_phone text,
  p_shipping_address jsonb
)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  current_order public.orders;
begin
  select * into current_order from public.orders where id = p_order_id for update;
  if current_order.id is null then
    return 'conflict';
  end if;
  if current_order.payment_intent_id = p_payment_intent_id then
    return 'already';
  end if;
  if current_order.status <> 'pending' then
    return 'conflict';
  end if;

  update public.orders set
    status = 'paid', paid_at = now(), updated_at = now(),
    payment_intent_id = p_payment_intent_id, charge_id = p_charge_id,
    buyer_name = p_buyer_name, buyer_email = p_buyer_email, buyer_phone = p_buyer_phone,
    shipping_address = p_shipping_address
  where id = p_order_id;
  update public.artworks set status = 'sold' where id = current_order.artwork_id;
  return 'paid';
end;
$$;

revoke execute on function public.reserve_artwork(uuid, boolean, numeric, text)
  from public, anon, authenticated;
revoke execute on function
  public.mark_order_paid(uuid, text, text, text, text, text, jsonb)
  from public, anon, authenticated;
grant execute on function public.reserve_artwork(uuid, boolean, numeric, text) to service_role;
grant execute on function
  public.mark_order_paid(uuid, text, text, text, text, text, jsonb) to service_role;

-- ---------------------------------------------------------------------------
-- Artists can't delete an artwork or change its status while an order is open
-- ---------------------------------------------------------------------------

create or replace function public.protect_ordered_artwork()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- auth.uid() is empty for the server itself, which marks artworks as sold.
  if auth.uid() is not null
    and (tg_op = 'DELETE' or new.status is distinct from old.status)
    and exists (
      select 1 from public.orders
      where artwork_id = old.id
        and status in ('pending', 'paid', 'shipped', 'releasing', 'refunding')
    )
  then
    raise exception 'ARTWORK_HAS_ORDER';
  end if;
  return case when tg_op = 'DELETE' then old else new end;
end;
$$;

revoke execute on function public.protect_ordered_artwork() from public, anon, authenticated;

drop trigger if exists protect_ordered_artwork on public.artworks;
create trigger protect_ordered_artwork
  before update or delete on public.artworks
  for each row execute function public.protect_ordered_artwork();
