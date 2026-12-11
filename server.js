const path = require("node:path");
const fs = require("node:fs");
const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const Database = require("better-sqlite3");
require("dotenv").config();

const app = express();
app.set("trust proxy", 1);
const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, "data");
fs.mkdirSync(DATA_DIR, { recursive: true });
const db = new Database(path.join(DATA_DIR, "giftora.sqlite"));
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: false, limit: "10kb" }));
app.use("/api", rateLimit({ windowMs: 60 * 1000, limit: 120, standardHeaders: true, legacyHeaders: false }));

// SQLite schema: all customer-entered data is stored locally in this app's database.
db.exec(`
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL,
  price INTEGER NOT NULL CHECK(price >= 0), category TEXT NOT NULL, tags TEXT NOT NULL,
  image TEXT NOT NULL DEFAULT 'assets/images/fallback-gift.jpg'
);
CREATE TABLE IF NOT EXISTS wishlists (
  visitor_id TEXT NOT NULL, product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, PRIMARY KEY(visitor_id, product_id)
);
CREATE TABLE IF NOT EXISTS reminders (
  id INTEGER PRIMARY KEY AUTOINCREMENT, visitor_id TEXT NOT NULL,
  label TEXT NOT NULL, date TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(visitor_id, label, date)
);
CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT, full_name TEXT NOT NULL, email TEXT NOT NULL,
  phone TEXT NOT NULL, gift_category TEXT NOT NULL, occasion TEXT NOT NULL,
  budget TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY, status TEXT NOT NULL, steps TEXT NOT NULL,
  is_demo INTEGER NOT NULL DEFAULT 1
);
`);

const productCols = db.prepare("PRAGMA table_info(products)").all().map(c => c.name);
if (!productCols.includes("image")) {
  db.exec("ALTER TABLE products ADD COLUMN image TEXT NOT NULL DEFAULT 'assets/images/fallback-gift.jpg'");
}

const seedProducts = [
  ["birthday-box","Birthday Surprise Box","Flowers, treats and a little birthday magic.",999,"Birthday",JSON.stringify(["Friend","Family","Anyone"]),"assets/images/birthday-hamper.jpg"],
  ["anniversary-hamper","Anniversary Hamper","A thoughtful bundle for your favourite two.",1499,"Anniversary",JSON.stringify(["Partner","Family"]),"assets/images/anniversary-gift.jpg"],
  ["chocolate-bouquet","Artisan Truffle & Floral Box","Velvety handmade pralines paired with fresh blooms.",1199,"Chocolate & Flowers",JSON.stringify(["Partner","Friend","Family","Anyone"]),"assets/images/chocolate-flower-bouquet.jpg"],
  ["teddy-cuddle-set","Cuddle Bear Keepsake","Plush honey-brown teddy bear wrapped with a heartfelt card.",799,"Teddy & Plush",JSON.stringify(["Partner","Friend","Family","Anyone"]),"assets/images/teddy-soft-toy.jpg"],
  ["perfume-beauty-set","Oud & Velvet Beauty Set","Signature eau de parfum with botanical skincare minis.",1899,"Perfumes & Beauty",JSON.stringify(["Partner","Friend","Family"]),"assets/images/perfume-beauty-set.jpg"],
  ["watch-accessory-set","Heritage Leather Timepiece","Classic silver-dial watch on supple stitched leather.",2499,"Watches & Accessories",JSON.stringify(["Partner","Family","Colleague"]),"assets/images/watch-accessories.jpg"],
  ["photo-frame","Personalized Photo Frame","Keep a favourite memory close.",599,"Thank You",JSON.stringify(["Partner","Friend","Family","Anyone"]),"assets/images/photo-frame.jpg"],
  ["luxury-hamper","Signature Luxury Hamper","Tiered presentation boxes dressed in satin ribbon.",2299,"Luxury Hampers",JSON.stringify(["Partner","Family","Colleague","Anyone"]),"assets/images/luxury-gift-box.jpg"],
  ["wedding-keepsake","Bridal Keepsake Trunk","Curated champagne-toned keepsakes for newlyweds.",2999,"Wedding",JSON.stringify(["Partner","Friend","Family"]),"assets/images/wedding-gift.jpg"],
  ["corporate-box","Corporate Gift Box","A polished thank-you for teams and clients.",1999,"Corporate",JSON.stringify(["Colleague","Anyone"]),"assets/images/corporate-gift.jpg"],
  ["mens-signature-set","Gentleman's Signature Edit","Curated leather watch pouch, cologne and pocket journal.",2199,"Men's & Women's",JSON.stringify(["Partner","Friend","Family","Colleague"]),"assets/images/mens-gift-collection.jpg"],
  ["womens-elegance-set","Rose Gold Jewellery Edit","Delicate rose-gold pendant presented in a keepsake box.",1799,"Men's & Women's",JSON.stringify(["Partner","Friend","Family"]),"assets/images/womens-gift-collection.jpg"],
  ["festival-diya-hamper","Festive Diya & Mithai Box","Handcrafted clay diyas, marigold accents and festive sweets.",1299,"Festival",JSON.stringify(["Family","Friend","Colleague","Anyone"]),"assets/images/festival-gift.jpg"]
];
const upsertProduct = db.prepare(`INSERT INTO products (id,name,description,price,category,tags,image)
  VALUES (?,?,?,?,?,?,?)
  ON CONFLICT(id) DO UPDATE SET image=excluded.image`);
