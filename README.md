# Artlyo

Art marketplace MVP - born in Latvia, built for artists and collectors across Europe.

## Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS 4**
- **next-intl** - EN, LV, RU, DE, NO
- **Supabase** (optional) - stores inquiries and seller applications
- **Vercel** - free hosting with custom domain

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:3000/en](http://localhost:3000/en)

## Environment variables

Copy `.env.example` to `.env.local` and fill in Supabase keys when ready:

```bash
cp .env.example .env.local
```

Without Supabase, inquiry and seller forms still work - submissions are logged server-side.

### Supabase setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql`, then `supabase/artist-accounts.sql` in the SQL Editor
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local`
4. Enable Google under Authentication → Providers, and allow `http://localhost:3000/**` and the live site's `/**` as redirect URLs
5. After your first sign-in, make yourself an admin to approve artists:
   `insert into admins select id from auth.users where email = 'you@example.com';`

### Payments (Stripe Connect)

Buyers pay Artlyo. The artist's share is sent 14 days after delivery is confirmed, unless the buyer reports a problem.
Commission, waiting times and countries are in `src/lib/payments/config.ts`.

1. Run `supabase/payments.sql` in the SQL Editor, before deploying the code. If that file was already run, also run `supabase/payments-delivery.sql`.
2. Turn on Connect in Stripe and add `STRIPE_SECRET_KEY` to `.env.local`
3. Install the [Stripe CLI](https://docs.stripe.com/stripe-cli), run `stripe login`, then keep this running while you test:
   `stripe listen --latest --all-snapshot --all-thin --forward-to localhost:3000/api/stripe/webhook`
4. Copy the `whsec_...` secret it shows to `STRIPE_WEBHOOK_SECRET` in `.env.local` and restart the site
5. Add `SMTP_USER` and `SMTP_PASSWORD` for order emails

Test keys (`sk_test_`) are ignored on the live site. Local and live share one database, so a test
purchase also marks the artwork as sold on the live site.

To go live, set these in Vercel and redeploy: a live `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
`SMTP_USER`, `SMTP_PASSWORD` and `CRON_SECRET`.

In Stripe, create three webhook destinations, all with API version `2026-12-16.endive` and the address
`https://www.artlyo.com/api/stripe/webhook`. Put their secrets in `STRIPE_WEBHOOK_SECRET`, separated by commas.

| Events from | Payload | Events |
|---|---|---|
| Your account | Snapshot | `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.expired`, `payment_intent.succeeded`, `payment_intent.payment_failed`, `charge.refunded`, `charge.dispute.created`, `charge.dispute.closed`, `payout.failed` |
| Connected accounts | Snapshot | `payout.failed` |
| Connected accounts | Thin | `v2.core.account.updated`, `v2.core.account[requirements].updated`, `v2.core.account[configuration.recipient].updated`, `v2.core.account[configuration.recipient].capability_status_updated` |

## Deploy to artlyo.com (Vercel)

1. Push this repo to GitHub
2. Import project at [vercel.com/new](https://vercel.com/new)
3. Add environment variables from `.env.example`
4. Deploy
5. In Vercel → Settings → Domains → add `artlyo.com` and `www.artlyo.com`
6. At your domain registrar, set DNS per Vercel instructions:
   - `www` → CNAME `cname.vercel-dns.com`
   - apex → A record `76.76.21.21` (or use Vercel nameservers)

## MVP scope

| Working | Demo / coming soon |
|---------|-------------------|
| Browse artworks, filters, search | Live auctions (preview UI) |
| Artist profiles | Real-time chat |
| Purchase inquiry form | |
| Artist accounts, uploads and approval | |
| Stripe checkout, payouts and order emails (once configured) | |
| 7 languages, EUR pricing | |

## Locales

- `/en` English (default)
- `/lv` Latviešu
- `/ru` Русский
- `/de` Deutsch
- `/no` Norsk

## License

Private - Artlyo
