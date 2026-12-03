# Fariba Fallah – website

A one-page, mobile-first website to link from Instagram. Visitors see photos, a short bio, the services grouped by
category (Brows, Lips, Eyes, Extras) with an explanation, photos and a price for each, a price list, how to book,
aftercare, and a floating **Book now** button that opens WhatsApp.

## What is in this folder

| Folder / file | What it is |
|---|---|
| `website.html` | Double-click it to open the site from this folder, exactly as it will look online (not published) |
| `index.html` | **The website** (Dark Luxe design, chosen on 22 Nov 2026), live at https://faribafallahpmu.github.io. This single file plus the `photos` folder is everything that is online. |
| `templates/` | The three original proposals (Ivory & Gold, Modern Minimal, Dark Luxe), kept for reference |
| `previews/` | Full-page screenshots: `index-mobile.png` and `index-desktop.png` are the site, the others are the old proposals |
| `photos/` | Web-sized copies of the two portraits used on the page (top and About) |
| `carousel/` | The carousel photos, one folder per service, `1.jpg`, `2.jpg` … (see `carousel/README.md`) |
| `Added from fariba/` | Your original photos as you gave them on 22 Nov 2026 (iPhone HEIC, PNG, JPG). Not published; the site uses the converted copies in `carousel/` and `photos/`. |
| `content-checklist.md` | What is still missing to finish the site |

Double-click `index.html` to open the site in your browser. Make the window narrow to see the phone version.

Design decisions so far: Lips first because lip blush is the most requested treatment; Dark Luxe colours and shapes; no buttons under the name at the top, only small text links to
the categories; every booking button is WhatsApp green and opens WhatsApp with a ready-made message; the cover-up
block asks for a photo first; location shown as "Dubai Media City" only.

## Where the content comes from

All texts, prices, aftercare steps and work photos come from the page you wrote earlier in a claude.ai chat
(artifact "Fariba Fallah PMU"), restyled in the Dark Luxe design. Only the "Powder brows" explanation was written here,
since the artifact listed it with a price but no description. Client reviews are still hidden until you provide some.

## Photos

- `photos/portrait.jpg` is the main photo at the top, `photos/about-1.jpg` the one in the About section.
- Every carousel photo was converted to a 960×1200 JPG (4:5 portrait) and the page shows all of them in that same
  frame (centre crop), so new photos of any shape look uniform too. Two photos were rotated upright and the
  nanoblading before/after collage was re-aligned.
- The carousels take their photos from `carousel/<service>/`, one folder per service, named `1.jpg`, `2.jpg`,
  `3.jpg` … and shown in that order. Add `8.jpg` to add a photo, upload a file with the same name to replace one,
  delete a file to remove one. The full rule is in `carousel/README.md` (also on GitHub when you open that folder).

## How the content works

At the bottom of `index.html` there is a block that starts with `EDIT YOUR CONTENT HERE`. It holds the WhatsApp
number, the Instagram handle, the highlights row, the reviews, the service categories in the order shown (each service with
its texts, its carousel folder, key points, price and WhatsApp message) and the price list. Changing a price or adding a service only needs
a change there.

## The site online

The site is live at **https://faribafallahpmu.github.io** (GitHub account `faribafallahPMU`, repository
`faribafallahPMU.github.io`, published by GitHub Pages from the `main` branch, HTTPS enforced). It was uploaded
through GitHub's website on 22 Nov 2026 from a logged-in Chrome; no key or password is stored on this Mac.

To update the site: change `index.html` or a photo here, then either upload the changed file again through
GitHub's website (Add file → Upload files, same name replaces the old one) or set up the one-time SSH key from
the command below so updates can be pushed directly from this folder.

The address `fariba.fallah` is not possible: a web address must end with a real extension such as `.com` or `.ae`.
A real domain such as `faribafallah.com` costs about 10–15 € per year and can be connected to the GitHub Pages
site later (Settings → Pages → Custom domain) without changing anything else.

One-time key setup (optional, run in the terminal, then add the printed line to GitHub → Settings → SSH and GPG keys):

```
mkdir -p ~/.ssh && chmod 700 ~/.ssh && ssh-keygen -t ed25519 -N "" -C "fariba-website" -f ~/.ssh/id_ed25519_github && printf '\nHost github.com\n  IdentityFile ~/.ssh/id_ed25519_github\n  IdentitiesOnly yes\n' >> ~/.ssh/config && ssh-keyscan -t ed25519 github.com >> ~/.ssh/known_hosts 2>/dev/null && cat ~/.ssh/id_ed25519_github.pub
```

## Special offer (banner + struck-through prices)

Everything about the offer lives in one place in `index.html`: `SITE.offer`. `on: true` shows the gold offer card above the
big title, a "Special offer" tag on each listed service, the old price struck through in red and the new price, in the
service block and in the price list; the WhatsApp messages of those services mention the offer price. To end the
offer, set `on: false` (or ask me): card, tags and old prices disappear together and the normal prices come
back. To change the offer, edit `title`, `now`, `was` (card wording), `book.msg` (the card's WhatsApp message) and
`items` (service id, price-list row name, old and new price).

## Security and privacy (checked 24 Nov 2026)

- The site is static: no forms, no login, no cookies, no database. Nothing to hack on the page itself; the only
  way to change it is the GitHub account, so keep two-factor authentication on that account.
- Public files contain no key, password, e-mail address, salon name or GPS coordinate; the only contact data is the
  WhatsApp number and the Instagram handle, on purpose.
- The photos online carry no camera, date or location metadata (they were re-exported before upload).
- The only outside service the page talks to is Google Fonts. Visit statistics (Umami or Google Analytics) load
  only when an ID is filled in `SITE.analytics` in `index.html`.
- Client photos: make sure every client whose face is visible agreed to appear on the site.
- `Added from fariba/`, `website.html` and this folder's working files are never uploaded.
