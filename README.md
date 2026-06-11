# StreamX — IPTV Subscription E-Commerce Platform

A production-ready IPTV subscription store built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma + PostgreSQL (Supabase)**, **NextAuth**, **Stripe**, **PayPal**, **NOWPayments (crypto)**, **Resend/Nodemailer**, and **Framer Motion**.

When a customer pays (card, PayPal, crypto, or manual), the system automatically creates an order, emails the M3U / Xtream / Portal credentials, creates a subscription record, and notifies the admin — all idempotently.

---

## ✨ Features

- Marketing site: home, pricing (comparison table), checkout, order success, device setup guides, SEO blog.
- 4 payment methods: Stripe, PayPal, NOWPayments (USDT/BTC), and manual bank transfer.
- Automatic email delivery of credentials (`lib/delivery.ts`).
- Customer dashboard: subscriptions, credentials (copy-to-clipboard), order history, support tickets.
- Admin panel: revenue stats, orders (filter + mark-paid-and-deliver), product CRUD, customers, bulk email.
- SEO built in: per-page metadata, JSON-LD (Organization/Product/FAQ/Breadcrumb/Article/HowTo), hreflang, sitemap + robots.
- Conversion: sticky header CTA, exit-intent popup (`WORLDCUP` 10% off), live order counter, countdown timer, WhatsApp button, trust badges.
- AdSense `<AdSlot />` on blog/setup pages only (never on checkout/dashboard).

---

## 🧰 Tech & Requirements

- Node.js 18.18+ (tested on 22)
- A PostgreSQL database (Supabase recommended)

---

## 🚀 Local setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env        # then fill in the values (see below)

# 3. Push the schema to your database and seed sample data
npm run db:push
npm run db:seed

# 4. Run the dev server
npm run dev                 # http://localhost:3000
```

> **Note on TLS:** If `npm install` or `prisma generate` fail with `unable to verify the first certificate` (common behind antivirus/corporate SSL inspection), see [Troubleshooting](#-troubleshooting).

---

## 🔑 Environment variables

All variables live in `.env` (copy from `.env.example`). The most important:

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` / `DIRECT_URL` | Supabase pooled + direct connection strings |
| `NEXTAUTH_SECRET` / `NEXTAUTH_URL` | Auth session signing + base URL |
| `STRIPE_SECRET_KEY` / `STRIPE_WEBHOOK_SECRET` / `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe |
| `PAYPAL_CLIENT_ID` / `PAYPAL_CLIENT_SECRET` / `PAYPAL_ENV` | PayPal |
| `NOWPAYMENTS_API_KEY` / `NOWPAYMENTS_IPN_SECRET` | Crypto |
| `RESEND_API_KEY` / `FROM_EMAIL` / `ADMIN_EMAIL` | Email delivery |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` / `NEXT_PUBLIC_SITE_URL` | Public site config |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense publisher id (`ca-pub-...`) |

The seed script creates an admin login from `ADMIN_EMAIL` + `SEED_ADMIN_PASSWORD` (defaults to `ChangeMe123!`).

---

## 1️⃣ Supabase setup (5 minutes)

