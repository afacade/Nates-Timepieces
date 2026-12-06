# Nate's Timepieces: website inventory

Source: https://www.natestimepieces.com/ · crawled 2026-12-05 · 8 pages crawled (all 8 read in full; Home, Inventory and Reviews also read in a browser because their content loads with JavaScript) · method: crawler + browser (desktop and phone widths)

## 1. At a glance
- **What it is:** the website of an independent ("grey market") luxury watch dealer who sells and sources pre-owned and unworn watches, mostly Rolex, at or below market value, and also sells a one-on-one mentorship program for aspiring watch dealers.
- **Run by:** Nate (surname not stated on the site), trading as Nate's Timepieces, LLC (footer; /faq).
- **Platform & stack:** Wix website builder (generator meta), served via Cloudflare. Wix Forms for the contact form (with reCAPTCHA), Wix Pro Gallery for inventory, SociableKit Google Reviews widget (widget ID 109891) on /reviews. No shop, cart or checkout.
- **Size:** 8 live pages. No product pages: inventory is one gallery of 18 photos, all marked SOLD.
- **Freshness:** footer says "© 2023"; sitemap last modified 2024-12-13; sitemap still lists `/jobs`, which returns 404. Reviews are live from Google, so they stay current on their own.
- **Languages:** English only.

## 2. Current site map
- Home (/): logo over a full-screen photo, nothing else
- About Us (/about-us)
- Inventory (/inventory): photo gallery ×18, every item marked "SOLD"
- Mentorship Program (/mentorship-program-1)
- FAQ (/faq): 9 questions
- Reviews (/reviews): embedded Google Reviews widget
- Contact Us (/contact-us): "Let's Chat" + form
- Pages not in the navigation: Terms and Conditions (/blank-2), reached only by search/sitemap; nothing on the site links to it.
- In the sitemap but broken: /jobs (404).
- Footer: "NATE'S TIMEPIECES" wordmark, Contact: nate@natestimepieces.com, Follow: Instagram icon, "© 2023 by Nate's Timepieces, LLC."

## 3. Features and special functions
| Feature | Where | How it works today | Notes / condition |
|---|---|---|---|
| Watch enquiries / sourcing ("find me a watch") | /inventory, /about-us, /faq, /contact-us | Asks visitors to DM Instagram @natestimepieces or text/call (206) 688-6734 with the watch they want | The real core of the business, but it has no dedicated form or button. Phone number is plain text everywhere: **no tap-to-call / tap-to-text link**. Instagram handle is linked only via the footer icon. |
| Contact form | /contact-us | Wix Forms: First Name, Phone, Last Name, Email, State, Message (all required), Send. Hidden honeypot field + reCAPTCHA. Success text "Thanks for submitting! We'll get back to you soon." Submissions go to the Wix inbox/email (Wix default). | Phone field placeholder wrongly says "Add your name". "State" required even though Canadian/international buyers are welcomed in the FAQ. No field for "watch I'm looking for" or "budget". |
| Sell / consign a watch | /faq ("Do you buy or consign watches?") | "contact us on Instagram, by phone… or via our submission form here", which links to the general contact form | No sell/consign form, no photo upload, no page of its own. |
| Inventory gallery | /inventory | Wix Pro Gallery, 18 photos with "SOLD" overlays, opens in a lightbox | No model names, references, prices, condition, year or box/papers info. Image alt text is file names (e.g. "IMG_9779.heic"). Works as proof of past sales, not as a shop. |
| Reviews | /reviews | SociableKit Google Reviews iframe (ID 109891): **5.0 overall Google rating, 50 reviews shown** | Strongest trust asset on the site, but hidden on its own page and inside an iframe (not indexed, nothing on Home). |
| Mentorship program sales | /mentorship-program-1 | Long-form page, CTA is "contact Nate directly at (206) 688-6734" | No application form, no booking, no payment link. |
| FAQ | /faq | 9 static Q&As | Not marked up as FAQ structured data. Two "here" links: one goes to /contact-us, "check out our reviews here" is not linked. |
| Instagram | Footer icon, text mentions | Link to instagram.com/natestimepieces | Instagram is clearly the main sales channel; no feed or recent posts on the site. |
| Payments | /faq | Bank wire to "Nate's Timepieces, LLC"; crypto accepted "for a small fee"; **no cards** ("Due to the high number of scams in the industry") | Nothing to integrate on the site; payment is off-site. |
| Shipping | /faq | FedEx Priority Overnight, fully insured, to a FedEx location (Hold for Pickup). Free overnight shipping anywhere in the US. Canada/international by arrangement. | |
| Analytics / pixels | n/a | None detected beyond Wix's own | No Google Analytics, Meta pixel or tag manager found. |
| Search, accounts, newsletter, chat, cart | n/a | None | |

