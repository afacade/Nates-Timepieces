# Nate's Timepieces: design brief, B · Atelier in Gallery White

## Decision
**Direction B · Atelier** ("a quiet, editorial watch house: boutique reassurance without the boutique markup"), chosen 2026-12-05.

**Colour scheme: 1 · Gallery White** (white, ink and bottle green, with brass accents), chosen 2026-12-05 from the six options in `palettes.html`. It replaces Atelier's original ivory, which was dropped. Nate's cream-pillow photos are now the only warm colour on the page, framed by a thin hairline.

**Update, 24 December 2026:** the site now uses the red and blue of Nate's logo instead of green and brass: blue `#17357F`, red `#C23B47` for small accents, near-black `#090C18`, and a gradient from blue on the left to red on the right, with dark between them so the middle never turns purple. Buttons and fields stay square with 2px corners; circles are kept for arrows and selectors. Titles are lighter (300). The live values are at the top of `flagship.css`; the green tables below are kept as history.

Two things are borrowed from Direction A, as recommended:
1. **The first-person request box.** "Tell me the watch. I'll find it at or below market." is the voice of the Find a Watch form and the request block on Home. The rest of the site stays in Atelier's assured third person.
2. **Nate's signature** (a scanned handwritten "Nate", not a script font) under the About story, echoing the handwritten note that ships with every watch.

Everything else follows `03-design-directions.md` → Direction B. For layout, use the B mockup in `directions.html`; for colour, use the Gallery White mockup in `palettes.html` (option 1). `01-inventory.md` is the content checklist: every item in its "Must preserve" section needs a home on the new site before launch.