const seed = db.transaction(() => seedProducts.forEach(row => upsertProduct.run(...row)));
seed();
const orderCols = db.prepare("PRAGMA table_info(orders)").all().map(c => c.name);
if (!orderCols.includes("details")) {
  db.exec("ALTER TABLE orders ADD COLUMN details TEXT NOT NULL DEFAULT '{}'");
}
if (!orderCols.includes("visitor_id")) {
  db.exec("ALTER TABLE orders ADD COLUMN visitor_id TEXT NOT NULL DEFAULT ''");
}
if (!orderCols.includes("auto_progress")) {
  db.exec("ALTER TABLE orders ADD COLUMN auto_progress INTEGER NOT NULL DEFAULT 0");
}
if (!orderCols.includes("started_at")) {
  db.exec("ALTER TABLE orders ADD COLUMN started_at INTEGER NOT NULL DEFAULT 0");
}
if (!orderCols.includes("created_at")) {
  db.exec("ALTER TABLE orders ADD COLUMN created_at TEXT NOT NULL DEFAULT ''");
}

const LIVE_STAGE_INTERVAL_MS = 4500;
const STAGE_DEFINITIONS = [
  { label: "Order Placed", location: "Giftora Online Atelier", note: "Demo order received and logged." },
  { label: "Order Confirmed", location: "Giftora Studio Desk", note: "Gift items and card note verified." },
  { label: "Gift Being Prepared", location: "Giftora Wrapping Studio", note: "Artisan curation and custom message calligraphed." },
  { label: "Packed Successfully", location: "Giftora Atelier Warehouse", note: "Sealed with satin ribbon & signature wax stamp." },
  { label: "Shipped", location: "Central Transit Hub", note: "Dispatched from warehouse to regional demo hub." },
  { label: "Out for Delivery", location: "Local Dispatch Route", note: "With demo courier partner for final handoff." },
  { label: "Delivered", location: "Destination Zone (Demo)", note: "Signed and delivered with love." }
];