## 4. Products, services, menu

### Watches (no live listings)
The site lists no watches for sale. /inventory explains: *"Due to extremely high demand and inventory turnover, please message Nate on Instagram @natestimepieces or text/call Nate at (206) 688-6734 with what watch you are looking for. If you need recommendations we can help with that as well!"* (/inventory)

- **Brands focused on:** Rolex, Audemars Piguet, Patek Philippe, Vacheron Constantin, Omega, Cartier, Tudor; "we sell almost every brand at every price" (/faq, /about-us)
- **Offer:** stock watches + source any watch "at or below market value" (/about-us; home meta description)
- **Volume:** "Today, Nate's Timepieces sells nearly 500 watches a year." (/about-us)
- **Recently sold gallery (18 photos, /inventory):** all photographed the same way, on a cream watch-box pillow. The site doesn't name any of them. From the photos they are mostly Rolex. Checked one by one: GMT-Master II, black/blue bezel, Jubilee (file …a81a83_8cca23…); Datejust 41, blue dial, fluted bezel, Jubilee (…5830f4…); Submariner Date, green bezel (…5e039a…); Oyster Perpetual, red dial (…60e31d…); Oyster Perpetual, green dial (…cc546a…); Air-King ×2 (…84982a…, …2f42e5…). From the grid view the rest include more Datejusts (slate and blue dials), a Yacht-Master II and a turquoise-dial Oyster Perpetual. **These names are my visual identification, not stated on the site; Nate should confirm before any of them are reused.**
- **Models mentioned by customers in reviews:** vintage Rolex GMT "Eastwood", Datejust 41 blue dial on Jubilee, "Batgirl" (GMT-Master II), no-date Submariner, Explorer II, "Rolex Batman" (sold *to* Nate) (Google reviews via /reviews)
- **Price range:** not stated on the site.

### Services
| Service | Price | Details | Source |
|---|---|---|---|
| Buying (retail) | Not stated (quotes by message) | Stocked or sourced on request, any brand | /about-us, /faq |
| Watch sourcing & recommendations | Not stated | "If you need recommendations we can help with that as well!" | /inventory |
| Buying watches from owners / consignment | Not stated | "we buy and consign pieces all the time" | /faq |
| **Mentorship Program** | **$4,999\*** | One-on-one program teaching how to buy/sell/trade luxury watches as a dealer | /mentorship-program-1 |

**Mentorship Program details** (/mentorship-program-1):
- Format: 5 weekly one-on-one 1-hour meetings, tailored to the student (capital, location, experience), then 24/7 text/call access to Nate. Length stated three different ways on the page: "3-4 months", "5 1-hour weekly sessions followed by 8 weeks of 24/7 access", and "an additional three months". **Needs one consistent answer.**
- Capacity: "2-3 dealers per month"; currently a waitlist; "Each time the waitlist reaches 6 months there is an increase in the price of the program"; "there are several requirements" to qualify (not listed).
- Discounts: $500 off for current students, active/retired military, current business owners.
- Guarantee: "If you aren't happy with the program after the last session, a full refund will be issued to you."
- Curriculum: Week 1 Overview of industry / business setup (13 topics: part-time vs full-time, personal brand, legal entities & resale certificates, retail vs wholesale, stocking vs sourcing, margins, working with ADs, capital, accounting…); Week 2 Buying / wholesale (where to buy, pricing, stock vs source, negotiating, safe transactions); Week 3 Deal logistics (payment methods, insured shipping "for a fraction of the cost", packing, authentication, red flags, suppliers, storage); Week 4 Selling / retail clients (where to sell, finding clients, deposits, social media growth, repeat clients, sales tax, shipping to end users); Week 5 Recap + deep dives + goals.
- Proof used: Nate's own results, "first year of full-time dealing I was able to exceed $1M in sales and over $3M my second year"; one testimonial from Santiago (Miami, FL).

### Sister business
- **Summit Luxury Goods**: "currently launching", bags, purses, backpacks, shoes, clothing from brands such as Louis Vuitton, Gucci, Dior, Prada; "check out Summit Luxury Goods on Instagram" (no link) (/faq).

