# Giftora Backend Architecture

## Stack
- Node.js 20+ runtime
- Express.js REST API
- SQLite database through better-sqlite3
- Helmet security headers, JSON body size limit and API rate limiting
- Vanilla JavaScript fetch() calls from the existing frontend

## Data model
- `products`: seeded fictional catalogue
- `wishlists`: browser visitor ID + product ID; unique per visitor/product
- `reminders`: browser visitor ID, occasion label and date; duplicate entries prevented
- `enquiries`: validated customer enquiry fields and created timestamp
- `orders`: fictional order tracking record (`GFT1024`)

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check
| GET | `/api/products` | Read product catalogue
| GET | `/api/wishlist` | Read current browser's saved gifts
| POST | `/api/wishlist` | Save a gift (`productId`)
| DELETE | `/api/wishlist/:productId` | Remove a saved gift
| GET | `/api/reminders` | List current browser's reminders
| POST | `/api/reminders` | Add reminder (`label`, `date`)
| DELETE | `/api/reminders/:id` | Remove reminder
| POST | `/api/enquiries` | Validate and save enquiry
| GET | `/api/orders/:id` | Retrieve demo tracking information

## Visitor identity
The prototype creates a random browser visitor identifier and sends it in the `X-Visitor-ID` header. This keeps wishlist and reminder data separate between browsers without implementing account login. It is a demo identity mechanism, not authentication.

## Run locally
1. Install Node.js 20 or later.
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env` if you want to customize the port.
5. Run `npm start`.
6. Open `http://localhost:3000`.

SQLite database is created automatically at `data/giftora.sqlite`. It is excluded from Git by `.gitignore`.

## Production considerations
Before accepting real customer data, add account authentication and authorization, CSRF protection if cookie sessions are introduced, HTTPS, database backups, retention/deletion policy, privacy notice and consent, transactional email provider, monitoring, and a managed database. Do not expose the SQLite file or secrets publicly. The visitor ID is not a secure user account.
