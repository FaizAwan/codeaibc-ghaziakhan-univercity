# Osteria Focarè — Restaurant Website

A warm, editorial single-page restaurant site: hero, tabbed menu, story, photo gallery, reservation form and visit info.

## Structure
- `index.html` — the whole site (one page, anchored sections)
- `css/style.css` — design system (tokens, components, responsive rules)
- `js/main.js` — mobile nav + scroll reveals
- `js/menu.js` — tabbed sample menu (edit the `menu` object)
- `js/reserve.js` — reservation form with validation, saves to localStorage

## Run
Open `index.html`, or use the studio preview / Publish. No build step needed.

## Adding real photos
Create an `images/` folder next to `index.html`, drop in your photos, then replace
each labelled `<svg>` placeholder with e.g.
`<img src="images/dining-room.jpg" alt="The dining room at Osteria Focarè" />`.
Keep the surrounding `figure` and `figcaption` so captions and layout stay.

## Notes
- Menu dishes, prices, hours and contact details are sample content — replace with your own.
- Reservations are a demo: they are saved only in the visitor's browser (localStorage).
  For real bookings, connect a backend (Node/Express, Flask or PHP + PostgreSQL).