function formatClock(ms) {
  return new Date(ms).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function buildOrderStages(completedCount, baseDateLabel, startTimeMs = 0) {
  const times = ["09:15 AM", "09:40 AM", "11:05 AM", "01:20 PM", "03:45 PM", "05:10 PM", "05:55 PM"];
  return STAGE_DEFINITIONS.map((def, idx) => ({
    label: def.label,
    complete: idx < completedCount,
    time: idx < completedCount
      ? (startTimeMs ? `Today · ${formatClock(startTimeMs + idx * LIVE_STAGE_INTERVAL_MS)}` : `${baseDateLabel} · ${times[idx]}`)
      : "Pending live update",
    location: def.location,
    note: def.note
  }));
}

const seedOrders = [
  {
    id: "GFT1024",
    status: "Out for Delivery",
    steps: buildOrderStages(6, "11 Dec"),
    details: {
      productId: "birthday-box",
      productName: "Birthday Surprise Box",
      productImage: "assets/images/birthday-hamper.jpg",
      amount: 999,
      wrapStyle: "Cream Kraft · Satin Gold Ribbon · ♡ Wax Seal",
      recipientAlias: "Aditi S. (Demo Recipient)",
      orderDate: "10 Dec 2026",
      estimatedDelivery: "11 Dec 2026 · 06:00 PM (Demo)",
      etaMinutes: 25,
      courierName: "Aarav Mehta (Demo Courier #GFT-07)",
      courierPhone: "+91 90000 00104 (Fictional)",
      originHub: "Giftora Atelier Warehouse",
      transitHub: "Central Transit Hub",
      destinationZone: "Indiranagar Demo Zone"
    }
  },
  {
    id: "GFT2048",
    status: "Gift Being Prepared",
    steps: buildOrderStages(3, "11 Dec"),
    details: {
      productId: "anniversary-hamper",
      productName: "Anniversary Hamper",
      productImage: "assets/images/anniversary-gift.jpg",
      amount: 1499,
      wrapStyle: "Blush Rose Wrap · Velvet Brown Ribbon · ✦ Seal",
      recipientAlias: "Rohan & Meera (Demo Recipient)",
      orderDate: "11 Dec 2026",
      estimatedDelivery: "12 Dec 2026 · 02:30 PM (Demo)",
      etaMinutes: 55,
      courierName: "Kavya Nair (Demo Courier #GFT-12)",
      courierPhone: "+91 90000 00208 (Fictional)",
      originHub: "Giftora Atelier Warehouse",
      transitHub: "South City Demo Hub",
      destinationZone: "Bandra Demo Zone"
    }
  },
  {
    id: "GFT3096",
    status: "Order Confirmed",
    steps: buildOrderStages(2, "11 Dec"),
    details: {
      productId: "luxury-hamper",
      productName: "Signature Luxury Hamper",
      productImage: "assets/images/luxury-gift-box.jpg",
      amount: 2299,
      wrapStyle: "Sage Linen · Champagne Gold Ribbon · G Seal",
      recipientAlias: "Vikram K. (Demo Recipient)",
      orderDate: "11 Dec 2026",
      estimatedDelivery: "13 Dec 2026 · 11:00 AM (Demo)",
      etaMinutes: 75,
      courierName: "Dev Patel (Demo Courier #GFT-19)",
      courierPhone: "+91 90000 00319 (Fictional)",
      originHub: "Giftora Atelier Warehouse",
      transitHub: "Metro Express Hub (Demo)",
      destinationZone: "Connaught Demo Zone"
    }
  }
];

const upsertOrder = db.prepare(`INSERT INTO orders (id,status,steps,details,is_demo) VALUES (?,?,?,?,1)
  ON CONFLICT(id) DO UPDATE SET status=excluded.status, steps=excluded.steps, details=excluded.details`);
const seedOrdersTx = db.transaction(() => {
  seedOrders.forEach(o => upsertOrder.run(o.id, o.status, JSON.stringify(o.steps), JSON.stringify(o.details)));
});
seedOrdersTx();

const visitorPattern = /^[a-zA-Z0-9-]{8,80}$/;
function getVisitor(req) {
  const id = String(req.get("x-visitor-id") || "");
  return visitorPattern.test(id) ? id : null;
}
function requireVisitor(req, res, next) {
  const id = getVisitor(req);
  if (!id) return res.status(400).json({ error: "A valid browser visitor ID is required." });
  req.visitorId = id;
  next();
}
function cleanText(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const d = new Date(Date.UTC(year, month - 1, day));
  return d.getUTCFullYear() === year && d.getUTCMonth() === month - 1 && d.getUTCDate() === day;
}
function visitorLocalToday(req) {
  const rawOffset = Number(req.get("x-timezone-offset"));
  const offset = Number.isFinite(rawOffset) && Math.abs(rawOffset) <= 840 ? rawOffset : 0;
  return new Date(Date.now() - offset * 60000).toISOString().slice(0, 10);
}

app.get("/api/health", (req,res) => res.json({ status: "ok", service: "Giftora API" }));
app.get("/api/products", (req,res) => {
  const rows = db.prepare("SELECT id,name,description,price,category,tags,image FROM products ORDER BY price").all();
  res.json(rows.map(p => ({ ...p, tags: JSON.parse(p.tags) })));
});

app.get("/api/wishlist", requireVisitor, (req,res) => {
  const rows = db.prepare(`SELECT p.id,p.name,p.description,p.price,p.category,p.tags,p.image
    FROM wishlists w JOIN products p ON p.id=w.product_id WHERE w.visitor_id=? ORDER BY w.created_at DESC`).all(req.visitorId);
  res.json(rows.map(p => ({ ...p, tags: JSON.parse(p.tags) })));
});
app.post("/api/wishlist", requireVisitor, (req,res) => {
  const productId = cleanText(req.body.productId, 80);
  if (!db.prepare("SELECT id FROM products WHERE id=?").get(productId)) return res.status(404).json({ error: "Gift not found." });
  db.prepare("INSERT OR IGNORE INTO wishlists(visitor_id,product_id) VALUES(?,?)").run(req.visitorId, productId);
  res.status(201).json({ message: "Gift saved to wishlist." });
});
app.delete("/api/wishlist/:productId", requireVisitor, (req,res) => {
  db.prepare("DELETE FROM wishlists WHERE visitor_id=? AND product_id=?").run(req.visitorId, cleanText(req.params.productId,80));
  res.json({ message: "Gift removed from wishlist." });
});

app.get("/api/reminders", requireVisitor, (req,res) => {
  const rows = db.prepare("SELECT id,label,date FROM reminders WHERE visitor_id=? ORDER BY date ASC").all(req.visitorId);
  res.json(rows);
});
app.post("/api/reminders", requireVisitor, (req,res) => {
  const label = cleanText(req.body.label, 70);
  const date = cleanText(req.body.date, 10);
  if (label.length < 2 || !validDate(date)) return res.status(400).json({ error: "Enter a valid occasion name and date." });
  if (date < visitorLocalToday(req)) return res.status(400).json({ error: "Choose today or a future date." });
  try {
    const result = db.prepare("INSERT INTO reminders(visitor_id,label,date) VALUES(?,?,?)").run(req.visitorId,label,date);
    res.status(201).json({ id: String(result.lastInsertRowid), label, date });
  } catch (error) {
    if (String(error.code).startsWith("SQLITE_CONSTRAINT")) return res.status(409).json({ error: "That reminder already exists." });
    throw error;
  }
});
app.delete("/api/reminders/:id", requireVisitor, (req,res) => {
  const id = Number(req.params.id);
  if (!Number.isSafeInteger(id)) return res.status(400).json({ error: "Invalid reminder ID." });
  db.prepare("DELETE FROM reminders WHERE id=? AND visitor_id=?").run(id,req.visitorId);
  res.json({ message: "Reminder removed." });
});

const enquiryLimiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false, message: { error: "Too many enquiries. Please try again later." } });
app.post("/api/enquiries", enquiryLimiter, (req,res) => {
  const body = req.body || {};
  const data = {
    full_name: cleanText(body.fullName, 80), email: cleanText(body.email, 120).toLowerCase(),
    phone: cleanText(body.phone, 15), gift_category: cleanText(body.giftCategory, 40),
    occasion: cleanText(body.occasion, 40), budget: cleanText(body.budget, 40),
    message: cleanText(body.message, 1000)
  };
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
  const phoneOk = /^[6-9]\d{9}$/.test(data.phone);
  if (data.full_name.length < 2 || !emailOk || !phoneOk || !data.gift_category || !data.occasion || !data.budget || data.message.length < 5) {
    return res.status(400).json({ error: "Please provide valid details in all required fields." });
  }
  const result = db.prepare(`INSERT INTO enquiries(full_name,email,phone,gift_category,occasion,budget,message)
    VALUES(@full_name,@email,@phone,@gift_category,@occasion,@budget,@message)`).run(data);
  res.status(201).json({ message: "Your enquiry has been received by the Giftora demo server.", enquiryId: result.lastInsertRowid });
});

