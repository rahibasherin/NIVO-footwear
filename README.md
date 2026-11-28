# NIVO Footwear Store

## Tech stack
- React + Vite
- React Router DOM
- Redux Toolkit + React Redux
- Tailwind CSS v4 (installed alongside the existing CSS; existing page styling is retained)
- Axios
- JSON Server
- lucide-react

## Setup

```bash
npm install
```

Start the mock REST API in terminal 1:

```bash
npm run server
```

The API runs at `http://localhost:3000` and reads/writes `db.json`.

Start Vite in terminal 2:

```bash
npm run dev
```

Open the local URL printed by Vite.

## Main features
- Product catalogue loaded from `db.json` into Redux.
- Cart and wishlist stored in JSON Server.
- Registration and login users stored in JSON Server.
- Orders saved to JSON Server, with order history and tracking page.
- Product detail pages at `/product/:productId`.
- Login-protected cart, wishlist, checkout, orders and order tracking.
- Navbar search suggestions (maximum five).
- Shared toast notifications.
- Home page category/trending sections and footer.

## Important demo note
This is a learning/demo storefront. JSON Server is not a production backend. Passwords are stored as plain text in `db.json`, and online payment is only a demo selection. Do not use real customer credentials or payment details. A production application needs secure server-side authentication, password hashing, authorization, validation and a real payment provider.