## 5. Company / author
- **Name / legal name:** Nate's Timepieces, LLC (footer, /faq). Google listing name: "Nate's Timepieces, LLC" (/reviews widget).
- **Founded / history:** The logo reads "Est. 21" (2021 assumed; the year is not written out anywhere). Nate was born and raised in Seattle, Washington; grew up interested in horology, "especially Rolex and its history"; built a personal collection over many years; began selling part-time while attending the University of Southern California; dealt part-time for several years after graduating; then became a full-time dealer (/about-us). First full-time year: over $1M in sales; second year: over $3M (/mentorship-program-1).
- **People:** Nate (owner, sole visible person). Surname, photo and bio picture: not on the site.
- **Mission / values / differentiators (their words):**
  - "We sell all luxury watches at or below market value." (home meta)
  - "finding our clients the world's best timepieces at the world's best prices" (/about-us)
  - "All the watches we sell physically come through Nate's Timepieces first, we never drop ship. Every watch that comes through our door undergoes a 360 degree inspection." (/faq)
  - "Whether you're looking for your first watch, a piece to add to the collection, or an investment piece, we have you covered." (/about-us)
- **Locations & addresses:** "We are based out of Washington and Idaho." No street address or showroom (/faq).
- **Hours:** not stated on the site.
- **Contact:** phone/text (206) 688-6734; email nate@natestimepieces.com; Instagram @natestimepieces (/inventory, /contact-us, footer).
- **Service area / shipping regions:** free overnight shipping anywhere in the US; Canada and international by arrangement (/faq). A Canadian buyer confirms (/reviews).
- **Social & platform profiles:** Instagram https://www.instagram.com/natestimepieces/ ; Google Business profile (place ID ChIJo2QCKpuSJwAR3_60Hp0E5o8, via the reviews widget). Summit Luxury Goods Instagram mentioned, not linked.
- **Proof:** 5.0 Google rating, 50 reviews shown; "nearly 500 watches a year"; $1M then $3M+ yearly sales; 18 sold watches pictured. No press, awards, or trade memberships stated.
- **Testimonials** (Google reviews via /reviews):
  - "In an industry full of sketchy characters, Nates Timepieces stands out as a top tier shop! Whether buying or selling, Nate makes the process quick, easy, and transparent." (Konner Kelley)
  - "Nate is a trustworthy resource in a market full of scammers. He's super communicative, straight forward, honest about the product…" (Drew Carpenter)
  - "Nate was awesome for my first ever Rolex piece. Datejust 41mm blue dial and jubilee bracelet… shipped next day and in perfect unworn condition as advertised." (Alvin Yeh)
  - "…the watch was FedEx 1-day shipped the next day along with a personalized note and t-shirt." (Mike Feehan)
  - Recurring themes across the 50: trustworthy in a "shady"/"scammy" grey market; responsive; knowledgeable; not pushy, will steer you to the right watch even if it's a smaller sale; great for first-time Rolex buyers; next-day insured delivery.
- **Policies:**
  - Payment: bank wire; crypto for a small fee; no cards (/faq).
  - Shipping: free, FedEx Priority Overnight, fully insured, Hold for Pickup (/faq).
  - Returns / warranty / authenticity guarantee: **not stated on the site** (only "360 degree inspection").
  - Privacy policy: **not on the site** (the contact form collects personal data).
  - Terms: /blank-2 is a **copied template for a different business, "The Watch Vault"** (see section 8).

## 6. Content assets
- **Blog / news:** none.
- **Media:** 18 consistent product photos of sold watches (good, uniform phone photography on a cream box pillow, square crops, decent light) (/inventory). Two lifestyle photos: the home hero (a black-and-white suit sleeve with a Submariner) is a **Wix stock-library image**, and the About photo (blue suit, green-bezel Submariner) is a generic lifestyle shot. There are **no photos of Nate, his workspace, packaging, or the personalized note + t-shirt** customers mention.
- **Documents:** none.
- **Other:** 9 FAQs (/faq); mentorship curriculum (5 weeks, ~45 topics); 50 Google reviews.

