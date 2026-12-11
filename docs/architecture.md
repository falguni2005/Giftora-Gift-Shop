# Giftora – Final Full-Stack Architecture

## Frontend
- HTML5 semantic structure, CSS3 responsive luxury cream/brown design, vanilla JavaScript ES6.
- Three WEB-059 sections: Home, Our Gifts, Personalization & Contact.
- Six additions: Smart Gift Finder, Live Gift Customization, Wishlist, Smart Search & Filters, Demo Order Tracking and Occasion Reminder.

## Backend
- Node.js 20+ with Express REST API.
- SQLite database via better-sqlite3.
- Browser fetch requests call same-origin `/api` endpoints.
- Helmet security headers, bounded request bodies and rate limits.

## Data flow
- Product catalogue is seeded into SQLite and loaded through `GET /api/products`.
- Wishlist uses `GET/POST/DELETE /api/wishlist` and is associated with a browser visitor ID.
- Occasion reminders use `GET/POST/DELETE /api/reminders` and persist in SQLite.
- Enquiry form validates client-side and server-side, then saves through `POST /api/enquiries`.
- Demo order tracking calls `GET /api/orders/:id`; `GFT1024` is fictional seed data.
- Smart Gift Finder remains rule-based client-side matching.
- Live Gift Customization remains an interactive client-side preview; it does not create a paid order.
- Search, filters and sorting operate on the catalogue returned by the backend.

## Database tables
`products`, `wishlists`, `reminders`, `enquiries`, `orders`. See `backend-architecture.md` for fields and endpoints.

## Privacy and security notes
The visitor ID separates demo browser data but is not login or authentication. Do not treat it as proof of identity. Before real use, add authentication/authorization, HTTPS, database backups, privacy and retention controls, spam protection and appropriate hosting. No payment, real courier, email or push-notification integration is included.

## Deployment
GitHub is used for source-code version control. GitHub Pages cannot execute the Express server or host a writable SQLite database. Deploy the full-stack app to a Node.js host with persistent disk/database storage.