function syncRealTimeOrder(row) {
  const steps = JSON.parse(row.steps || "[]");
  const details = JSON.parse(row.details || "{}");
  let status = row.status;

  if (row.auto_progress === 1 && row.started_at > 0) {
    const elapsed = Math.max(0, Date.now() - row.started_at);
    const targetDone = Math.min(steps.length, 1 + Math.floor(elapsed / LIVE_STAGE_INTERVAL_MS));
    let changed = false;
    for (let i = 0; i < targetDone; i++) {
      if (!steps[i].complete) {
        steps[i].complete = true;
        steps[i].time = `Today · ${formatClock(row.started_at + i * LIVE_STAGE_INTERVAL_MS)}`;
        status = steps[i].label;
        changed = true;
      }
    }
    const remaining = steps.length - targetDone;
    details.etaSeconds = remaining === 0 ? 0 : remaining * 320;
    if (changed) {
      db.prepare("UPDATE orders SET status=?, steps=?, details=? WHERE id=?")
        .run(status, JSON.stringify(steps), JSON.stringify(details), row.id);
    }
  }

  return {
    id: row.id,
    status,
    steps,
    details,
    autoProgress: Boolean(row.auto_progress),
    startedAt: row.started_at || 0,
    demo: Boolean(row.is_demo)
  };
}

