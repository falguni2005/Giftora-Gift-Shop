# Giftora – Backend-Integrated Implementation Plan

## Day 1 – Frontend foundation (WEB-059)
- Finalize business brief, sitemap, content outline and responsive wireframes.
- Implement three mandatory sections, semantic headings, mobile navigation and accessible form labels.

## Day 2 – Six features and backend integration
- Build product catalogue, Smart Gift Finder, Smart Search & Filters and Live Gift Customization.
- Implement Express REST API and SQLite schema for products, wishlist, reminders, enquiries and sample orders.
- Connect wishlist and occasion reminders to persistent database records using a browser visitor ID.
- Connect enquiry validation to POST `/api/enquiries`.
- Connect demo tracking to GET `/api/orders/:id`.

## Day 3 – Testing and publishing
- Install dependencies and run the Express server locally.
- Test API health, catalogue, wishlist add/remove/reload, reminder add/remove/reload, enquiry validation and demo order lookup.
- Test mobile and desktop widths, keyboard navigation, form feedback and no horizontal overflow.
- Publish source to GitHub. Deploy frontend and backend together to a Node.js-capable host; GitHub Pages alone cannot run Express or SQLite.
- Configure persistent disk/database storage and environment variables on the hosting platform.

## Acceptance checklist
- [ ] All WEB-059 mandatory sections and content are present.
- [ ] Enquiry form validates and saves valid entries to SQLite.
- [ ] Product catalogue loads from the API.
- [ ] Wishlist persists after browser refresh.
- [ ] Occasion reminders persist and support add/remove/countdown.
- [ ] Smart Gift Finder works with recipient, occasion and budget.
- [ ] Live customizer preview responds to all controls.
- [ ] Search, category filters and sorting work.
- [ ] GFT1024 returns demo tracking; unknown ID returns not found.
- [ ] Responsive and accessibility checks pass at 360px and 1280px.
- [ ] Deployment host supports Node.js and persistent SQLite storage.
