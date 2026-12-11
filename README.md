# Giftora – Smart Personalized Gift Shop

Luxury cream-and-brown fictional gift shop website built with HTML, CSS, vanilla JavaScript, Node.js, Express and SQLite.

## Features
- WEB-059 mandatory three-section responsive business website
- Smart Gift Finder (rule-based recommendations)
- Live Gift Customization
- Wishlist (server-backed SQLite persistence)
- Smart Search & Filters
- Demo Order Tracking (`GFT1024`)
- Occasion Reminder (server-backed SQLite persistence and countdowns)
- Validated personalization enquiry form (saves to SQLite)

## Requirements
- Node.js 20 or later

## Start the website
```bash
npm install
npm start
```
Then visit http://localhost:3000. The server creates `data/giftora.sqlite` automatically.

For development with automatic restart: `npm run dev`.

## Backend
See `docs/backend-architecture.md` for the database schema and REST API. See `docs/implementation-plan.md` for the updated project plan.

## Important prototype limitations
- Products, prices and order `GFT1024` are fictional demo data.
- Smart Gift Finder uses rule-based logic; it is not an AI model.
- Wishlist and reminders are linked to a random browser visitor ID, not a registered user account.
- No payment processing, real courier integration, push notifications or email delivery is configured.
- Enquiries are saved in the local SQLite database; deploy with HTTPS, backups, access controls and a privacy policy before collecting real customer information.
- GitHub Pages can host static frontend files only; it cannot run this Express backend. Deploy the complete app to a Node.js hosting service with persistent storage.