app.get("/api/orders", (req, res) => {
  const vid = getVisitor(req);
  if (!vid) return res.json([]);
  const rows = db.prepare("SELECT id,status,steps,details,visitor_id,auto_progress,started_at,is_demo FROM orders WHERE visitor_id=? ORDER BY started_at DESC LIMIT 8").all(vid);
  res.json(rows.map(syncRealTimeOrder));
});

app.post("/api/orders", requireVisitor, (req, res) => {
  const body = req.body || {};
  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (!rawItems.length || rawItems.length > 20) {
    return res.status(400).json({ error: "Your gift bag is empty. Add a gift before placing a demo order." });
  }

  const getProd = db.prepare("SELECT id,name,price,image FROM products WHERE id=?");
  const resolved = [];
  let totalAmount = 0;
  let totalQty = 0;

  for (const entry of rawItems) {
    const pid = cleanText(entry && entry.id, 80);
    const qty = Math.min(10, Math.max(1, Number(entry && entry.qty) || 1));
    const prod = getProd.get(pid);
    if (!prod) return res.status(404).json({ error: `Gift "${pid}" was not found.` });
    resolved.push({ id: prod.id, name: prod.name, price: prod.price, image: prod.image, qty });
    totalAmount += prod.price * qty;
    totalQty += qty;
  }

  let orderId = "";
  const existsStmt = db.prepare("SELECT id FROM orders WHERE id=?");
  for (let attempt = 0; attempt < 15; attempt++) {
    const candidate = "GFT" + Math.floor(4000 + Math.random() * 5999);
    if (!existsStmt.get(candidate)) {
      orderId = candidate;
      break;
    }
  }
  if (!orderId) orderId = "GFT" + String(Date.now()).slice(-6);

  const nowMs = Date.now();
  const recipient = cleanText(body.recipientName, 60) || "Someone Special (Demo Recipient)";
  const wrapStyle = cleanText(body.wrapStyle, 100) || (totalAmount >= 1500 ? "Complimentary Signature Ribbon & Wax Seal" : "Cream Kraft · Satin Gold Ribbon");
  const giftNote = cleanText(body.giftNote, 160);
  const primary = resolved[0];
  const itemSummary = resolved.length === 1
    ? (primary.qty > 1 ? `${primary.qty}x ${primary.name}` : primary.name)
    : `${primary.name} + ${resolved.length - 1} more gift${resolved.length - 1 === 1 ? "" : "s"}`;

  const couriers = [
    ["Aarav Mehta (Demo Courier #GFT-07)", "+91 90000 00104 (Fictional)"],
    ["Kavya Nair (Demo Courier #GFT-12)", "+91 90000 00208 (Fictional)"],
    ["Dev Patel (Demo Courier #GFT-19)", "+91 90000 00319 (Fictional)"]
  ];
  const [courierName, courierPhone] = couriers[Math.floor(Math.random() * couriers.length)];

  const todayLabel = new Date(nowMs).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const steps = buildOrderStages(1, todayLabel, nowMs);
  const details = {
    productId: primary.id,
    productName: itemSummary,
    productImage: primary.image || "assets/images/fallback-gift.jpg",
    items: resolved,
    totalQty,
    amount: totalAmount,
    wrapStyle,
    giftNote,
    recipientAlias: recipient,
    orderDate: todayLabel,
    estimatedDelivery: "Today · Live Demo Schedule",
    etaMinutes: 32,
    etaSeconds: 6 * 320,
    courierName,
    courierPhone,
    originHub: "Giftora Atelier Warehouse",
    transitHub: "Central Transit Hub (Demo)",
    destinationZone: "Local Demo Zone"
  };

  db.prepare(`INSERT INTO orders (id,status,steps,details,visitor_id,auto_progress,started_at,created_at,is_demo)
    VALUES (?,?,?,?,?,?,?,?,1)`)
    .run(orderId, steps[0].label, JSON.stringify(steps), JSON.stringify(details), req.visitorId, 1, nowMs, new Date(nowMs).toISOString());

  res.status(201).json({
    id: orderId,
    status: steps[0].label,
    steps,
    details,
    autoProgress: true,
    startedAt: nowMs,
    demo: true
  });
});