**Words:** every piece of text on the site, new or edited, follows `05-copy-voice.md` (the owner's writing rules), and gets that file's review pass before it ships.

**Foundation:** Astro + Tailwind CSS v4 (tokens below as CSS variables, mapped to Tailwind theme), content in a headless CMS (Sanity recommended; Decap or Keystatic if Nate prefers Git-based), forms through a form service emailing nate@natestimepieces.com, hosted on Netlify / Vercel / Cloudflare Pages.

**Wordmark (replaces the Rolex-style badge):** "NATE'S" in Cormorant Garamond 600, uppercase, tracking 0.16em, over "TIMEPIECES · EST. 2021" in Jost 500, uppercase, 11px (never smaller), tracking 0.3em. Monogram for favicon and social avatar: a Cormorant "N" in white on bottle green. No crowns, bezels or Rolex green-and-gold.

## Design tokens
```css
:root {
  /* colour */
  --color-bg: #FFFFFF;              /* white page */
  --color-surface: #F4F4F2;         /* cards, form fields, panels, alternating sections */
  --color-text: #141414;            /* ink: 18.4:1 on bg */
  --color-muted: #5F5F5A;           /* captions, labels: 6.4:1 on bg, 5.8:1 on surface */
  --color-primary: #1F3A2E;         /* bottle green: buttons, mentorship band, links on hover */
  --color-primary-contrast: #FFFFFF;/* text on green: 12.3:1 */
  --color-accent: #A58146;          /* brass: hairline accents, roman numerals >= 24px, underlines. 3.6:1, large/decorative only */
  --color-accent-text: #7A5E2E;     /* brass for small text on white: 6.1:1 */
  --color-accent-on-primary: #CDAA6F; /* brass caps and button borders on green: 5.6:1 */
  --color-on-primary-muted: #C5CFC6;  /* body copy on green: 7.7:1 */
  --color-border: #E3E3DE;          /* hairline rules (decorative) */
  --color-rule-strong: #141414;     /* section-opening rules */
  --color-image-frame: #E6E6E2;     /* 1px hairline around the cream-pillow photos so they sit on white like prints */
  --color-focus: #1F3A2E;           /* focus ring on white; use --color-accent-on-primary on green */

  /* type */
  --font-display: "Cormorant Garamond", Georgia, "Times New Roman", serif;
  --font-body: "Jost", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, Consolas, monospace;
  --tracking-caps: 0.16em;

  /* shape and space */
  --radius: 2px;                    /* buttons and inputs; images are square-cornered (0) */
  --space-unit: 8px;                /* spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128 */
  --rule: 1px;
  --container: 1120px;
  --gutter: clamp(18px, 4vw, 40px);
  --section-y: clamp(56px, 8vw, 96px);

  /* motion */
  --ease: cubic-bezier(.2, .7, .2, 1);
  --dur-fade: 600ms;                /* slow fades and image reveals; none under prefers-reduced-motion */
}
```
Note: the first Atelier mockup used brass #B08A4F. It's adjusted here to #A58146 / #7A5E2E / #CDAA6F, because #B08A4F is too faint for small caps on green, and the brass stays muted so green + brass never reads as Rolex's own green and gold. Use white sections by default and the light grey surface (#F4F4F2) for forms, cards and the occasional alternating section. The only full-colour block is the bottle-green mentorship band.

## Type scale
| Token | Size / line height | Use |
|---|---|---|
| display | clamp(50px, 6.8vw, 96px) / 0.94, Cormorant 500, tracking −0.015em | Home hero only ("Fine watches, *fairly found.*", italic part in green) |
| h1 | clamp(42px, 5vw, 64px) / 1.0, Cormorant 500 | Page titles |
| h2 | clamp(34px, 3.8vw, 48px) / 1.0, Cormorant 500 | Section titles |
| h3 | 25px / 1.1, Cormorant 600 | Standard items, card groups |
| item | 23px / 1.1, Cormorant 600 | Watch names on cards |
| quote | clamp(32px, 4vw, 52px) / 1.1, Cormorant 500 italic | Pull quotes |
| lead | 18px / 1.6, Jost 400 | Intro paragraphs |
| body | 17px / 1.6, Jost 400 | Text (16px minimum on phones) |
| small | 14px / 1.5, Jost 400 | Footer, helper text |
| caps | 11–12px / 1.4, Jost 500, uppercase, tracking 0.16em | Nav, buttons, form labels, utility bar, captions. Not as a label stacked above a heading: let headings stand alone |
| mono | 12–14px / 1.5, IBM Plex Mono 400 | Model details: reference, dial, bracelet, year, box & papers, plate numbers |

Figures: Cormorant uses old-style numerals by default ("41" sits low). Keep that in headings; use `font-variant-numeric: lining-nums` in prices and anywhere numbers must scan.

## Components
- **Utility bar:** "Washington · Idaho" left; "Text Nate (206) 688-6734" right as an `sms:+12066886734` link (tap to text on phones). Caps, muted, hairline below.
- **Header / nav:** three-column. Left: Inventory, Sell or consign, Mentorship. Centre: wordmark (links home). Right: Reviews, About, **Request a watch** (underlined caps link → /find-a-watch). On phones: wordmark left, a "Menu" caps button right that opens a full-screen white sheet listing every page plus the contact links. Current page marked with a brass underline.
- **Buttons:**
  - Primary: green fill, white caps, 15px × 26px padding, 2px radius, min height 48px.
  - Secondary: 1px green outline, green caps.
  - On green: brass (#CDAA6F) outline, white caps.
  - Text link: caps with a 1px brass underline that thickens on hover.
  - States: hover darkens green to #17301F; focus is a 2px ring with 2px offset; disabled is 50% opacity with no hover.
- **Sticky phone action bar** (≤ 860px, every page except forms): two equal buttons, "Text Nate" (secondary, `sms:` link) and "Request a watch" (primary). Hairline ink rule on top; respects the safe-area inset.
- **Trust rule:** a full-width line between an ink rule and a hairline: ★★★★★ 5.0 Google · 50 reviews | ~500 watches a year | Never drop-shipped | 360° inspection | Insured overnight. It wraps to 2 × 3 on phones. The numbers are stored in the CMS so they can be updated.
- **Request box (from A):** a surface panel. Title "Tell me the watch." with a "— Nate" sub-label. Fields:
  - Watch you're after (text, with rotating placeholder examples: "Datejust 41, blue dial, Jubilee")
  - Budget (select ranges)
  - New or pre-owned (segmented)
  - When you need it (select)
  - Name
  - Best way to reach you (Text / Call / Email / Instagram DM) + the matching contact field

  Primary "Find my watch" button. Underline-only inputs on Home, boxed inputs on /find-a-watch.
- **Watch card (plate):**
  - A 4:5 image, square corners.
  - Mono line: plate number left, status right ("Placed" or "Available").
  - Cormorant name: "Rolex Datejust 41".
  - Mono details: dial · bezel · bracelet · year · box & papers.
  - Caps link "Request one like it" goes to /find-a-watch with the model prefilled.
  - Available cards also show the price, or "Price on request".
  - Hover: image scales 1.02 over 600ms.
- **Plate figure:** a large 4:5 image with a mono caption row above a hairline ("Pl. 01 — GMT-Master II · Placed"). Used in the Home hero and on About.
- **The Nate's Standard:** four columns, each with a brass roman numeral (46px), an h3 and a short paragraph, separated by vertical hairlines. 2 × 2 on tablet, a stack on phones.
  1. At or below market
  2. Never drop-shipped
  3. 360° inspection
  4. Insured overnight
- **Pull quote:** a centred Cormorant italic quote with a caps cite: "Name · Google review · Read all 50". Quotes come from the CMS (curated, verbatim, with the reviewer's first name and last initial or the name they show on Google).
- **Review list (/reviews):** a two-column masonry of verbatim review cards (stars in brass, text in Jost 17px, name + "Google" caps) above the live SociableKit (or Elfsight) widget for the full feed and a "Review Nate on Google" link.
- **Mentorship band:** green full-bleed band.
  - Left: h2, paragraph (it says "by application only"), button.
  - Right: a hairline definition list (Format / Tuition / Intake / Status) in Plex Mono. The Status value comes from the CMS ("Waitlist open" / "Accepting applications" / "Closed").
- **Definition list:** label in caps and value in mono on a 130px / 1fr grid, used for watch details and mentorship facts.
- **Process steps (/how-it-works):** five numbered rows (I–V):
  1. Request
  2. Quote
  3. Invoice (how to pay is answered in the FAQ only)
  4. Inspection
  5. FedEx Priority Overnight

  Each row has a sentence and a "what you'll receive" mono line.
- **FAQ accordion:** `<details>` rows with Cormorant questions, Jost answers, a brass "+" that rotates, and hairlines between rows. Every question is open-able by keyboard and linkable by anchor.
- **Forms:** labels are always visible (no placeholder-only labels). Errors appear inline in text under the field and are announced via `aria-live`. The success state replaces the form with "Thanks, Nate will be in touch by {chosen channel}". Spam protection is a honeypot + Turnstile/hCaptcha (no visible puzzle unless flagged).
  - Sell form adds photo upload (up to 6 images, 10MB each), box & papers (yes/no/partial), condition, and asking price (optional).
  - Mentorship application adds experience, capital range, location, and "why now".
- **Portrait block:** a black-and-white portrait at 4:5 next to the story, with the scanned signature below the text.
- **Footer:** an ink rule on top.
  - Four columns: wordmark; Contact (tap-to-text/call, email); Buying (How it works, Returns & authenticity, FAQ); Follow (Instagram).
  - Bottom line: © {current year} Nate's Timepieces, LLC · Washington & Idaho · "An independent dealer, not affiliated with Rolex or any brand we sell." · Terms · Privacy.

## Page templates
- **Payment details** (bank wire, crypto, no cards) appear on /faq and nowhere else: not on Home, not in the footer, not on /how-it-works. The owner decided this on 6 December 2026.
- **Home (/):**
  1. Utility bar + nav
  2. Hero: display headline + lead + Request a watch / Text Nate, with a plate figure
  3. Trust rule
  4. Recently placed (4 plates + "The full archive")
  5. The Nate's Standard
  6. Pull quote
  7. Request box ("Tell me the watch.")
  8. Mentorship band
  9. Sell or consign + About Nate (two columns)
  10. Footer
- **Find a Watch (/find-a-watch):** h1 "Tell me the watch." + one paragraph in Nate's voice; request form (boxed); aside with the trust rule stacked, "Prefer to talk? Text / Call / DM"; two short FAQ items (shipping, how fast you'll hear back) and a link to the FAQ.
- **Inventory (/inventory):** h1 "Inventory"; "Available now" grid (only if Nate lists stock: hidden when empty); "Recently placed" archive grid of all sold watches with filters by brand (chips) and newest first; CTA band "Don't see it? Tell me the watch."
- **Watch detail (/inventory/[slug], phase 2, only if Nate lists stock):** a gallery of plates; a definition list (reference, year, dial, bracelet, box & papers, condition); price or "Price on request"; "Reserve / ask about this watch" (prefilled request); the Standard summary; related watches.
- **Sell or Consign (/sell):** h1 "Sell or consign"; two-column explainer (Sell outright vs Consign: how each works, what Nate needs); sell form; FAQ excerpt ("Do you buy or consign watches?").
- **How Buying Works (/how-it-works):**
  1. Process steps I–V.
  2. Shipping (FedEx Priority Overnight, insured, Hold for Pickup, free in the US; Canada/international by arrangement).
  3. Authenticity and inspection.
  4. **"How to verify you're talking to Nate"**: the only phone number, email and Instagram handle, and the fact that invoices come from Nate's Timepieces, LLC.
  5. CTA.
- **Mentorship (/mentorship):**
  1. Hero: h1 "The Dealer Mentorship", the $4,999 status line, Apply.
  2. Who it's for, plus requirements (to be supplied).
  3. Format, with one consistent length.
  4. Curriculum weeks 1–5 as an accordion with every topic from the old page.
  5. Results: Nate's $1M / $3M numbers.
  6. Santiago's testimonial.
  7. Discounts ($500 off for students, military, business owners).
  8. Guarantee (full refund).
  9. Waitlist rule (price rises when the waitlist hits 6 months).
  10. Application form.
- **Reviews (/reviews):** h1 "5.0 from 50 Google reviews"; curated review list; live widget; "Leave a review" link.
- **About (/about):** a plate portrait + story (Seattle → USC part-time → full-time; nearly 500 a year; brands; WA & ID) + signature; "How I work" = the Standard; CTA. Mention of Summit Luxury Goods only if it's live, with a link.
- **FAQ (/faq):** all 9 existing answers, plus Returns, Authenticity guarantee, International, "How fast will I hear back?", Mentorship basics. Grouped into Buying / Payment / Shipping / Selling / Mentorship.
- **Contact (/contact):** h1 "Talk to Nate"; three large tap targets (Text, Call, Email) + Instagram; short general form (Name, Email or phone, Message; State optional, Country optional).
- **Legal (/terms, /privacy, /returns):** a single-column reading template, 68ch measure, with the h2s in Cormorant.
- **404:** "That page has moved." plus links to Inventory, Find a Watch and Home.

## Content migration map
| Old URL | New page | Action | Redirect |
|---|---|---|---|
| / | / | Rewrite: new hero, trust, placed, Standard, request, mentorship, about | — |
| /about-us | /about | Keep the story, rewrite and tighten; replace the stock photo with a portrait | 301 /about-us → /about |
| /inventory | /inventory | Rewrite: name all 18 sold watches (confirmed models), real alt text, "SOLD" as text not baked into images; add "Available now" if wanted | — |
| /mentorship-program-1 | /mentorship | Keep all content (curriculum, price, discounts, guarantee, waitlist rule, testimonial); fix the three conflicting lengths; list requirements; add application form | 301 /mentorship-program-1 → /mentorship |
| /faq | /faq | Keep all 9 answers; fix "here" links (contact → /contact, reviews → /reviews); add new questions; FAQ structured data | — |
| /reviews | /reviews | Keep widget; add curated, indexable quotes | — |
| /contact-us | /contact | Rewrite; new form without the "Add your name" phone placeholder bug; State optional | 301 /contact-us → /contact |
| /blank-2 | /terms | **Rewrite** (current text belongs to "The Watch Vault") | 301 /blank-2 → /terms |
| /jobs | — | Drop: remove from the sitemap | 301 /jobs → / |
| — | /find-a-watch | New | — |
| — | /sell | New (absorbs the FAQ's "buy or consign" answer) | — |
| — | /how-it-works | New (absorbs shipping and authenticity FAQ content, which stays in the FAQ too; payment stays in the FAQ only) | — |
| — | /privacy, /returns | New | — |

Also remove the leftover meta descriptions from the old site: "Submit a stolen watch to be added to the database." and "Contact the Watch Vault… support@thewatchvaultofficial.com".

## Features and integrations
| Feature | Today | New approach | Owner action needed |
|---|---|---|---|
| Watch request | DM / text / call, no form; phone not tappable | /find-a-watch form + request box on Home + `sms:`/`tel:` links everywhere + sticky phone bar | Choose where requests land (email to nate@ by default; optionally also a text alert) |
| Contact form | Wix Forms (to Wix inbox) | Form service (Netlify Forms, Formspree or Basin) → email to nate@natestimepieces.com, with spam protection | Confirm the destination email |
| Sell / consign | Points to the general contact form | /sell form with photo upload (form service that supports files, or direct-to-storage upload) | — |
| Mentorship application | "Text Nate" | /mentorship application form; Status field in CMS | Supply requirements, the single correct program length, current status |
| Inventory | Wix Pro Gallery, 18 unnamed SOLD photos | CMS "Watch" collection: brand, model, reference, year, dial, bezel, bracelet, box & papers, condition, status (available / placed), price or on-request, photos, date placed; Astro renders the archive and optional detail pages | Confirm model names; decide whether to list current stock with prices |
| Google reviews | SociableKit widget 109891 on /reviews | Keep SociableKit (or Elfsight) on /reviews; curated quotes in CMS for Home, Mentorship and Find a Watch; "Leave a review" link built from place ID ChIJo2QCKpuSJwAR3_60Hp0E5o8 | Keep the SociableKit subscription active (or switch) |
| Instagram | Footer icon | Header utility bar and footer links; optional "Latest on Instagram" strip (Behold or a similar feed widget) in phase 2 | Decide on the feed strip |
| Payments | Off-site wire / crypto | No change. The site explains it only on /faq and never takes payment | — |
| Analytics | None beyond Wix | Privacy-friendly analytics (Plausible or Fathom) or GA4, with events: request_submitted, sell_submitted, mentorship_applied, tap_text, tap_call, instagram_click | Choose the tool; set up Google Search Console |
| Content editing | Wix editor | Sanity Studio (works on a phone) with Watch, Review quote, Site settings (trust numbers, mentorship status, contact details), FAQ and Page singletons | Nate is the editor; 30-minute walkthrough at handover |

## SEO and analytics
- **Titles and descriptions:**

  | Page | Title | Meta description |
  |---|---|---|
  | Home | Nate's Timepieces · Luxury watches at or below market | Rolex, AP, Patek and more, sourced at or below market value, inspected, shipped overnight and insured. 5.0 from 50 Google reviews. |
  | Find a Watch | Find a watch · Nate's Timepieces | |
  | Inventory | Inventory & recently placed watches · Nate's Timepieces | |
  | Sell | Sell or consign your watch · Nate's Timepieces | |
  | How it works | How buying works: sourcing, inspection, overnight shipping · Nate's Timepieces | |
  | Mentorship | Watch Dealer Mentorship · Nate's Timepieces | |
  | Reviews | Reviews · Nate's Timepieces | |
  | About | About Nate · Nate's Timepieces | |
  | FAQ | FAQ · Nate's Timepieces | |
  | Contact | Contact · Nate's Timepieces | |

  Every page gets a unique meta description (under 155 characters) written in the build.
- **Structured data (JSON-LD):**
  - `Organization` (name, legal name, logo, telephone, email, sameAs Instagram, areaServed US) site-wide.
  - `FAQPage` on /faq.
  - `Service` + `Offer` ($4,999) on /mentorship.
  - `Product` with `Offer` (availability InStock / SoldOut) on watch detail pages if stock is listed.
  - `BreadcrumbList` on inner pages.
  - Don't add self-serving `AggregateRating` for the business: Google ignores review stars a business publishes about itself, and it can be treated as spam.
- **Images:** descriptive file names and alt text ("Rolex Datejust 41 blue dial on Jubilee bracelet"), never "IMG_9779.heic".
- **Redirects:** the 301s in the migration map, set at the host (`_redirects` / `vercel.json`). Test every old URL after DNS switch.
- **Sitemap and robots:** generated sitemap (Astro sitemap integration) submitted in Search Console; robots.txt allows all and points to the sitemap; drop /jobs.
- **Open Graph:** default share image = plate photo + wordmark on white (1200×630); per-watch images for detail pages.
- **Continuity:** keep the same domain and https; there's no prior analytics to migrate, so start a fresh baseline at launch and annotate the launch date.

## Accessibility and performance targets
- **WCAG 2.2 AA.** Contrast pairs checked (all from the tokens above):
  - Ink on white 18.4:1; muted on white 6.4:1 (5.8:1 on the grey surface); white on green 12.3:1.
  - Body copy on green 7.7:1; brass text on white 6.1:1; brass caps on green 5.6:1.
  - Decorative brass #A58146 (3.6:1) only for large numerals, rules and underlines.
- **Keyboard:** visible focus ring on every interactive element (2px, 2px offset); skip-to-content link; nav sheet traps focus and closes on Esc; accordions are native `<details>`.
- **Targets:** buttons and tap links ≥ 44 × 44px (exceeds the 24px 2.2 minimum); the sticky bar never covers form fields or focused elements (pad the page bottom).
- **Forms:** real `<label>`s, `autocomplete` attributes (name, tel, email), error text tied with `aria-describedby`, success announced via `aria-live`.
- **Motion:** fades and reveals only; all disabled under `prefers-reduced-motion`.
- **Media:** every watch image has alt text with the model name; status ("Placed") in text, not on the image.
- **Performance:**
  - LCP < 2.0s on mid-range phone / 4G; CLS < 0.05; INP < 200ms.
  - Images via Astro `<Image>` in AVIF/WebP with explicit width/height; hero plate ≤ 180KB; lazy-load below the fold.
  - Fonts self-hosted and subset (Latin): Cormorant 500, 500 italic, 600; Jost 400, 500; Plex Mono 400. That's six files, `font-display: swap`, with the display font preloaded.
  - No client JS except the nav sheet, form enhancement and (on /reviews only) the review widget.

## Assets needed from the owner
1. **Portraits** (the direction depends on them), black-and-white friendly, natural light:
   - (a) a head-and-shoulders portrait for About
   - (b) a working shot of Nate inspecting a watch with a loupe
   - (c) Nate packing a FedEx box
   - (d) the handwritten note + t-shirt that ship with orders
   - (e) a scanned signature: "Nate" in black ink on white paper
2. **Watch photos:** originals (not Wix-compressed) of the 18 placed watches plus future ones, shot the same way (cream pillow, 4:5 framing, same angle). Ideally a short photo guide for consistent crops.
3. **Watch data:** for each placed watch, confirm brand, model, reference, year and box & papers. Model names in the mockups were identified from the photos and must be checked.
4. **Facts to confirm:**
   - Founding year (2021?).
   - The mentorship's true length, its "several requirements" and current status.
   - Whether to list current stock with prices.
   - Summit Luxury Goods: live link or drop.
   - Response-time promise (if any).
5. **Policies (Nate decides; ideally a lawyer reviews):**
   - Terms of sale
   - Privacy policy (forms collect names, phones, emails, photos)
   - Returns window and conditions
   - Authenticity guarantee wording
6. **Accounts/access:** domain registrar or DNS for natestimepieces.com; Google Business Profile (reviews link, Search Console verification); SociableKit account; email address(es) to receive forms.

## Build plan
1. **Foundation + tokens (days 1–2):** Astro + Tailwind v4 project; tokens as CSS variables + Tailwind theme; self-hosted fonts; base layout (utility bar, header, phone nav sheet, footer, sticky phone bar); wordmark and favicon; Sanity schema (Watch, Review quote, FAQ, Site settings, Pages) and Studio.
2. **Components (days 2–4):** buttons, trust rule, plate/watch card, definition list, Standard, pull quote, mentorship band, request box, forms (request, sell with upload, mentorship application, contact), accordion, review list. Build them in a component gallery page and check states, keyboard use and contrast.
3. **Templates (days 4–7):** Home, Find a Watch, Inventory (archive + empty-state logic for "Available now"), Sell, How it works, Mentorship, Reviews, About, FAQ, Contact, legal, 404; watch detail page if stock listing is wanted.
4. **Content migration (days 6–8):**
   - Move every text block from `01-inventory.md` "Must preserve" into the CMS: About story, 9 FAQ answers, full mentorship curriculum/price/discounts/guarantee/waitlist rule/Santiago testimonial, contact channels.
   - Enter the 18 placed watches with confirmed names.
   - Write new copy (hero, Standard, How it works, Sell) in the Atelier voice, with first person on the request box.
5. **Integrations (day 8):** form service + spam protection + email routing (test each form end to end); SociableKit widget on /reviews; analytics + events; JSON-LD; sitemap; OG images.
6. **QA and launch (days 9–10):**
   - Walk the inventory checklist: every feature, fact and contact channel has a home.
   - Accessibility pass (axe + keyboard + screen reader spot check); Lighthouse/Core Web Vitals on a phone profile.
   - Cross-browser: Safari iOS, Chrome Android, desktop.
   - Set up the 301s and point DNS; test all old URLs; submit the sitemap in Search Console.
   - Remove the old Wix site only after the redirects are verified.
7. **Phase 2 (optional):** live stock with detail pages, Instagram feed strip, journal/guides for SEO ("First Rolex buying guide", "Spotting a fake before you buy").
