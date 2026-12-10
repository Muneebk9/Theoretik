# Launch checklist for MONEY

Everything in the code is done. These steps need your own accounts, so only you can do them.
Total time: about an hour. Total cost: about $10–15 a year (the domain); everything else is free tier.

## 1. Put the code on GitHub (10 min)
1. Make a free account at github.com and create a **private** repository named `theoretik`.
2. Upload the contents of the `site` folder (everything except `node_modules` and `dist`), or ask
   Claude to connect GitHub and push it for you.

## 2. Hosting on Cloudflare Pages (10 min, free)
1. Make a free account at dash.cloudflare.com.
2. Workers & Pages → Create → Pages → Connect to Git → pick the `theoretik` repo.
3. Build settings: Framework preset **Astro**, build command `npm run build`, output folder `dist`.
4. Environment variables: add `NODE_VERSION` = `22`. (Add the others from steps 4–6 as you get them.)
5. Deploy. You get a free address like `theoretik.pages.dev`; the site works there right away
   (in preview mode, with browser-only accounts).

## 3. Domain (10 min, ~$10–15/yr)
1. Cloudflare dashboard → Domain Registration → search for a name (theoretik.com and .org are taken; theoretik.app was the pick).
2. Buy it, then in your Pages project → Custom domains → add it. HTTPS is automatic.
3. Add environment variable `SITE_URL` = `https://yourdomain` and redeploy (fixes sitemap and share links).
4. Optional: free email forwarding (Cloudflare → Email Routing) so `hello@yourdomain` reaches your inbox.

## 4. Real accounts with Supabase (15 min, free tier)
1. Make an account at supabase.com → New project (pick a region near your students, save the DB password).
2. SQL Editor → New query → paste all of `supabase/schema.sql` → Run.
3. Authentication → URL Configuration: Site URL = `https://yourdomain`; Redirect URLs: add
   `https://yourdomain/**` and `https://theoretik.pages.dev/**`.
4. Authentication → Providers → Email: keep "Confirm email" ON.
5. **Email sending:** Supabase's built-in email only reaches your own team's addresses and is heavily
   rate-limited. Before real students sign up, set up custom SMTP (Authentication → Emails → SMTP),
   e.g. with Resend's free tier, using your domain.
6. Project Settings → API: copy the **Project URL** and the **anon public** key into Cloudflare
   environment variables `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY`. Never use the
   `service_role` key in the site. Redeploy.
7. Test: create an account, check a concept, sign in on your phone, and see it there.
   Note: free Supabase projects pause after a week with no visits; open the dashboard to wake it.

## 5. Contact form + analytics (5 min)
1. The contact address (theoretik9@gmail.com) is already set in `src/data/site.js`. Only add `PUBLIC_CONTACT_EMAIL` in Cloudflare if you want a different one.
2. Messages are saved in Supabase → Table Editor → `feedback`. To get an email at theoretik9@gmail.com
   for each new one, follow the 5 steps at the top of `supabase/feedback-alerts.sql` (free Resend
   account, save its key in Supabase Vault, run the file).
3. Analytics (free, cookie-free): DONE Dec 9. Switched on in Cloudflare → Workers & Pages → theoretik →
   Metrics → Web Analytics, which adds the beacon on every deploy. Leave `PUBLIC_CF_ANALYTICS_TOKEN` empty,
   or visits count twice. See the numbers under Analytics & Logs → Web Analytics.
4. Redeploy.

## 6. Legal pages (before you tell anyone about the site)
1. Read `src/pages/privacy.astro` and `src/pages/terms.astro`. They are drafts written for a student
   audience (13+, under-18s need a parent's OK). Fill in every `[bracket]`: your state/country,
   providers, retention period.
2. Have someone qualified look at them, ideally your school's legal clinic or a lawyer. They are not
   legal advice.
3. Set `const DRAFT = false` at the top of each file to remove the "Draft" banner.

## 7. Search engines (5 min, after the domain works)
1. Google Search Console → add your domain → submit `https://yourdomain/sitemap-index.xml`.
2. Same in Bing Webmaster Tools (it can import from Google).

## 8. Final checks
- Open the site on an iPhone, an Android phone, and Safari/Chrome/Firefox on a laptop.
- Share a link in a chat app and check the preview image appears.
- Send yourself a contact-form message.
