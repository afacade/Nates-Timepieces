# Nate's Timepieces

The redesign of natestimepieces.com. It's a static site with no build step.

## Pages

- `index.html`: the home page. A 3D chronograph puts itself together as you scroll, then shows the visitor's local time. It ends with the request form.
- `faq.html`: the nine questions from the old site, grouped into Buying, Paying, Shipping, Selling and Anything else. A link to a question's id (for example `faq.html#payment`) opens that question.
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
- `photos/`: the Rolex and AP photos.
- `docs/`: the inventory of the old site, the summary, the design directions, the design brief and the copy guide.

The header and footer are repeated in each page, so change all four when you change one.

## Before it goes live

- None of the three forms send anything yet. Connect them to a form service (the brief suggests Netlify Forms, Formspree or Basin). The sell form takes photos, so it needs a service that accepts file uploads.
- Terms and Privacy still link to `#`. They need Nate's own text; the old Terms page belonged to another business.
- Confirm the six watch names under Recently placed with Nate. They were read from photos on the old site.
- Mentorship: the old page gave two lengths for the follow-up access after the sessions (8 weeks and three months), so the new page leaves the length out. Confirm it, and the entry requirements.
- Check that the Summit Luxury Goods answer in the FAQ is still current.
- The Rolex and AP photos look like the brands' own marketing images. Replace them with Nate's own photos, or get permission to use them.
- Optionally, host three.js with the site instead of loading it from the CDN.

## Rules for the site's text

- Every text change follows `docs/05-copy-voice.md`.
- Payment details (bank wire, crypto, no cards) appear only in the FAQ.