app.get("/api/orders/:id", (req,res) => {
  const id = cleanText(req.params.id, 30).toUpperCase();
  if (!/^[A-Z0-9-]{4,20}$/.test(id)) {
    return res.status(400).json({ error: "Enter a valid Order ID (4–20 letters/numbers, e.g. GFT1024)." });
  }
  const order = db.prepare("SELECT id,status,steps,details,visitor_id,auto_progress,started_at,is_demo FROM orders WHERE id=?").get(id);
  if (!order) {
    return res.status(404).json({ error: "Demo order not found. Try sample IDs: GFT1024, GFT2048, or GFT3096." });
  }
  res.json(syncRealTimeOrder(order));
});

app.post("/api/orders/:id/advance", (req, res) => {
  const id = cleanText(req.params.id, 30).toUpperCase();
  const row = db.prepare("SELECT id,status,steps,details,visitor_id,auto_progress,started_at,is_demo FROM orders WHERE id=?").get(id);
  if (!row) return res.status(404).json({ error: "Demo order not found." });

  const synced = syncRealTimeOrder(row);
  const nextIdx = synced.steps.findIndex(s => !s.complete);
  if (nextIdx !== -1) {
    synced.steps[nextIdx].complete = true;
    synced.steps[nextIdx].time = `Today · ${formatClock(Date.now())}`;
    synced.status = synced.steps[nextIdx].label;
    const remaining = synced.steps.length - (nextIdx + 1);
    synced.details.etaSeconds = remaining === 0 ? 0 : remaining * 320;
    const shiftedStart = row.auto_progress === 1 ? Date.now() - nextIdx * LIVE_STAGE_INTERVAL_MS : row.started_at;
    db.prepare("UPDATE orders SET status=?, steps=?, details=?, started_at=? WHERE id=?")
      .run(synced.status, JSON.stringify(synced.steps), JSON.stringify(synced.details), shiftedStart, id);
    synced.startedAt = shiftedStart;
  }
  res.json(synced);
});

app.post("/api/orders/:id/reset", (req, res) => {
  const id = cleanText(req.params.id, 30).toUpperCase();
  const row = db.prepare("SELECT id,status,steps,details,visitor_id,auto_progress,started_at,is_demo FROM orders WHERE id=?").get(id);
  if (!row) return res.status(404).json({ error: "Demo order not found." });

  const seeded = seedOrders.find(o => o.id === id);
  if (seeded) {
    db.prepare("UPDATE orders SET status=?, steps=?, details=?, auto_progress=0, started_at=0 WHERE id=?")
      .run(seeded.status, JSON.stringify(seeded.steps), JSON.stringify(seeded.details), id);
    return res.json({ id: seeded.id, status: seeded.status, steps: seeded.steps, details: seeded.details, autoProgress: false, startedAt: 0, demo: true });
  }

  const nowMs = Date.now();
  const todayLabel = new Date(nowMs).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const freshSteps = buildOrderStages(1, todayLabel, nowMs);
  const details = JSON.parse(row.details || "{}");
  details.etaSeconds = 6 * 320;
  db.prepare("UPDATE orders SET status=?, steps=?, details=?, auto_progress=1, started_at=? WHERE id=?")
    .run(freshSteps[0].label, JSON.stringify(freshSteps), JSON.stringify(details), nowMs, id);
  res.json({ id, status: freshSteps[0].label, steps: freshSteps, details, autoProgress: true, startedAt: nowMs, demo: true });
});

app.use(express.static(__dirname, { extensions: ["html"] }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});
app.listen(PORT, () => console.log(`Giftora is running at http://localhost:${PORT}`));