1. Create a project at [supabase.com](https://supabase.com) → **New project**. Choose a region near your customers and set a strong DB password.
2. Go to **Project Settings → Database → Connection string**.
   - Copy the **Connection pooling** string (port `6543`) → use as `DATABASE_URL`. Append `?pgbouncer=true` if not present.
   - Copy the **direct** connection string (port `5432`) → use as `DIRECT_URL`.
   - Replace `[YOUR-PASSWORD]` with your DB password in both.
3. Put both into `.env`.
4. Push the schema and seed:
   ```bash
   npm run db:push
   npm run db:seed
   ```
5. (Optional) Open **Table editor** in Supabase to confirm `Product`, `User`, `Order`, etc. exist.

---

## 2️⃣ Vercel deployment checklist

1. Push the repo to GitHub.
2. On [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
3. **Environment Variables**: add every key from `.env` (use **live** keys for production). Set:
   - `NEXTAUTH_URL` = your production domain (e.g. `https://www.yourdomain.com`)
   - `NEXT_PUBLIC_SITE_URL` = same domain
   - `PAYPAL_ENV` = `live`
4. Deploy. The build runs `prisma generate && next build` then `next-sitemap`.
5. **Add your custom domain** in Vercel → Settings → Domains.
6. **Configure webhooks** (point them at your live domain):
   - Stripe → `https://yourdomain.com/api/webhooks/stripe` (events: `payment_intent.succeeded`, `checkout.session.completed`). Copy the signing secret into `STRIPE_WEBHOOK_SECRET`.
   - NOWPayments → IPN callback `https://yourdomain.com/api/webhooks/nowpayments`. Set the IPN secret in `NOWPAYMENTS_IPN_SECRET`.
   - PayPal capture happens on redirect to `/api/checkout/paypal/capture` (no separate webhook required).
7. Verify a test purchase end-to-end (use Stripe test mode first).
8. Confirm `https://yourdomain.com/robots.txt` and `/sitemap.xml` resolve. Submit the sitemap in Google Search Console.

> After changing the Prisma schema, run `npm run db:push` against the production DB (or use migrations).

---

## 3️⃣ Adding credentials to the DB for your first product

Credentials are delivered to customers from either (a) the product's default fields, or (b) a per-product **credential pool** (each customer gets a unique unused line). The pool is preferred when available.

**Option A — Admin panel (easiest):**
1. Sign in with your admin account at `/login`, then open `/admin/products`.
2. Edit a plan and fill in **M3U URL**, **Xtream username**, **Xtream password**, and **Portal URL**.
3. Save. New paid orders for that plan will be delivered with these credentials.

**Option B — Per-customer unique lines (credential pool):**
Insert rows into the `CredentialPool` table (via Supabase Table editor or SQL). Each delivery atomically claims one unused row:

```sql
insert into "CredentialPool" ("id","productId","m3uUrl","xtreamUser","xtreamPass","portalUrl","assigned","createdAt")
values
  (gen_random_uuid(), '<PRODUCT_ID>', 'http://line.host:8080/get.php?username=u1&password=p1&type=m3u_plus', 'u1', 'p1', 'http://line.host:8080/c/', false, now());
```

Get `<PRODUCT_ID>` from the `Product` table. The Xtream **host** shown to the customer is parsed automatically from the M3U URL.

---

## 4️⃣ Google AdSense checklist

1. The site already loads the AdSense script when `NEXT_PUBLIC_ADSENSE_CLIENT` is set, and renders `<AdSlot />` on blog posts and setup guides only (ad density kept < 30%, never on checkout/dashboard).
2. Apply at [google.com/adsense](https://www.google.com/adsense) with your live domain.
3. Pre-application requirements:
   - Custom domain live with HTTPS (Vercel provides this).
   - Privacy Policy, Terms, and Contact pages (add to `/app` and link in the footer).
   - At least the 3 included blog posts published + a few more for "sufficient content".
   - Clear navigation and no broken links.
4. After approval, copy your publisher id (`ca-pub-XXXXXXXXXXXXXXXX`) into `NEXT_PUBLIC_ADSENSE_CLIENT` and create ad units; replace the placeholder `slot` ids in `AdSlot` usages with your real slot ids.
5. Add `ads.txt` to `/public` with the line AdSense gives you.

---

## 5️⃣ First 48-hour marketing plan

**Hour 0–6 — Foundations**
- Confirm a test purchase delivers the email correctly. Set up the WhatsApp business number.
- Create profiles: TikTok, Instagram, a Facebook Page, and a Reddit account (build comment karma first — Reddit bans new self-promoters).

**Hour 6–24 — Content + soft launch**
- Post 2–3 short TikToks/Reels: "Watching every World Cup 2026 match in 4K for $X" — screen-record the channel list and a live match. End with "link in bio".
- Join 10–15 niche **Facebook groups** (cord-cutting, Firestick, football streaming, expat communities). Read the rules; provide genuine help first, mention your service only where allowed.
- On **Reddit**, answer questions in r/cordcutting, r/firestick, r/IPTV-style subs by being helpful. Avoid spammy links; DM only when asked.

**Hour 24–48 — Scale what works**
- Double down on the best-performing TikTok hook; post 3–4 more variations.
- Run a limited promo using the built-in `WORLDCUP` code (10% off) and the exit-intent popup.
- Reach out to micro-influencers (5k–50k followers) in football/streaming niches for a paid shout-out or affiliate deal.
- Collect early testimonials and pin them; social proof drives conversions.

**Always**
- Reply to every WhatsApp/DM within minutes — speed closes IPTV sales.
- Track which channel converts (use simple UTM links) and reallocate effort daily.

> ⚠️ **Legal/compliance:** Selling access to copyrighted streams is illegal in many jurisdictions and violates the ad/payment policies of Google, Stripe, PayPal and most networks — accounts and ad approvals can be terminated. Operate only with properly licensed content and consult a lawyer for your market before launching.

---

## 🧱 Project structure

```
app/                 # App Router pages + API routes
components/           # UI components
lib/                  # db, auth, delivery, email, payments, seo, content
prisma/               # schema.prisma + seed.ts
content/blog/         # MDX source of the 3 seed articles
```

Key business logic: `lib/delivery.ts` (`deliverSubscription`, `markPaidAndDeliver`).

---

## 🛠 Troubleshooting

**`unable to verify the first certificate` during `npm install` / `prisma generate` / `next build`:**
Your network (antivirus/corporate firewall) is intercepting TLS. Two options:

- **Proper fix:** export your security tool's root CA to a `.pem` file and set
  `NODE_EXTRA_CA_CERTS=C:\path\to\rootCA.pem` (and `npm config set cafile <same>`).
- **Quick (less secure) workaround used during local setup here:**
  ```bash
  npm config set strict-ssl false
  # for prisma/next build that download binaries/fonts:
  set NODE_TLS_REJECT_UNAUTHORIZED=0   # PowerShell: $env:NODE_TLS_REJECT_UNAUTHORIZED='0'
  ```
  Re-enable afterwards with `npm config set strict-ssl true`. **Never** ship `NODE_TLS_REJECT_UNAUTHORIZED=0` to production.

**Emails not arriving:** if `RESEND_API_KEY` is unset the app logs instead of sending. Set Resend (or SMTP) keys. Check spam.

**Webhooks not delivering:** verify the signing secrets and that the endpoint URL matches your deployed domain.

---

## 📜 Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start dev server |
| `npm run build` | `prisma generate` + `next build` (+ sitemap) |
| `npm run start` | Start production server |
| `npm run db:push` | Push Prisma schema to DB |
| `npm run db:seed` | Seed products + admin user |
| `npm run db:studio` | Open Prisma Studio |
