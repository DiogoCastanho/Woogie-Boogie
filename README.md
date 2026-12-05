# Woogie Boogie Video Club — Phase 1 (static part)

Blockbuster Project · Web Programming 2026/2027
Authors: Diogo Castanho (no. XXXXX) and Afonso Costa (no. XXXXX)

## How to run

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Structure

```
app.js            Express server that serves the www folder
package.json      dependencies (express)
config/           database configuration (Phase 2)
models/           business logic for each REST resource (Phase 2)
routes/           REST API endpoints (Phase 2)
www/
  *.html          11 pages (see list below)
  images/         favicon and images
  scripts/        menu.js (mobile menu, documented with JSDoc)
  styles/         global.css (everything shared by more than one page)
    pages/        one stylesheet per page (index.css, catalog.css, …)
```

## Pages

| File                   | Figma page                                                                  |
| ---------------------- | --------------------------------------------------------------------------- |
| index.html             | Home (showcase, new arrivals, manager's pick, auction, member card, VCR)    |
| catalog.html           | Catalog (filters, genres, shelves of tape spines)                           |
| movie.html             | Movie (tech specs, availability, rent/book)                                 |
| counter.html           | Counter (booking slip)                                                      |
| booking-confirmed.html | Booking confirmed (receipt)                                                 |
| auction.html           | Auction                                                                     |
| member-card.html       | Member card (request + my rentals)                                          |
| login.html             | Log in                                                                      |
| request-card.html      | Request member card                                                         |
| reset-password.html    | Reset password                                                              |
| team.html              | The team                                                                    |

## Phase 1 notes

- Semantic HTML and hand-written CSS (no Bootstrap, React, jQuery or TypeScript).
- Responsive: desktop (1440) and mobile (390) layouts, as in the mockups.
- JavaScript only for the mobile menu; it does not use `innerHTML` or `innerText`.
- Forms use native HTML validation (`required`, `pattern`, `type="email"`) and navigate to the next page in the flow.
- Fonts: Google Fonts (Archivo Black, DM Sans, Space Mono, Permanent Marker and the tape-spine fonts).
- In Phase 2 the catalog, each movie page and bookings will be generated through the DOM from the REST API (Node.js + Express + MySQL).
