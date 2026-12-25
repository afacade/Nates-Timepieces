# Nate's Timepieces

The redesign of natestimepieces.com. It's a static site with no build step.

## Pages

- `index.html`: the home page. A 3D chronograph puts itself together and turns as you scroll, then shows the visitor's local time. The movement further down is the same 3D model, with its gears running. It ends with a short request form.
- `jewelry.html`: jewelry by request, with three example pieces and the short form.
- `catalog.html`: every watch and piece of jewelry, with filters by kind and brand (`catalog.html#jewelry` opens on jewelry). Each piece links to the request form with its details filled in. To add one, copy an `<li>`, use a photo about 10 wide by 13 tall with the whole strap in it, and set its `data-kind` and `data-brand`; the filters and the count follow.
- `request.html`: the full request form. The address can fill it in, for example `request.html?kind=watch&brand=Rolex&model=Datejust`.
- `faq.html`: the nine questions from the old site, grouped by subject. A link to a question's id (for example `faq.html#payment`) opens that question.
- `sell.html`: sell or consign, with a form that takes photos.
- `mentorship.html`: the Dealer Mentorship: format, tuition, the five weeks, and a waitlist form.

## Run it locally

```
python -m http.server 8000
```

Then open http://localhost:8000. Use a local server rather than opening the file directly, because the 3D watch is a JavaScript module and browsers won't load modules from a file.

## Files

- `flagship.css` and `flagship.js`: styles and behaviour shared by every page, including the phone menu.
- `assembly.js`: the 3D watch. It loads three.js 0.170 from the jsDelivr CDN.
- `renders/`: drawn watch images (the 3D watch's fallback, and the movement).
- `photos/`: the watch and jewelry photos. All but the two green-dial watches are small crops from Nate's Instagram.
- `drawings/`: unbranded drawings that stand in for the six watches without photos. Replace each with a real photo.
- `docs/`: the inventory of the old site, the summary, the design directions, the design brief and the copy guide.

The header and footer are repeated in each page, so change all seven when you change one.

## Before it goes live

- None of the forms on the five pages that have one send anything yet. Connect them to a form service (the brief suggests Netlify Forms, Formspree or Basin). The sell form takes photos, so it needs a service that accepts file uploads.
- Terms and Privacy still link to `#`. They need Nate's own text; the old Terms page belonged to another business.
- Confirm the six watch names without photos on `catalog.html` with Nate, and get photos of them. They were read from photos on the old site.
- Mentorship: the old page gave two lengths for the follow-up access after the sessions (8 weeks and three months), so the new page leaves the length out. Confirm it, and the entry requirements.
- Check that the Summit Luxury Goods answer in the FAQ is still current.
- The green Rolex and AP photos and both Bulgari Serpenti photos look like the brands' own marketing images. Replace them with Nate's own photos, or get permission to use them.
- Get the original, full-size files for the Instagram photos. The current ones are about 650 to 700 pixels wide, so they look soft in the large sections.
- Jewelry: confirm with Nate what he sells, who made the nail bracelet, and whether the price, inspection and shipping promises cover jewelry too. The site only makes them for watches.
- Optionally, host three.js with the site instead of loading it from the CDN.

## Rules for the site's text

- Every text change follows `docs/05-copy-voice.md`.
- Titles never end in a period and are never a single word.
- Payment details (bank wire, crypto, no cards) appear only in the FAQ.
