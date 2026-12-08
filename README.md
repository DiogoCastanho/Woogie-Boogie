# Woogie Boogie Video Club — Phase 1 (static part)

Blockbuster Project · Web Programming 2026/2027
Authors: Diogo Castanho and Afonso Costa

## How to run

```bash
npm install
npm start
```

Open `http://localhost:3000`.

## Structure

```
app.js            Express server that serves the www folder
package.json      dependencies (express, lucide-static)
config/           database configuration (Phase 2)
models/           business logic for each REST resource (Phase 2)
routes/           REST API endpoints (Phase 2)
www/
  *.html          public pages (visitor)
  member/         member area (session started as the demo member)
  admin/          back office of the administrator
  staff/          back office of the employee
  images/         favicon and images
  scripts/        menu.js (mobile menu, documented with JSDoc)
  styles/
    global.css      everything shared by more than one page
    backoffice.css  layout of the back office (admin and staff)
    pages/          one stylesheet per page or group of pages
```

## Demo accounts (Phase 1, no authentication)

There is no authentication in Phase 1, so the pages are static:

- **Member:** the login form (`login.html`) always opens the member area as
  **Afonso Diogo**, member no. 0042 (`member/index.html`).
- **Back office:** the login page has two demo links, _Administrador_
  (`admin/index.html`, Diogo Castanho) and _Empregado_ (`staff/index.html`,
  Inês Duarte).

In Phase 2 the login will check the member number or email against the
database and redirect to the right area according to the user role.

## Pages

| File                            | Figma frame                         |
| ------------------------------- | ----------------------------------- |
| index.html                      | Home – Desktop / Mobile             |
| catalog.html                    | Catálogo                            |
| movie.html                      | Filme (visitante)                   |
| auction.html                    | Leilão                              |
| team.html                       | Equipa                              |
| login.html                      | Entrar                              |
| request-card.html               | Pedir cartão de sócio               |
| reset-password.html             | Recuperar palavra-passe             |
| member/index.html               | Home (sessão iniciada)              |
| member/catalog.html             | Catálogo (sessão iniciada)          |
| member/movie.html               | Filme (sessão iniciada)             |
| member/auction.html             | Leilão (sessão iniciada)            |
| member/team.html                | Equipa (sessão iniciada)            |
| member/counter.html             | Balcão                              |
| member/payment.html             | Pagamento                           |
| member/profile.html             | Perfil – Resumo                     |
| member/bookings.html            | Perfil – Reservas                   |
| member/invoices.html            | Perfil – Faturas                    |
| member/bids.html                | Perfil – Os meus lances             |
| member/account.html             | Perfil – Dados da conta             |
| admin/index.html                | Admin – Visão geral                 |
| admin/approvals.html            | Admin – Aprovações                  |
| admin/movies.html               | Admin – Filmes                      |
| admin/tapes.html                | Admin – Cassetes                    |
| admin/bookings.html             | Admin – Reservas                    |
| admin/auctions.html             | Admin – Leilões                     |
| admin/members.html              | Admin – Sócios                      |
| admin/team.html                 | Admin – Equipa                      |
| admin/billing.html              | Admin – Faturação                   |
| staff/index.html                | Empregado – Balcão                  |
| staff/pickups.html              | Empregado – Reservas do dia         |
| staff/returns.html              | Empregado – Devoluções              |
| staff/requests.html             | Empregado – Os meus pedidos         |
| staff/tapes.html                | Empregado – Cassetes                |

## Phase 1 notes

- Semantic HTML and hand-written CSS (no Bootstrap, React, jQuery or TypeScript).
- Responsive: desktop (1440) and mobile (390) layouts, as in the mockups.
  On mobile the tables turn into lists of cards and the catalog spines stand upright.
- The navigation bar (site) and the side menu / top bar (back office) stay fixed
  while the page scrolls.
- JavaScript only for the mobile menu of the site; it does not use `innerHTML`
  or `innerText`. The account menu, the back office drawer and the profile menu
  on mobile use the native `<details>` element, so they work without JavaScript.
- Forms use native HTML validation (`required`, `pattern`, `type="email"`,
  `type="number"` for the rental days) and navigate to the next page in the flow.
- What stays for Phase 2 (JavaScript + REST API): recalculating totals when the
  number of days changes, filters, pop-ups (add movie, create auction, register
  tape, add team member), approving / rejecting movies and the success messages
  shown in the Figma prototype.
- Fonts: Google Fonts (Archivo Black, DM Sans, Space Mono, Permanent Marker and
  the tape-spine fonts). Icons: Lucide (`lucide-static`).
