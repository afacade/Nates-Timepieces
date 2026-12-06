# Nate's Timepieces

The redesign of natestimepieces.com. It's a static site with no build step.

## Pages

- `index.html` is the home page: layout G, Assembly. A 3D chronograph puts itself together as you scroll, then shows the visitor's local time.
- `wh-d-overture.html`, `wh-e-plinth.html` and `wh-f-chronicle.html` are the other three layouts, kept for comparison. `wh-g-assembly.html` is the same page as `index.html`. The strip at the top of each page links between them.

## Run it locally

```
python -m http.server 8000
```

Then open http://localhost:8000. Use a local server rather than opening the file directly, because the 3D watch is a JavaScript module and browsers won't load modules from a file.

## Files

- `flagship.css` and `flagship.js`: styles and behaviour shared by every layout.
- `assembly.js`: the 3D watch. It loads three.js 0.170 from the jsDelivr CDN.
- `renders/`: drawn watch images.
- `photos/`: the Rolex and AP photos.
- `docs/`: the inventory of the old site, the summary, the design directions, the design brief and the copy guide.

## Before it goes live

- The request form doesn't send anything yet. Connect it to a form service; the brief suggests Netlify Forms, Formspree or Basin.
- Links still marked `#` need their pages: FAQ, Terms, Privacy, Instagram, Submit your watch, Join the waitlist and The full archive.
- Remove the "Mockup" strip at the top of each page.
- The Rolex and AP photos look like the brands' own marketing images. Replace them with Nate's own photos, or get permission to use them.
- Optionally, host three.js with the site instead of loading it from the CDN.

## Rules for the site's text

- Every text change follows `docs/05-copy-voice.md`.
- Payment details (bank wire, crypto, no cards) appear only in the FAQ.