## 7. Current design snapshot
- **Colours:** mostly black (#000000) and white (#ffffff); dark charcoal #242323 overlay; Wix default UI blue #116dff (focus rings, links); slate blue #2b5672 in some text; the mentorship notice banner uses yellow-green text on dark grey. The logo adds royal blue and dark red. There is no deliberate brand palette (the user confirmed no signature colour yet).
- **Fonts:** Montserrat for titles and headings (64px title, 40px page titles); DIN Next Light for the menu; Helvetica / Helvetica Neue Thin and Ultra Light for some text; Avenir Light in places. Four type families, none chosen for the brand.
- **Logo:** a round badge styled like a Rolex GMT "Pepsi" bezel (blue top, red bottom) with a black dial, white hour markers, "NATE'S / TIMEPIECES" around the ring and "Est. 21" in a date window (file IMG_8356_edited.png). It reads as a fan-made badge and leans on Rolex design cues. **The owner says the logo can go.**
- **Layout & era:** standard Wix template, 2021-ish. Centred nav bar with the badge at left; full-bleed black-and-white photo on Home with the logo enlarged over it; text pages are single-column body copy with manual line breaks; footer with spaced-caps wordmark.
- **Imagery:** stock lifestyle photos for mood, real phone photos for watches.
- **Mobile:** responsive (Wix), hamburger menu. Text has awkward hard line breaks ("the world's best / timepieces"); Home on a phone is just the logo on a photo.
- **Brand equity worth keeping:** the name "Nate's Timepieces"; Nate himself as the face of a personal, trusted dealer; the 5.0 reviews; "at or below market value"; the cream-pillow product photo style; the handwritten note + t-shirt touch. The colours and logo carry little equity.

## 8. Problems and opportunities
| Area | Problem | Impact | Opportunity |
|---|---|---|---|
| Strategy / UX | Home page says nothing: no headline, no offer, no call to action | Visitors from Google or a referral don't learn what Nate does or how to buy | Lead with the promise ("any luxury watch, at or below market, from a dealer people trust") and one clear action |
| UX | Main action ("tell Nate what watch you want") has no form, button or tap-to-text; phone is plain text | Friction on phones, where Instagram traffic lands | A "Find my watch" request flow + tap-to-text/call/DM buttons on every page |
| UX | Inventory = 18 sold photos with no names; nothing for sale | Looks like an empty shop | Reframe as "Recently placed", with model names and dates; optionally list current stock |
| Trust | Reviews hidden on their own page, inside an iframe | Biggest trust asset is unseen; not indexed by Google | Bring review quotes, the 5.0 rating and the count onto Home and next to every call to action |
| Trust / legal | Terms page is a template for "The Watch Vault" (another business); Inventory meta description "Submit a stolen watch to be added to the database."; Contact meta "Contact the Watch Vault… support@thewatchvaultofficial.com" | Confuses buyers wiring five-figure sums; looks careless; shows in Google results | Rewrite Terms, add Privacy, Returns / authenticity guarantee and payment-safety pages |
| Trust | Payment by bank wire with no explanation of how the buyer is protected beyond reviews | Biggest hesitation for first-time buyers (reviewers say so) | A "How buying works" page: quote → invoice → wire → insured overnight → inspection, plus "verify it's really Nate" guidance |
| Content | Mentorship length stated three different ways; "several requirements" not listed | Confuses applicants | One clear format, eligibility list and an application form |
| Content | No photo of Nate; stock hero | A personal dealer brand with no person | Portrait of Nate, real packaging, the handwritten note |
| Content | Sell/consign has no flow; Summit Luxury Goods mentioned without a link | Lost sellers; dead end | "Sell or consign" page with a photo-upload form; link or drop Summit |
| Technical | /jobs in sitemap returns 404; copyright 2023; Terms page unlinked at /blank-2; URL /mentorship-program-1 | Small trust and SEO hits | Clean URLs (/mentorship, /terms) with redirects |
| SEO | 4 of 8 pages have no meta description; About's description is just "About Us"; 2 pages without an H1; no LocalBusiness, Product or FAQ structured data | Weak search presence for "Rolex dealer Seattle" etc. | Proper titles and descriptions, Organization/LocalBusiness + FAQPage + Review structured data |
| Accessibility | Gallery alt text is file names; "SOLD" baked over images; low-contrast thin Helvetica in places; contact form placeholder bug | Screen-reader users get "IMG_9779.heic" | Real alt text (model names), real HTML labels, AA contrast |

## 9. Must preserve
- **URLs with inbound value:** / , /about-us, /inventory, /mentorship-program-1, /faq, /reviews, /contact-us (each needs a 301 if renamed, e.g. /mentorship-program-1 → /mentorship).
- **Content:** the About story (Seattle, USC, part-time to full-time); "nearly 500 watches a year"; brand focus list; all 9 FAQ answers (shipping, payment, authenticity, buy/consign); full mentorship curriculum, price, discounts, refund guarantee, waitlist rule, Santiago's testimonial; 18 sold-watch photos.
- **Contact channels:** (206) 688-6734 (text/call), nate@natestimepieces.com, Instagram @natestimepieces.
- **Features & integrations / accounts:** Google Business reviews (place ID ChIJo2QCKpuSJwAR3_60Hp0E5o8; currently shown via SociableKit widget 109891); contact form submissions reaching Nate; domain natestimepieces.com.
- **Brand elements:** the name "Nate's Timepieces"; nothing visual is required (owner: logo can go, no signature colour).
