# Grossify — Coming-Soon Landing Site

Static marketing site for Grossify's pre-launch phase. Built with Vite + React,
fully static after build (`dist/`) — deployable as-is on Render Static Site,
GitHub Pages, Netlify, or any static host. No backend, no server code.

## What's on the page

- Hero with animated 3D floating cards, particle background, and CTAs for all four audiences
- Animated stat counters and a scrolling category marquee
- How Grossify works (4-step onboarding story)
- **For Sellers**: storefront, catalogue, nearby discovery, orders/leads, plan-based visibility, offers, marketing toolkit, analytics
- **For Customers (B2C)**: discover stores nearby, compare, order, track
- **For Business (B2B)**: company profiles, mass catalogue listing (thousands of SKUs), buyer enquiries, B2C+B2B combined story
- **Marketing tools** section (share links, creatives, promoted placement, lead capture, analytics)
- **Delivery partners** section (earn per delivery, flexible hours, founding-partner push)
- **Pricing**: toggle between Seller plans (Free / Basic / Pro / Premium with daily-order caps) and B2B plans
- FAQ accordion, lead-capture cards, customer waitlist band, footer

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # static output in dist/
npm run preview  # serve the production build locally
```

## Where to edit things

Everything editable lives in **`src/config.js`**:

- `SITE` — brand name, email, tagline, launch note
- `FORMS` — paste your Google/Microsoft Form share URLs here:
  - `FORMS.seller` — local store / seller onboarding form
  - `FORMS.deliveryPartner` — delivery partner form
  - `FORMS.b2b` — B2B company listing form
  - `FORMS.waitlist` — customer waitlist form
  - `FORMS.contact` — optional general contact form
  Until a URL is set, every button falls back to a pre-filled
  `mailto:hello@grossify.in` link so no lead is lost.
- `SELLER_PLANS` / `B2B_PLANS` — plan names, prices, and features (order caps
  per plan). All numbers are launch-offer copy; change freely.

Plan values currently shown (adjust in `src/config.js`):

| Plan   | Price        | Daily order cap |
| ------ | ------------ | --------------- |
| Free   | ₹0           | up to 10        |
| Basic  | ₹499/mo      | up to 30        |
| Pro    | ₹1,299/mo    | up to 100       |
| Premium| ₹2,999/mo    | unlimited        |

B2B plans: Starter ₹999/mo (500 SKUs), Growth ₹2,499/mo (5,000 SKUs),
Enterprise custom.

## Lead-capture forms — required fields

Create one Google Form per audience (Google Forms link each form to a Google
Sheet via **Responses → Link to Sheets**; that sheet is your "Excel" lead
store — responses land there automatically). Suggested fields:

**1. Seller onboarding form** (`FORMS.seller`)
- Store name *(required)*
- Owner / contact person name *(required)*
- Phone number *(required)*
- Email
- City & PIN code *(required)*
- Store category (Kirana/Grocery, Pharmacy, Electronics, Fashion, Hardware, Food, Other) *(required)*
- Approx. products you sell (number)
- Current online selling? (None / WhatsApp / Other app / Own website)
- Which plan interests you (Free / Basic / Pro / Premium / Not sure)
- Also want B2B catalogue listing? (Yes / No / Maybe)
- Anything we should know (short answer)

**2. Delivery partner form** (`FORMS.deliveryPartner`)
- Full name *(required)*
- Phone number *(required)*
- City / PIN code *(required)*
- Vehicle type (Bike / Scooter / Cycle / EV / Car) *(required)*
- Preferred working hours (Full-time / Part-time / Evenings / Weekends)
- Do you have a driving licence? (Yes / No)
- Prior delivery experience? (Yes / No)

**3. B2B company form** (`FORMS.b2b`)
- Company name *(required)*
- Contact person & role *(required)*
- Phone number *(required)*
- Email
- Business type (Manufacturer / Distributor / Wholesaler / Brand / Retailer) *(required)*
- Product categories *(required)*
- Approx. number of products/SKUs to list *(required)*
- Cities you supply / want visibility in
- Interested B2B plan (Starter / Growth / Enterprise / Not sure)

**4. Customer waitlist form** (`FORMS.waitlist`)
- Name *(required)*
- Phone number *(required)*
- Email
- City *(required)*
- Categories you'd shop most (checkboxes: Grocery, Pharmacy, Electronics, Fashion, Food, Other)

Make phone/email fields required where marked; everything else optional.
For Excel/CSV export, use the linked Google Sheet (File → Download → .xlsx),
or open the form in Microsoft Forms and export responses to Excel directly.

## Deploy

### Render (recommended)

1. Push this repo to GitHub (see below).
2. In Render: **New → Static Site** → connect the GitHub repo.
3. Settings:
   - **Build command:** `npm install && npm run build` (or leave empty and set
     publish directory to `dist/` if building locally)
   - **Publish directory:** `dist`
4. Deploy. Redeploys happen automatically on push to the connected branch.

### GitHub Pages (optional)

1. Repo **Settings → Pages → Source: GitHub Actions**, then enable a workflow
   that runs `npm install && npm run build` and publishes `dist/`; or
2. Push the contents of `dist/` to the `gh-pages` branch and set
   **Source: Deploy from a branch → gh-pages / root**.

`vite.config.js` already sets `base: './'` so built asset paths work on any
host without configuration.

## Notes

- Launch pricing, order caps, and stats shown on the page are marketing copy
  for the coming-soon phase and are marked as launch offers — final numbers
  are decided at launch.
- Form URLs are intentionally left empty in the repo until the Google/Microsoft
  Forms are created; paste them into `src/config.js` and redeploy.
