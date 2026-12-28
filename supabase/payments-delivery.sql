-- Run this once in the Supabase SQL Editor.
-- The artist is paid 14 days after delivery is confirmed, not 14 days after shipping.

alter table public.orders add column if not exists delivered_at timestamptz;

-- Orders already shipped under the old rule must wait for a delivery confirmation.
update public.orders
set release_at = null, updated_at = now()
where status = 'shipped' and delivered_at is null;
