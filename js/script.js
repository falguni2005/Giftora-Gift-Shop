const FALLBACK_IMAGE = "assets/images/fallback-gift.jpg";

let products = [
  { id: "birthday-box", name: "Birthday Surprise Box", description: "Flowers, treats and a little birthday magic.", price: 999, category: "Birthday", tags: ["Friend", "Family", "Anyone"], image: "assets/images/birthday-hamper.jpg" },
  { id: "anniversary-hamper", name: "Anniversary Hamper", description: "A thoughtful bundle for your favourite two.", price: 1499, category: "Anniversary", tags: ["Partner", "Family"], image: "assets/images/anniversary-gift.jpg" },
  { id: "chocolate-bouquet", name: "Artisan Truffle & Floral Box", description: "Velvety handmade pralines paired with fresh blooms.", price: 1199, category: "Chocolate & Flowers", tags: ["Partner", "Friend", "Family", "Anyone"], image: "assets/images/chocolate-flower-bouquet.jpg" },
  { id: "teddy-cuddle-set", name: "Cuddle Bear Keepsake", description: "Plush honey-brown teddy bear wrapped with a heartfelt card.", price: 799, category: "Teddy & Plush", tags: ["Partner", "Friend", "Family", "Anyone"], image: "assets/images/teddy-soft-toy.jpg" },
  { id: "perfume-beauty-set", name: "Oud & Velvet Beauty Set", description: "Signature eau de parfum with botanical skincare minis.", price: 1899, category: "Perfumes & Beauty", tags: ["Partner", "Friend", "Family"], image: "assets/images/perfume-beauty-set.jpg" },
  { id: "watch-accessory-set", name: "Heritage Leather Timepiece", description: "Classic silver-dial watch on supple stitched leather.", price: 2499, category: "Watches & Accessories", tags: ["Partner", "Family", "Colleague"], image: "assets/images/watch-accessories.jpg" },
  { id: "photo-frame", name: "Personalized Photo Frame", description: "Keep a favourite memory close.", price: 599, category: "Thank You", tags: ["Partner", "Friend", "Family", "Anyone"], image: "assets/images/photo-frame.jpg" },
  { id: "luxury-hamper", name: "Signature Luxury Hamper", description: "Tiered presentation boxes dressed in satin ribbon.", price: 2299, category: "Luxury Hampers", tags: ["Partner", "Family", "Colleague", "Anyone"], image: "assets/images/luxury-gift-box.jpg" },
  { id: "wedding-keepsake", name: "Bridal Keepsake Trunk", description: "Curated champagne-toned keepsakes for newlyweds.", price: 2999, category: "Wedding", tags: ["Partner", "Friend", "Family"], image: "assets/images/wedding-gift.jpg" },
  { id: "corporate-box", name: "Corporate Gift Box", description: "A polished thank-you for teams and clients.", price: 1999, category: "Corporate", tags: ["Colleague", "Anyone"], image: "assets/images/corporate-gift.jpg" },
  { id: "mens-signature-set", name: "Gentleman's Signature Edit", description: "Curated leather watch pouch, cologne and pocket journal.", price: 2199, category: "Men's & Women's", tags: ["Partner", "Friend", "Family", "Colleague"], image: "assets/images/mens-gift-collection.jpg" },
  { id: "womens-elegance-set", name: "Rose Gold Jewellery Edit", description: "Delicate rose-gold pendant presented in a keepsake box.", price: 1799, category: "Men's & Women's", tags: ["Partner", "Friend", "Family"], image: "assets/images/womens-gift-collection.jpg" },
  { id: "festival-diya-hamper", name: "Festive Diya & Mithai Box", description: "Handcrafted clay diyas, marigold accents and festive sweets.", price: 1299, category: "Festival", tags: ["Family", "Friend", "Colleague", "Anyone"], image: "assets/images/festival-gift.jpg" }
];

const PRODUCT_DETAILS = {
  "birthday-box": {
    image: "assets/images/birthday-hamper.jpg",
    alt: "Festive birthday gift box wrapped in satin gold ribbon surrounded by heart confetti",
    contents: ["Mini dried-flower keepsake bouquet", "Small-batch Belgian cocoa truffles", "Vanilla & sandalwood soy candle", "Calligraphed wax-sealed greeting card"],
    lead: "Hand-wrapped to order · Demo dispatch in 24 hrs"
  },
  "anniversary-hamper": {
    image: "assets/images/anniversary-gift.jpg",
    alt: "Romantic bouquet of pink peony tulips tied with a cream ribbon in a glass vase",
    contents: ["Two artisan ceramic espresso cups", "Fresh blush floral arrangement", "Rosewater & cardamom tea blend", "Linen ribbon & personalized love note"],
    lead: "Complimentary wax seal · Demo dispatch in 24 hrs"
  },
  "chocolate-bouquet": {
    image: "assets/images/chocolate-flower-bouquet.jpg",
    alt: "Assorted luxury artisan chocolate pralines and hazelnut truffles arranged in a gold gift box",
    contents: ["16-piece handcrafted hazelnut & dark cocoa pralines", "Pressed rose & eucalyptus posy", "Gold-foiled tasting guide", "Custom gift message sleeve"],
    lead: "Chilled artisanal pack · Demo dispatch in 24 hrs"
  },
  "teddy-cuddle-set": {
    image: "assets/images/teddy-soft-toy.jpg",
    alt: "Soft honey-brown plush teddy bear sitting ready to be gifted",
    contents: ["Plush 14-inch honey-brown keepsake teddy", "Satin neck ribbon in cream or rose", "Cotton keepsake dust bag", "Wax-sealed greeting note"],
    lead: "Gift-wrapped plush · Demo dispatch in 24 hrs"
  },
  "perfume-beauty-set": {
    image: "assets/images/perfume-beauty-set.jpg",
    alt: "Luxury gold-topped perfume bottle displayed atop a cream leather presentation box",
    contents: ["50ml signature warm oud & amber eau de parfum", "Whipped shea botanical hand cream", "Cream vegan-leather keepsake box", "Monogrammed scent card"],
    lead: "Signature fragrance edit · Demo dispatch in 24 hrs"
  },
  "watch-accessory-set": {
    image: "assets/images/watch-accessories.jpg",
    alt: "Classic silver-dial wristwatch with stitched black leather strap",
    contents: ["Minimalist 40mm silver-dial wristwatch", "Supple stitched leather strap", "Microfiber polishing cloth", "Velvet-lined presentation case"],
    lead: "Protective travel case · Demo dispatch in 48 hrs"
  },
  "photo-frame": {
    image: "assets/images/photo-frame.jpg",
    alt: "Minimalist cream beaded tabletop photo frame beside a palm leaf in warm sunlight",
    contents: ["Cream beaded tabletop portrait frame", "Acid-free archival mat", "Custom engraved brass nameplate", "Protective velvet drawstring pouch"],
    lead: "Engraved to order · Demo dispatch in 48 hrs"
  },
  "luxury-hamper": {
    image: "assets/images/luxury-gift-box.jpg",
    alt: "Stacked luxury presentation gift boxes on a brass and glass table",
    contents: ["Four-tier signature keepsake boxes", "Artisan tea, scented candle & gourmet biscuits", "Hand-tied satin ribbon & brass charm", "Personal note on textured cotton stock"],
    lead: "Grand hamper curation · Demo dispatch in 48 hrs"
  },
  "wedding-keepsake": {
    image: "assets/images/wedding-gift.jpg",
    alt: "Bride and groom holding a romantic blush and cream wedding bouquet",
    contents: ["Pair of hand-blown champagne flutes", "Monogrammed linen keepsake napkins", "Ivory scented pillar candle", "Calligraphed wedding blessing card"],
    lead: "Heirloom presentation · Demo dispatch in 48 hrs"
  },
  "corporate-box": {
    image: "assets/images/corporate-gift.jpg",
    alt: "Minimalist wooden desk setup with open notebook, pencil, glasses and espresso cup",
    contents: ["Lay-flat linen hardbound desk notebook", "Weighted brass rollerball pen", "Single-origin pour-over coffee sachets", "Custom brand-toned ribbon & welcome card"],
    lead: "Bulk-ready curation · Demo dispatch in 48 hrs"
  },
  "mens-signature-set": {
    image: "assets/images/mens-gift-collection.jpg",
    alt: "Gentleman's leather watch case, classic wristwatch, cologne bottle and pocket notebook",
    contents: ["Pebbled leather travel watch pouch", "Warm cedar & bergamot cologne travel bottle", "Pocket hardbound journal", "Personalized monogram tag"],
    lead: "Men's luxury collection · Demo dispatch in 24 hrs"
  },
  "womens-elegance-set": {
    image: "assets/images/womens-gift-collection.jpg",
    alt: "Delicate rose gold pendant necklaces displayed on clean minimalist podiums",
    contents: ["Rose-gold plated pendant necklace", "Matching minimalist stud pair", "Suede-lined jewellery travel box", "Handwritten gift card"],
    lead: "Women's luxury collection · Demo dispatch in 24 hrs"
  },
  "festival-diya-hamper": {
    image: "assets/images/festival-gift.jpg",
    alt: "Traditional lit terracotta Diwali diya oil lamp beside vibrant yellow marigold blooms",
    contents: ["Handcrafted terracotta & brass diyas (set of 4)", "Roasted saffron almond & pistachio mithai", "Marigold & sandalwood incense cones", "Gold-embossed festive greeting card"],
    lead: "Festive celebration pack · Demo dispatch in 24 hrs"
  }
};

const CATEGORY_TILES = [
  { label: "Birthday Hampers", category: "Birthday", image: "assets/images/birthday-hamper.jpg", alt: "Birthday gift box with gold ribbon" },
  { label: "Anniversary", category: "Anniversary", image: "assets/images/anniversary-gift.jpg", alt: "Anniversary floral bouquet" },
  { label: "Chocolates & Bouquets", category: "Chocolate & Flowers", image: "assets/images/chocolate-flower-bouquet.jpg", alt: "Artisan chocolate truffles box" },
  { label: "Teddy & Soft Toys", category: "Teddy & Plush", image: "assets/images/teddy-soft-toy.jpg", alt: "Brown plush teddy bear gift" },
  { label: "Perfumes & Beauty", category: "Perfumes & Beauty", image: "assets/images/perfume-beauty-set.jpg", alt: "Luxury perfume bottle gift set" },
  { label: "Watches & Accessories", category: "Watches & Accessories", image: "assets/images/watch-accessories.jpg", alt: "Classic leather strap wristwatch" },
  { label: "Photo Frames", category: "Thank You", image: "assets/images/photo-frame.jpg", alt: "Personalized cream tabletop photo frame" },
  { label: "Luxury Hampers", category: "Luxury Hampers", image: "assets/images/luxury-gift-box.jpg", alt: "Stacked luxury presentation gift boxes" },
  { label: "Wedding Gifts", category: "Wedding", image: "assets/images/wedding-gift.jpg", alt: "Wedding bouquet keepsake" },
  { label: "Corporate Gifts", category: "Corporate", image: "assets/images/corporate-gift.jpg", alt: "Corporate desk gift notebook and coffee" },
  { label: "Men's & Women's", category: "Men's & Women's", image: "assets/images/mens-gift-collection.jpg", alt: "Men's watch pouch and cologne collection" },
  { label: "Festival Gifts", category: "Festival", image: "assets/images/festival-gift.jpg", alt: "Festive Diwali diya and marigold flowers" }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = value => "₹" + Number(value).toLocaleString("en-IN");
const prefersReducedMotion = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const API_BASE = "/api";
const VISITOR_KEY = "giftoraVisitorId";
const BAG_KEY = "giftoraBag";

function getProductImage(product) {
  return (product && product.image) || (PRODUCT_DETAILS[product?.id]?.image) || FALLBACK_IMAGE;
}

function getProductAlt(product) {
  return (PRODUCT_DETAILS[product?.id]?.alt) || `${product?.name || "Giftora gift"} photograph`;
}

function attachImageFallback(img) {
  img.addEventListener("error", () => {
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = "true";
      img.src = FALLBACK_IMAGE;
    }
  });
}

function createProductImg(src, alt, className, lazy = true) {
  const img = document.createElement("img");
  img.src = src || FALLBACK_IMAGE;
  img.alt = alt || "Giftora curated gift photograph";
  if (className) img.className = className;
  if (lazy) img.loading = "lazy";
  img.decoding = "async";
  attachImageFallback(img);
  return img;
}

function createVisitorId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
  return "visitor-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
}

let visitorId = localStorage.getItem(VISITOR_KEY);
if (!visitorId) {
  visitorId = createVisitorId();
  localStorage.setItem(VISITOR_KEY, visitorId);
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "X-Visitor-ID": visitorId,
      "X-Timezone-Offset": String(new Date().getTimezoneOffset()),
      ...(options.headers || {})
    }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "The server could not complete this request.");
  return data;
}

let backendAvailable = false;
let wishlist = JSON.parse(localStorage.getItem("giftoraWishlist") || "[]");
let bag = JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
let activeMatchMap = new Map();
let spotlightId = null;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function pulseButton(btn) {
  if (!btn) return;
  btn.classList.remove("pulse");
  void btn.offsetWidth;
  btn.classList.add("pulse");
}

// Lightweight Canvas Confetti for celebratory interactions
function launchConfetti(mode = "default") {
  if (prefersReducedMotion()) return;
  const canvas = $("#confettiCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const colors = mode === "gold"
    ? ["#e8c27a", "#c79a63", "#f8e6be", "#b38a5b", "#fff2d1"]
    : ["#b38a5b", "#4a3025", "#d9a0a0", "#9ca88c", "#f3d8a8"];
  const count = mode === "gold" ? 72 : 48;
  const pieces = Array.from({ length: count }, () => ({
    x: canvas.width * (0.2 + Math.random() * 0.6),
    y: canvas.height * (mode === "gold" ? 0.42 : 0.35),
    vx: (Math.random() - 0.5) * 11,
    vy: -Math.random() * 9 - 3,
    size: 5 + Math.random() * 6,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.25,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 1
  }));
  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.rot += p.vr;
      if (frame > 45) p.alpha = Math.max(0, p.alpha - 0.03);
      if (p.alpha > 0 && p.y < canvas.height + 20) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    });
    frame++;
    if (alive && frame < 110) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(tick);
}

// Scroll progress, active nav link highlighting & reveal animations
document.body.classList.add("js-ready");
function updateScrollChrome() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  $("#scrollProgress").style.transform = `scaleX(${ratio})`;

  const sections = ["home", "gifts", "personalize", "contact"];
  let current = "home";
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY + 140 >= el.offsetTop) current = id;
  });
  $$(".main-nav a").forEach(link => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${current}`);
  });
}
window.addEventListener("scroll", updateScrollChrome, { passive: true });
updateScrollChrome();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  $$(".reveal-on-scroll").forEach(el => observer.observe(el));
} else {
  $$(".reveal-on-scroll").forEach(el => el.classList.add("is-visible"));
}

// Accessible mobile navigation
const menuToggle = $(".menu-toggle");
const mainNav = $("#primary-navigation");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  mainNav.classList.toggle("is-open", open);
});
$$(".main-nav a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}));

// Interactive Hero Photography & Peek Reveal
const heroArt = $("#heroArt");
const heroUnboxBtn = $("#heroUnboxBtn");
const heroPhoto = $(".hero-photo");
if (heroPhoto) attachImageFallback(heroPhoto);
let heroHasCelebrated = false;

function toggleHeroUnbox() {
  const unboxed = heroArt.classList.toggle("is-unboxed");
  heroUnboxBtn.setAttribute("aria-pressed", String(unboxed));
  $("#heroUnboxText").textContent = unboxed ? "Hide hamper details" : "Peek inside hamper ✦";
  if (unboxed && !heroHasCelebrated) {
    heroHasCelebrated = true;
    launchConfetti();
  }
}

heroUnboxBtn.addEventListener("click", event => {
  event.stopPropagation();
  toggleHeroUnbox();
});
heroArt.addEventListener("click", toggleHeroUnbox);

// Category Showcase Tiles (12 visual categories)
function renderCategoryShowcase() {
  const container = $("#categoryShowcase");
  if (!container) return;
  container.replaceChildren();
  const activeCat = $("#categoryFilter").value;

  CATEGORY_TILES.forEach(tile => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "category-tile" + (activeCat === tile.category ? " is-active" : "");
    btn.setAttribute("aria-pressed", String(activeCat === tile.category));

    const img = createProductImg(tile.image, tile.alt, "", true);
    const label = document.createElement("span");
    label.className = "category-tile-label";
    label.textContent = tile.label;

    btn.append(img, label);
    btn.addEventListener("click", () => {
      const next = $("#categoryFilter").value === tile.category ? "all" : tile.category;
      $("#categoryFilter").value = next;
      spotlightId = null;
      applyFilters();
      $("#productGrid").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    container.append(btn);
  });
}

// Product rendering, search, category pills, quick view & sorting
function renderProducts(list) {
  const grid = $("#productGrid");
  grid.replaceChildren();
  $("#resultsCount").textContent = `${list.length} thoughtful pick${list.length === 1 ? "" : "s"} found.`;
  $("#emptyProducts").hidden = list.length !== 0;

  list.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card" + (spotlightId === product.id ? " is-spotlighted" : "");
    card.dataset.productId = product.id;

    const matchLabel = activeMatchMap.get(product.id);
    if (matchLabel) {
      const badge = document.createElement("span");
      badge.className = "match-badge";
      badge.textContent = matchLabel;
      card.append(badge);
    }

    const visual = document.createElement("div");
    visual.className = "product-visual";
    visual.setAttribute("role", "button");
    visual.setAttribute("tabindex", "0");
    visual.setAttribute("aria-label", `Inspect contents of ${product.name}`);

    const img = createProductImg(getProductImage(product), getProductAlt(product), "product-photo", true);

    const catTag = document.createElement("span");
    catTag.className = "cat-pill";
    catTag.textContent = product.category.toUpperCase();

    const peek = document.createElement("em");
    peek.className = "peek-hint";
    peek.textContent = "Peek inside ↗";

    visual.append(img, catTag, peek);
    visual.addEventListener("click", () => openQuickView(product.id));
    visual.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openQuickView(product.id);
      }
    });

    const info = document.createElement("div");
    info.className = "product-info";

    const copy = document.createElement("div");
    const title = document.createElement("h4");
    title.textContent = product.name;
    const desc = document.createElement("p");
    desc.textContent = product.description;
    const price = document.createElement("strong");
    price.textContent = money(product.price);
    copy.append(title, desc, price);

    const saved = wishlist.includes(product.id);
    const wishBtn = document.createElement("button");
    wishBtn.type = "button";
    wishBtn.className = `wish-button ${saved ? "is-saved" : ""}`;
    wishBtn.dataset.wish = product.id;
    wishBtn.setAttribute("aria-label", `${saved ? "Remove" : "Add"} ${product.name} ${saved ? "from" : "to"} wishlist`);
    wishBtn.setAttribute("aria-pressed", String(saved));
    wishBtn.textContent = saved ? "♥" : "♡";

    const actionRow = document.createElement("div");
    actionRow.className = "card-action-row";

    const customBtn = document.createElement("button");
    customBtn.type = "button";
    customBtn.className = "customize-button";
    customBtn.dataset.customize = product.id;
    customBtn.textContent = "Personalize";

    const bagBtn = document.createElement("button");
    bagBtn.type = "button";
    bagBtn.className = "add-bag-button";
    bagBtn.dataset.addBag = product.id;
    bagBtn.textContent = "+ Bag";

    actionRow.append(customBtn, bagBtn);
    info.append(copy, wishBtn, actionRow);
    card.append(visual, info);
    grid.append(card);
  });

  bindProductActions();
}

function syncQuickPills(category) {
  $$("[data-quick-cat]").forEach(btn => {
    const active = btn.dataset.quickCat === category;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  renderCategoryShowcase();
}

function applyFilters() {
  const query = $("#productSearch").value.trim().toLowerCase();
  const category = $("#categoryFilter").value;
  const sort = $("#sortFilter").value;
  syncQuickPills(category);

  let result = products.filter(p =>
    (category === "all" || p.category === category) &&
    (p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query))
  );
  if (sort === "low-high") result.sort((a, b) => a.price - b.price);
  if (sort === "high-low") result.sort((a, b) => b.price - a.price);
  renderProducts(result);
}

$("#productSearch").addEventListener("input", applyFilters);
$("#categoryFilter").addEventListener("change", applyFilters);
$("#sortFilter").addEventListener("change", applyFilters);

$$("[data-quick-cat]").forEach(btn => {
  btn.addEventListener("click", () => {
    $("#categoryFilter").value = btn.dataset.quickCat;
    spotlightId = null;
    applyFilters();
  });
});

$("#surpriseMeBtn").addEventListener("click", () => {
  if (!products.length) return;
  $("#productSearch").value = "";
  $("#categoryFilter").value = "all";
  const choices = products.filter(p => p.id !== spotlightId);
  const pick = choices[Math.floor(Math.random() * choices.length)] || products[0];
  spotlightId = pick.id;
  applyFilters();
  const card = $(`.product-card[data-product-id="${pick.id}"]`);
  if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
  showToast(`Spotlight pick: ${pick.name} (${money(pick.price)})`);
  openQuickView(pick.id);
});

// Quick-View "What's Inside" dialog with real product detail photograph
let activeQuickViewId = null;
const quickViewDialog = $("#productQuickDialog");
const quickViewImg = $("#quickViewImg");
if (quickViewImg) attachImageFallback(quickViewImg);

function openQuickView(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  activeQuickViewId = id;
  const details = PRODUCT_DETAILS[id] || {
    contents: ["Curated luxury gift item", "Signature cream wrapping", "Personalized wax-sealed card"],
    lead: "Wrapped to order · Demo dispatch"
  };

  $("#quickViewCategory").textContent = product.category.toUpperCase();
  $("#quickViewTitle").textContent = product.name;
  $("#quickViewDesc").textContent = product.description;
  $("#quickViewPrice").textContent = money(product.price);
  $("#quickViewLead").textContent = details.lead;

  if (quickViewImg) {
    delete quickViewImg.dataset.fallbackApplied;
    quickViewImg.src = getProductImage(product);
    quickViewImg.alt = getProductAlt(product);
  }

  const ul = $("#quickViewContents");
  ul.replaceChildren();
  details.contents.forEach(itemText => {
    const li = document.createElement("li");
    li.textContent = itemText;
    ul.append(li);
  });
  quickViewDialog.showModal();
}

$("#quickViewAddBag").addEventListener("click", () => {
  if (!activeQuickViewId) return;
  addToBag(activeQuickViewId);
  quickViewDialog.close();
});

$("#quickViewCustomize").addEventListener("click", () => {
  if (!activeQuickViewId) return;
  $("#customProduct").value = activeQuickViewId;
  updatePreview();
  quickViewDialog.close();
  $("#personalize").scrollIntoView({ behavior: "smooth" });
  showToast("Loaded into the Live Gift Studio.");
});

// Gift Bag drawer with product thumbnails & complimentary wrapping perk bar
const bagDialog = $("#bagDialog");
const PERK_THRESHOLD = 1500;

function saveAndRenderBag() {
  localStorage.setItem(BAG_KEY, JSON.stringify(bag));
  const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);
  $("#bagCount").textContent = totalCount;

  const container = $("#bagItems");
  container.replaceChildren();
  let subtotal = 0;

  if (!bag.length) {
    const empty = document.createElement("p");
    empty.textContent = "Your gift bag is empty. Explore our gifts to build a bundle.";
    container.append(empty);
    $("#bagSummary").hidden = true;
    $("#bagPerkText").textContent = "Add ₹1,500+ for complimentary signature ribbon & wax seal";
    $("#bagPerkFill").style.width = "0%";
    return;
  }

  bag.forEach(entry => {
    const p = products.find(item => item.id === entry.id);
    if (!p) return;
    subtotal += p.price * entry.qty;

    const row = document.createElement("div");
    row.className = "wishlist-row";

    const left = document.createElement("div");
    left.className = "wishlist-row-item";
    const thumb = createProductImg(getProductImage(p), getProductAlt(p), "wishlist-thumb", true);
    const label = document.createElement("span");
    label.textContent = `${p.name} · ${money(p.price)}`;
    left.append(thumb, label);

    const controls = document.createElement("div");
    controls.className = "bag-qty-controls";

    const minus = document.createElement("button");
    minus.type = "button";
    minus.className = "qty-btn";
    minus.textContent = "−";
    minus.setAttribute("aria-label", `Decrease quantity of ${p.name}`);
    minus.addEventListener("click", () => updateBagQty(p.id, -1));

    const qty = document.createElement("span");
    qty.textContent = String(entry.qty);

    const plus = document.createElement("button");
    plus.type = "button";
    plus.className = "qty-btn";
    plus.textContent = "+";
    plus.setAttribute("aria-label", `Increase quantity of ${p.name}`);
    plus.addEventListener("click", () => updateBagQty(p.id, 1));

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "bag-remove-btn";
    removeBtn.textContent = "Remove";
    removeBtn.setAttribute("aria-label", `Remove ${p.name} from gift bag`);
    removeBtn.addEventListener("click", () => removeFromBag(p.id));

    controls.append(minus, qty, plus, removeBtn);
    row.append(left, controls);
    container.append(row);
  });

  const pct = Math.min(100, Math.round((subtotal / PERK_THRESHOLD) * 100));
  $("#bagPerkFill").style.width = `${pct}%`;
  $("#bagPerkText").textContent =
    subtotal >= PERK_THRESHOLD
      ? "✦ Unlocked: Complimentary signature ribbon & custom wax seal!"
      : `Add ${money(PERK_THRESHOLD - subtotal)} more for complimentary signature ribbon & wax seal`;

  $("#bagTotal").textContent = money(subtotal);
  $("#bagSummary").hidden = false;
}

function addToBag(id) {
  const existing = bag.find(item => item.id === id);
  if (existing) existing.qty += 1;
  else bag.push({ id, qty: 1 });
  saveAndRenderBag();
  pulseButton($("#bagOpenBtn"));
  const p = products.find(item => item.id === id);
  showToast(`Added ${p ? p.name : "gift"} to your gift bag.`);
}

function updateBagQty(id, delta) {
  const item = bag.find(entry => entry.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) bag = bag.filter(entry => entry.id !== id);
  saveAndRenderBag();
}

function removeFromBag(id) {
  bag = bag.filter(entry => entry.id !== id);
  saveAndRenderBag();
  showToast("Removed gift from your bag.");
}

$("#bagOpenBtn").addEventListener("click", () => {
  if (!$("#bagRecipientName").value && $("#recipientName").value.trim()) {
    $("#bagRecipientName").value = $("#recipientName").value.trim();
  }
  if (!$("#bagOrderNote").value && $("#giftMessage").value.trim()) {
    $("#bagOrderNote").value = $("#giftMessage").value.trim();
  }
  bagDialog.showModal();
});

$("#placeDemoOrderBtn").addEventListener("click", async () => {
  if (!bag.length) return;
  const btn = $("#placeDemoOrderBtn");
  btn.disabled = true;
  btn.textContent = "Placing live demo order...";

  const recipientName = $("#bagRecipientName").value.trim() || $("#recipientName").value.trim();
  const giftNote = $("#bagOrderNote").value.trim() || $("#giftMessage").value.trim();
  const wrap = $('input[name="wrapColor"]:checked')?.value || "cream";
  const ribbon = $('input[name="ribbonColor"]:checked')?.value || "gold";
  const wrapStyle = `${wrap.charAt(0).toUpperCase() + wrap.slice(1)} wrap · ${ribbon.charAt(0).toUpperCase() + ribbon.slice(1)} ribbon · ${selectedSeal} seal`;

  try {
    const placed = await apiRequest("/orders", {
      method: "POST",
      body: JSON.stringify({
        items: bag.map(entry => ({ id: entry.id, qty: entry.qty })),
        recipientName,
        giftNote,
        wrapStyle
      })
    });

    // Immediately remove ordered items from the cart
    bag = [];
    saveAndRenderBag();
    $("#bagRecipientName").value = "";
    $("#bagOrderNote").value = "";
    bagDialog.close();

    launchConfetti("gold");
    showToast(`Order #${placed.id} placed! Cart cleared — tracking live now.`);

    await loadRecentVisitorOrders();
    $("#orderId").value = placed.id;
    activateOrderInTracker(placed, "Live demo order placed! Real-time backend updates active.");
    $("#trackingResult").scrollIntoView({ behavior: "smooth", block: "center" });
  } catch (error) {
    showToast(error.message || "Could not place demo order. Ensure the server is running.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Place Live Demo Order →";
  }
});

$("#bagToEnquiryBtn").addEventListener("click", () => {
  if (!bag.length) return;
  let total = 0;
  const lines = bag.map(entry => {
    const p = products.find(item => item.id === entry.id);
    if (!p) return "";
    total += p.price * entry.qty;
    return `${entry.qty}x ${p.name} (${money(p.price)})`;
  }).filter(Boolean);

  $("#enquiryMessage").value = `Gift Bag Selection:\n- ${lines.join("\n- ")}\nEstimated Total: ${money(total)}\n\nPlease help personalize these gifts!`;
  $("#budget").value = total < 600 ? "Under ₹600" : total <= 1000 ? "₹600 – ₹1,000" : total <= 1500 ? "₹1,001 – ₹1,500" : "₹1,500+";
  if (!$("#giftCategory").value) $("#giftCategory").value = "Personalized";
  $("#syncedCustomBadge").hidden = false;

  bagDialog.close();
  $("#enquiryForm").scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Gift bag items added to your enquiry form.");
});

// Wishlist persisted by backend + local cache, with product photographs
function updateWishlistUI() {
  $(".wishlist-count").textContent = wishlist.length;
  localStorage.setItem("giftoraWishlist", JSON.stringify(wishlist));
  const items = $("#wishlistItems");
  items.replaceChildren();
  $("#wishlistFooterActions").hidden = wishlist.length === 0;

  if (!wishlist.length) {
    const empty = document.createElement("p");
    empty.textContent = "Your wishlist is waiting for a favourite.";
    items.append(empty);
    return;
  }

  wishlist.forEach(id => {
    const p = products.find(item => item.id === id);
    if (!p) return;
    const row = document.createElement("div");
    row.className = "wishlist-row";

    const left = document.createElement("div");
    left.className = "wishlist-row-item";
    const thumb = createProductImg(getProductImage(p), getProductAlt(p), "wishlist-thumb", true);
    const name = document.createElement("span");
    name.textContent = `${p.name} · ${money(p.price)}`;
    left.append(thumb, name);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Remove";
    remove.addEventListener("click", () => toggleWishlist(id));
    row.append(left, remove);
    items.append(row);
  });
}

async function toggleWishlist(id) {
  const wasSaved = wishlist.includes(id);
  wishlist = wasSaved ? wishlist.filter(item => item !== id) : [...wishlist, id];
  updateWishlistUI();
  applyFilters();
  pulseButton($(".wishlist-open"));
  try {
    if (wasSaved) await apiRequest(`/wishlist/${encodeURIComponent(id)}`, { method: "DELETE" });
    else await apiRequest("/wishlist", { method: "POST", body: JSON.stringify({ productId: id }) });
    showToast(wasSaved ? "Removed from your saved wishlist." : "Saved to your wishlist.");
  } catch (error) {
    showToast(backendAvailable ? error.message : "Saved in this browser. Start the server to sync your wishlist.");
  }
}

async function syncWishlistFromBackend() {
  try {
    const rows = await apiRequest("/wishlist");
    wishlist = rows.map(item => item.id);
    backendAvailable = true;
    updateWishlistUI();
    applyFilters();
  } catch (error) {
    console.warn("Giftora wishlist API unavailable; using local browser copy.", error.message);
  }
}

function bindProductActions() {
  $$("[data-wish]").forEach(button => button.addEventListener("click", () => toggleWishlist(button.dataset.wish)));
  $$("[data-customize]").forEach(button => button.addEventListener("click", () => openCustomizer(button.dataset.customize)));
  $$("[data-add-bag]").forEach(button => button.addEventListener("click", () => addToBag(button.dataset.addBag)));
}

const wishlistDialog = $("#wishlistDialog");
$(".wishlist-open").addEventListener("click", () => wishlistDialog.showModal());
$("#wishlistToBagBtn").addEventListener("click", () => {
  wishlist.forEach(id => {
    const existing = bag.find(item => item.id === id);
    if (!existing) bag.push({ id, qty: 1 });
  });
  saveAndRenderBag();
  wishlistDialog.close();
  bagDialog.showModal();
  showToast("Moved wishlist favourites to your gift bag.");
});

$$("[data-close-dialog]").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
[wishlistDialog, bagDialog, quickViewDialog, $("#customizeDialog")].forEach(dialog => {
  dialog.addEventListener("click", e => {
    if (e.target === dialog) dialog.close();
  });
});

updateWishlistUI();
saveAndRenderBag();

// Smart Gift Finder with photographic recommendation cards, match badges & reset
function renderFinderPreviewStrip(matches) {
  const strip = $("#finderPreviewStrip");
  if (!strip) return;
  strip.replaceChildren();
  if (!matches.length) {
    strip.hidden = true;
    return;
  }
  matches.slice(0, 4).forEach(p => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "finder-mini-card";
    const img = createProductImg(getProductImage(p), getProductAlt(p), "", true);
    const info = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = p.name;
    const price = document.createElement("small");
    price.textContent = `${money(p.price)} · ${p.category}`;
    info.append(title, price);
    btn.append(img, info);
    btn.addEventListener("click", () => openQuickView(p.id));
    strip.append(btn);
  });
  strip.hidden = false;
}

$("#giftFinderForm").addEventListener("submit", event => {
  event.preventDefault();
  const recipient = $("#finderRecipient").value;
  const occasion = $("#finderOccasion").value;
  const budget = Number($("#finderBudget").value);
  if (!recipient || !occasion || !budget) {
    $("#finderFeedback").textContent = "Please choose a recipient, occasion and budget.";
    return;
  }

  let matches = products.filter(p => p.price <= budget && (p.tags.includes(recipient) || recipient === "Anyone"));
  if (occasion === "Birthday") {
    matches = matches.filter(p => ["Birthday", "Chocolate & Flowers", "Teddy & Plush", "Perfumes & Beauty", "Luxury Hampers", "Thank You"].includes(p.category));
  } else if (occasion === "Anniversary") {
    matches = matches.filter(p => ["Anniversary", "Chocolate & Flowers", "Perfumes & Beauty", "Watches & Accessories", "Men's & Women's", "Thank You"].includes(p.category));
  } else if (occasion === "Wedding") {
    matches = matches.filter(p => ["Wedding", "Luxury Hampers", "Anniversary", "Perfumes & Beauty", "Men's & Women's"].includes(p.category));
  } else if (occasion === "Festival") {
    matches = matches.filter(p => ["Festival", "Luxury Hampers", "Chocolate & Flowers", "Thank You"].includes(p.category));
  } else if (occasion === "Thank You") {
    matches = matches.filter(p => ["Thank You", "Corporate", "Chocolate & Flowers", "Luxury Hampers"].includes(p.category));
  }
  if (!matches.length) matches = products.filter(p => p.price <= budget);

  activeMatchMap.clear();
  matches.forEach((p, idx) => {
    activeMatchMap.set(p.id, idx === 0 ? `✦ Top Match · ${occasion}` : `Great for ${recipient}`);
  });

  $("#finderFeedback").textContent = matches.length
    ? `We found ${matches.length} idea${matches.length === 1 ? "" : "s"} for ${recipient.toLowerCase()} – click any recommendation to inspect.`
    : "No exact match yet. Try a higher budget.";
  $("#finderReset").hidden = false;
  $("#productSearch").value = "";
  $("#categoryFilter").value = "all";
  syncQuickPills("all");
  renderFinderPreviewStrip(matches);
  renderProducts(matches);
});

$("#finderReset").addEventListener("click", () => {
  $("#giftFinderForm").reset();
  $("#finderFeedback").textContent = "";
  $("#finderReset").hidden = true;
  $("#finderPreviewStrip").hidden = true;
  activeMatchMap.clear();
  spotlightId = null;
  applyFilters();
});

// Live 3D Gift Studio Customizer
const customizeDialog = $("#customizeDialog");
const customizeDialogImg = $("#customizeDialogImg");
const studioProductThumb = $("#studioProductThumb");
if (customizeDialogImg) attachImageFallback(customizeDialogImg);
if (studioProductThumb) attachImageFallback(studioProductThumb);

let selectedSeal = "♡";
let studioBoxOpen = false;

function openCustomizer(id) {
  $("#customProduct").value = id;
  updatePreview();
  const found = products.find(p => p.id === id);
  $("#customizeDialogProduct").textContent = `Selected: ${found ? found.name : id}`;
  if (customizeDialogImg && found) {
    delete customizeDialogImg.dataset.fallbackApplied;
    customizeDialogImg.src = getProductImage(found);
    customizeDialogImg.alt = getProductAlt(found);
  }
  customizeDialog.showModal();
}

$("#toggleBoxOpen").addEventListener("click", toggleStudioBox);
$("#previewGift").addEventListener("click", toggleStudioBox);
$("#previewGift").addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleStudioBox();
  }
});

function toggleStudioBox() {
  studioBoxOpen = !studioBoxOpen;
  $("#previewGift").classList.toggle("is-open", studioBoxOpen);
  $("#toggleBoxOpen").setAttribute("aria-pressed", String(studioBoxOpen));
  $("#toggleBoxOpen").textContent = studioBoxOpen ? "Close box lid" : "Open box lid ✦";
}

function updatePreview() {
  const product = products.find(p => p.id === $("#customProduct").value) || products[0];
  const name = $("#recipientName").value.trim();
  const message = $("#giftMessage").value.trim();
  const wrap = $('input[name="wrapColor"]:checked')?.value || "cream";
  const ribbon = $('input[name="ribbonColor"]:checked')?.value || "gold";
  const fontMood = $("#cardFont").value || "serif";

  $("#previewName").textContent = name ? `A little something for ${name}` : product.name;
  $("#previewMessage").textContent = message || "A little something, wrapped with love.";
  $("#messageCharCount").textContent = `${$("#giftMessage").value.length} / 100`;

  if (studioProductThumb) {
    delete studioProductThumb.dataset.fallbackApplied;
    studioProductThumb.src = getProductImage(product);
    studioProductThumb.alt = getProductAlt(product);
  }
  if ($("#studioProductLabel")) $("#studioProductLabel").textContent = product.name;

  const gift = $("#previewGift");
  gift.className = `preview-gift wrap-${wrap} ribbon-${ribbon}${studioBoxOpen ? " is-open" : ""}`;

  $("#previewSeal").textContent = selectedSeal;
  $("#cardSealMini").textContent = selectedSeal;

  const cardNote = $("#previewCardNote");
  cardNote.className = `preview-card-note font-${fontMood}`;

  const cap = str => str.charAt(0).toUpperCase() + str.slice(1);
  $("#previewSpecLine").textContent = `${cap(wrap)} wrap · ${cap(ribbon)} ribbon · ${selectedSeal} wax seal`;
}

$("#customProduct").addEventListener("change", updatePreview);
$("#cardFont").addEventListener("change", updatePreview);
$("#recipientName").addEventListener("input", updatePreview);
$("#giftMessage").addEventListener("input", updatePreview);
$$('input[name="wrapColor"]').forEach(input => input.addEventListener("change", updatePreview));
$$('input[name="ribbonColor"]').forEach(input => input.addEventListener("change", updatePreview));

$$(".seal-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedSeal = btn.dataset.seal;
    $$(".seal-btn").forEach(b => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    updatePreview();
  });
});

$$(".note-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    $("#giftMessage").value = chip.dataset.note.slice(0, 100);
    updatePreview();
  });
});

$("#goCustomize").addEventListener("click", () => customizeDialog.close());

// Sync studio design straight into Enquiry form
$("#syncToEnquiry").addEventListener("click", () => {
  const product = products.find(p => p.id === $("#customProduct").value) || products[0];
  const wrap = $('input[name="wrapColor"]:checked')?.value || "cream";
  const ribbon = $('input[name="ribbonColor"]:checked')?.value || "gold";
  const recipient = $("#recipientName").value.trim() || "Someone special";
  const note = $("#giftMessage").value.trim() || "Wrapped with love";

  const catSelect = $("#giftCategory");
  catSelect.value = ["Birthday", "Anniversary", "Corporate"].includes(product.category) ? product.category : "Personalized";
  $("#occasion").value = ["Birthday", "Anniversary", "Thank You"].includes(product.category) ? product.category : "Celebration";
  $("#budget").value = product.price < 600 ? "Under ₹600" : product.price <= 1000 ? "₹600 – ₹1,000" : product.price <= 1500 ? "₹1,001 – ₹1,500" : "₹1,500+";

  $("#enquiryMessage").value = `Custom Gift Studio Design:\n- Gift: ${product.name} (${money(product.price)})\n- Wrap & Ribbon: ${wrap} wrap, ${ribbon} ribbon, ${selectedSeal} wax seal\n- For: ${recipient}\n- Card Note: "${note}"`;
  $("#syncedCustomBadge").hidden = false;
  $("#enquiryForm").scrollIntoView({ behavior: "smooth", block: "center" });
  showToast("Custom studio design applied to your enquiry.");
});

$("#clearSyncedBadge").addEventListener("click", () => {
  $("#syncedCustomBadge").hidden = true;
});

// Download Keepsake Card as PNG using HTML5 Canvas
$("#downloadCardBtn").addEventListener("click", () => {
  const product = products.find(p => p.id === $("#customProduct").value) || products[0];
  const recipient = $("#recipientName").value.trim();
  const message = $("#giftMessage").value.trim() || "A little something, wrapped with love.";
  const wrap = $('input[name="wrapColor"]:checked')?.value || "cream";
  const ribbon = $('input[name="ribbonColor"]:checked')?.value || "gold";

  const bgPalette = {
    cream: "#f8f4ed",
    rose: "#f7e7e7",
    sage: "#edf2e8",
    brown: "#f2e7dc"
  };
  const accentPalette = {
    gold: "#b38a5b",
    brown: "#4a3025",
    rose: "#c77b7b"
  };

  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 620;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = bgPalette[wrap] || "#f8f4ed";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = accentPalette[ribbon] || "#b38a5b";
  ctx.lineWidth = 4;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

  ctx.strokeStyle = "#d9c6af";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

  ctx.fillStyle = "#8f3f3a";
  ctx.beginPath();
  ctx.arc(canvas.width / 2, 118, 32, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fcebd8";
  ctx.font = "28px Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(selectedSeal, canvas.width / 2, 120);

  ctx.fillStyle = "#b38a5b";
  ctx.font = "bold 16px Arial, sans-serif";
  ctx.fillText("GIFTORA · HANDCRAFTED KEEPSAKE CARD", canvas.width / 2, 195);

  ctx.fillStyle = "#4a3025";
  ctx.font = "italic 46px Georgia, serif";
  ctx.fillText(recipient ? `For ${recipient}` : product.name, canvas.width / 2, 275);

  ctx.fillStyle = "#694c3d";
  ctx.font = "26px Georgia, serif";
  const words = message.split(" ");
  let line = "";
  let y = 355;
  words.forEach(word => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > 740) {
      ctx.fillText(line, canvas.width / 2, y);
      line = word;
      y += 40;
    } else {
      line = test;
    }
  });
  if (line) ctx.fillText(line, canvas.width / 2, y);

  ctx.fillStyle = "#8c7664";
  ctx.font = "16px Arial, sans-serif";
  ctx.fillText(`${product.name} · ${wrap} wrap · ${ribbon} ribbon`, canvas.width / 2, 540);

  const link = document.createElement("a");
  link.download = "giftora-keepsake-card.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  launchConfetti();
  showToast("Downloaded your custom Giftora keepsake card!");
});

// Live inline field validation & Enquiry submission
function setFieldValidity(input, valid) {
  input.classList.toggle("is-valid", valid);
  input.classList.toggle("is-invalid", !valid && input.value.trim().length > 0);
}

$("#fullName").addEventListener("input", e => setFieldValidity(e.target, e.target.value.trim().length >= 2));
$("#email").addEventListener("input", e => setFieldValidity(e.target, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value.trim())));
$("#phone").addEventListener("input", e => setFieldValidity(e.target, /^[6-9]\d{9}$/.test(e.target.value.trim())));
$("#enquiryMessage").addEventListener("input", e => setFieldValidity(e.target, e.target.value.trim().length >= 5));

$("#enquiryForm").addEventListener("submit", async event => {
  event.preventDefault();
  const name = $("#fullName").value.trim();
  const email = $("#email").value.trim();
  const phone = $("#phone").value.trim();
  const category = $("#giftCategory").value;
  const occasion = $("#occasion").value;
  const budget = $("#budget").value;
  const message = $("#enquiryMessage").value.trim();

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneValid = /^[6-9]\d{9}$/.test(phone);
  const errors = [];
  if (name.length < 2) errors.push("Enter a name with at least 2 characters.");
  if (!emailValid) errors.push("Enter a valid email address.");
  if (!phoneValid) errors.push("Enter a valid 10-digit Indian mobile number.");
  if (!category || !occasion || !budget) errors.push("Select gift category, occasion and budget.");
  if (message.length < 5) errors.push("Please add a message of at least 5 characters.");

  const feedback = $("#enquiryFeedback");
  if (errors.length) {
    feedback.textContent = errors.join(" ");
    feedback.style.color = "#9a4538";
    return;
  }

  const submitButton = event.target.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  feedback.textContent = "Submitting your enquiry securely to the demo server...";
  feedback.style.color = "#765746";

  try {
    const saved = await apiRequest("/enquiries", {
      method: "POST",
      body: JSON.stringify({ fullName: name, email, phone, giftCategory: category, occasion, budget, message })
    });
    feedback.textContent = `Thank you, ${name}! Your enquiry was saved. Reference: GFT-ENQ-${saved.enquiryId}.`;
    feedback.style.color = "#55734d";
    event.target.reset();
    $$("#enquiryForm input, #enquiryForm textarea").forEach(el => el.classList.remove("is-valid", "is-invalid"));
    $("#syncedCustomBadge").hidden = true;
    launchConfetti();
  } catch (error) {
    feedback.textContent = `${error.message} Please ensure the Giftora server is running.`;
    feedback.style.color = "#9a4538";
  } finally {
    submitButton.disabled = false;
  }
});

// Giftora Live Order Tracking (Synthetic Demo Simulation & Map)
const STAGE_ICONS = ["📝", "✓", "🎀", "📦", "🚚", "🛵", "🎁"];
let activeOrderState = null;
let initialOrderSnapshot = null;
let simTimer = null;
let etaTimer = null;
let autoSimEnabled = true;

function clearTrackingTimers() {
  window.clearInterval(simTimer);
  window.clearInterval(etaTimer);
  simTimer = null;
  etaTimer = null;
}

function formatNowTime() {
  return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function formatEtaText(order) {
  if (!order) return "";
  const done = order.steps.filter(s => s.complete).length;
  if (done >= order.steps.length) return "Delivered · Completed (Demo)";
  const secs = Math.max(0, order.etaSeconds ?? 0);
  const mins = Math.floor(secs / 60);
  const rem = secs % 60;
  return `Est. arrival in ${mins}m ${String(rem).padStart(2, "0")}s (Demo)`;
}

// Compute vehicle (x, y) along the 3-point demo route SVG (viewBox 0 0 500 110)
function getVehicleCoords(progressRatio) {
  const t = Math.max(0, Math.min(1, progressRatio));
  const x = 44 + t * 412;
  // Smooth arch between Origin (44,68) -> Transit Hub (250,36) -> Destination (456,64)
  const y = 68 * (1 - t) * (1 - t) + 2 * (1 - t) * t * 18 + 64 * t * t;
  return { x: Math.round(x), y: Math.round(y) };
}

function downloadDemoInvoice(order) {
  const d = order.details || {};
  const canvas = document.createElement("canvas");
  canvas.width = 960;
  canvas.height = 680;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#fffdf9";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#b38a5b";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  ctx.fillStyle = "#4a3025";
  ctx.fillRect(24, 24, canvas.width - 48, 108);

  ctx.fillStyle = "#fff8ef";
  ctx.font = "bold 36px Georgia, serif";
  ctx.fillText("Giftora.", 60, 82);
  ctx.font = "14px Arial, sans-serif";
  ctx.fillStyle = "#e6ceb0";
  ctx.fillText("DEMO ORDER INVOICE · SYNTHETIC PROTOTYPE", 60, 108);

  ctx.textAlign = "right";
  ctx.fillStyle = "#fff8ef";
  ctx.font = "bold 20px Arial, sans-serif";
  ctx.fillText(`Order #${order.id}`, canvas.width - 60, 78);
  ctx.font = "13px Arial, sans-serif";
  ctx.fillStyle = "#e6ceb0";
  ctx.fillText(`Date: ${d.orderDate || "11 Dec 2026"}`, canvas.width - 60, 104);

  ctx.textAlign = "left";
  ctx.fillStyle = "#4a3025";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText("Gift & Personalization Summary", 60, 185);

  ctx.strokeStyle = "#e7ddd0";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(60, 202);
  ctx.lineTo(canvas.width - 60, 202);
  ctx.stroke();

  const rows = [
    ["Gift Item", d.productName || "Giftora Curated Gift"],
    ["Wrapping & Seal", d.wrapStyle || "Signature Cream Wrap"],
    ["Recipient (Demo)", d.recipientAlias || "Demo Recipient"],
    ["Current Status", order.status],
    ["Est. Delivery", d.estimatedDelivery || "Simulated Demo Schedule"],
    ["Demo Courier", `${d.courierName || "Giftora Demo Courier"} · ${d.courierPhone || "+91 90000 00000"}`]
  ];

  let y = 246;
  rows.forEach(([label, val]) => {
    ctx.fillStyle = "#786e65";
    ctx.font = "bold 14px Arial, sans-serif";
    ctx.fillText(label, 60, y);
    ctx.fillStyle = "#2d2621";
    ctx.font = "15px Arial, sans-serif";
    ctx.fillText(String(val), 260, y);
    y += 44;
  });

  ctx.fillStyle = "#f8f4ed";
  ctx.fillRect(60, 515, canvas.width - 120, 66);
  ctx.strokeStyle = "#d9c5ae";
  ctx.strokeRect(60, 515, canvas.width - 120, 66);

  ctx.fillStyle = "#4a3025";
  ctx.font = "bold 18px Georgia, serif";
  ctx.fillText("Demo Total (No Real Payment)", 84, 555);
  ctx.textAlign = "right";
  ctx.font = "bold 24px Georgia, serif";
  ctx.fillText(money(d.amount || 999), canvas.width - 84, 556);

  ctx.textAlign = "center";
  ctx.fillStyle = "#8a7a6c";
  ctx.font = "12px Arial, sans-serif";
  ctx.fillText("Fictional demonstration invoice generated locally by Giftora. No actual transaction or courier booking occurred.", canvas.width / 2, 622);

  const link = document.createElement("a");
  link.download = `giftora-demo-invoice-${order.id}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  showToast(`Downloaded demo invoice for ${order.id}.`);
}

async function advanceOrderStage(isAuto = false) {
  if (!activeOrderState) return false;
  const prevDone = activeOrderState.steps.filter(s => s.complete).length;
  if (prevDone >= activeOrderState.steps.length) return false;

  if (activeOrderState.autoProgress && !isAuto) {
    try {
      const updated = await apiRequest(`/orders/${encodeURIComponent(activeOrderState.id)}/advance`, { method: "POST" });
      applyServerOrderUpdate(updated, true);
      return true;
    } catch (error) {
      showToast(error.message);
      return false;
    }
  }

  const nextIdx = activeOrderState.steps.findIndex(s => !s.complete);
  if (nextIdx === -1) return false;

  const step = activeOrderState.steps[nextIdx];
  step.complete = true;
  step.time = `Today · ${formatNowTime()}`;
  activeOrderState.status = step.label;
  activeOrderState.lastUpdated = formatNowTime();

  const remaining = activeOrderState.steps.length - (nextIdx + 1);
  activeOrderState.etaSeconds = remaining === 0 ? 0 : remaining * 320;

  showToast(`${isAuto ? "Live demo update" : "Status updated"}: ${step.label}`);
  if (remaining === 0) {
    autoSimEnabled = false;
    clearTrackingTimers();
    launchConfetti("gold");
  }
  renderTrackingResult();
  return true;
}

function applyServerOrderUpdate(serverOrder, notify = true) {
  const prevDone = activeOrderState ? activeOrderState.steps.filter(s => s.complete).length : 0;
  const nextDone = serverOrder.steps.filter(s => s.complete).length;
  const prevSeconds = activeOrderState ? activeOrderState.etaSeconds : null;

  activeOrderState = JSON.parse(JSON.stringify(serverOrder));
  activeOrderState.lastUpdated = formatNowTime();
  if (nextDone >= serverOrder.steps.length) {
    activeOrderState.etaSeconds = 0;
  } else if (nextDone !== prevDone || prevSeconds === null) {
    activeOrderState.etaSeconds = serverOrder.details?.etaSeconds ?? (serverOrder.steps.length - nextDone) * 320;
  } else {
    activeOrderState.etaSeconds = prevSeconds;
  }

  if (notify && nextDone > prevDone) {
    const latest = serverOrder.steps[nextDone - 1];
    showToast(`Live order update: ${latest.label}`);
    loadRecentVisitorOrders();
    if (nextDone >= serverOrder.steps.length) {
      autoSimEnabled = false;
      clearTrackingTimers();
      launchConfetti("gold");
    }
  }
  renderTrackingResult();
}

function startTrackingTimers() {
  clearTrackingTimers();
  if (!activeOrderState) return;
  const isDone = activeOrderState.steps.every(s => s.complete);
  if (isDone) return;

  etaTimer = window.setInterval(() => {
    if (!activeOrderState || activeOrderState.steps.every(s => s.complete)) return;
    if (activeOrderState.etaSeconds > 0) activeOrderState.etaSeconds -= 1;
    const badge = $("#etaCountdownBadge");
    if (badge) badge.textContent = formatEtaText(activeOrderState);
  }, 1000);

  if (autoSimEnabled) {
    if (activeOrderState.autoProgress) {
      // Real-time server polling for live orders placed from the cart
      simTimer = window.setInterval(async () => {
        if (!activeOrderState || !autoSimEnabled) return;
        try {
          const fresh = await apiRequest(`/orders/${encodeURIComponent(activeOrderState.id)}`);
          applyServerOrderUpdate(fresh, true);
        } catch (err) {
          console.warn("Live order poll error:", err.message);
        }
      }, 2500);
    } else {
      simTimer = window.setInterval(() => {
        if (!advanceOrderStage(true)) clearTrackingTimers();
      }, 4500);
    }
  }
}

function buildDemoRouteSvg(progressRatio, details) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 500 105");
  svg.setAttribute("class", "demo-route-svg");
  svg.setAttribute("aria-label", "Simulated demo delivery route map");

  // Dashed base track
  const basePath = document.createElementNS(svgNS, "path");
  basePath.setAttribute("d", "M 44 68 Q 250 16 456 64");
  basePath.setAttribute("fill", "none");
  basePath.setAttribute("stroke", "#d5c1a8");
  basePath.setAttribute("stroke-width", "5");
  basePath.setAttribute("stroke-dasharray", "7 6");
  basePath.setAttribute("stroke-linecap", "round");

  // Completed gold route progress
  const activePath = document.createElementNS(svgNS, "path");
  activePath.setAttribute("d", "M 44 68 Q 250 16 456 64");
  activePath.setAttribute("fill", "none");
  activePath.setAttribute("stroke", "#b38a5b");
  activePath.setAttribute("stroke-width", "5");
  activePath.setAttribute("stroke-linecap", "round");
  activePath.setAttribute("pathLength", "100");
  activePath.setAttribute("stroke-dasharray", "100");
  activePath.setAttribute("stroke-dashoffset", String(Math.round(100 - progressRatio * 100)));

  // Three synthetic hub nodes
  const nodes = [
    { cx: 44, cy: 68, reached: true },
    { cx: 250, cy: 42, reached: progressRatio >= 0.45 },
    { cx: 456, cy: 64, reached: progressRatio >= 0.99 }
  ];

  svg.append(basePath, activePath);
  nodes.forEach(n => {
    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", String(n.cx));
    circle.setAttribute("cy", String(n.cy));
    circle.setAttribute("r", "7");
    circle.setAttribute("fill", n.reached ? "#4a3025" : "#fffdf9");
    circle.setAttribute("stroke", "#b38a5b");
    circle.setAttribute("stroke-width", "3");
    svg.append(circle);
  });

  // Animated delivery vehicle marker
  const pos = getVehicleCoords(progressRatio);
  const vehicleGroup = document.createElementNS(svgNS, "g");
  vehicleGroup.setAttribute("class", "demo-vehicle-group");
  vehicleGroup.setAttribute("transform", `translate(${pos.x}, ${pos.y})`);

  const halo = document.createElementNS(svgNS, "circle");
  halo.setAttribute("r", "16");
  halo.setAttribute("fill", "rgba(179, 138, 91, 0.25)");

  const badge = document.createElementNS(svgNS, "circle");
  badge.setAttribute("r", "12");
  badge.setAttribute("fill", "#4a3025");
  badge.setAttribute("stroke", "#fff8ef");
  badge.setAttribute("stroke-width", "2");

  const icon = document.createElementNS(svgNS, "text");
  icon.setAttribute("text-anchor", "middle");
  icon.setAttribute("dominant-baseline", "central");
  icon.setAttribute("font-size", "12");
  icon.textContent = progressRatio >= 0.99 ? "🎁" : "🚚";

  vehicleGroup.append(halo, badge, icon);
  svg.append(vehicleGroup);
  return svg;
}

function renderTrackingResult() {
  const result = $("#trackingResult");
  if (!activeOrderState) return;
  result.hidden = false;

  const d = activeOrderState.details || {};
  const stepsList = activeOrderState.steps || [];
  const doneCount = stepsList.filter(s => s.complete).length;
  const totalCount = stepsList.length || 7;
  const pct = Math.round((doneCount / totalCount) * 100);
  const progressRatio = Math.max(0, (doneCount - 1) / Math.max(1, totalCount - 1));
  const isDelivered = doneCount >= totalCount;

  // 1. Summary Header (Photo + Order Info + Status + Countdown)
  const summary = document.createElement("div");
  summary.className = "tracking-summary-card";

  const productWrap = document.createElement("div");
  productWrap.className = "tracking-product-info";
  const img = createProductImg(d.productImage || FALLBACK_IMAGE, `${d.productName || "Giftora order"} photograph`, "tracking-product-img", false);
  const meta = document.createElement("div");
  meta.className = "tracking-product-meta";
  const title = document.createElement("h4");
  title.textContent = `Order #${activeOrderState.id} · ${d.productName || "Curated Gift"}`;
  const sub = document.createElement("p");
  sub.textContent = `${d.wrapStyle || "Signature Giftora Wrap"} · ${money(d.amount || 999)}`;
  meta.append(title, sub);
  productWrap.append(img, meta);

  const statusCluster = document.createElement("div");
  statusCluster.className = "tracking-status-cluster";
  const statusPill = document.createElement("span");
  statusPill.className = `status-badge${isDelivered ? " is-delivered" : ""}`;
  statusPill.textContent = `${isDelivered ? "✓ " : "● "}${activeOrderState.status}`;
  const etaPill = document.createElement("span");
  etaPill.className = "eta-countdown-badge";
  etaPill.id = "etaCountdownBadge";
  etaPill.textContent = formatEtaText(activeOrderState);
  statusCluster.append(statusPill, etaPill);

  summary.append(productWrap, statusCluster);

  // 2. Key Metadata Grid
  const datesGrid = document.createElement("div");
  datesGrid.className = "tracking-dates-grid";
  [
    ["Order Date", d.orderDate || "11 Dec 2026"],
    ["Est. Delivery Date", d.estimatedDelivery || "Simulated Demo"],
    ["Recipient (Demo)", d.recipientAlias || "Demo Recipient"],
    ["Last Updated", activeOrderState.lastUpdated || formatNowTime()]
  ].forEach(([lbl, val]) => {
    const box = document.createElement("div");
    box.className = "tracking-date-box";
    const s = document.createElement("small");
    s.textContent = lbl;
    const st = document.createElement("strong");
    st.textContent = val;
    box.append(s, st);
    datesGrid.append(box);
  });

  // 3. Live Simulation Status Banner & Controls
  const liveBanner = document.createElement("div");
  liveBanner.className = "tracking-live-banner";
  const liveText = document.createElement("div");
  liveText.className = "live-status-text";
  const dot = document.createElement("span");
  dot.className = `live-pulse-dot${isDelivered ? " is-delivered" : ""}`;
  const msg = document.createElement("span");
  msg.textContent = isDelivered
    ? "Demo simulation complete — gift marked as Delivered!"
    : autoSimEnabled
      ? `Live Demo Simulation Active · Progress ${pct}%`
      : `Live Demo Simulation Paused · Progress ${pct}%`;
  liveText.append(dot, msg);

  const controls = document.createElement("div");
  controls.className = "tracking-sim-controls";

  if (!isDelivered) {
    const toggleSimBtn = document.createElement("button");
    toggleSimBtn.type = "button";
    toggleSimBtn.className = "chip-btn";
    toggleSimBtn.textContent = autoSimEnabled ? "Pause Auto-Sim" : "Resume Auto-Sim";
    toggleSimBtn.addEventListener("click", () => {
      autoSimEnabled = !autoSimEnabled;
      renderTrackingResult();
      startTrackingTimers();
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "chip-btn";
    nextBtn.textContent = "Next Stage ✦";
    nextBtn.addEventListener("click", () => advanceOrderStage(false));
    controls.append(toggleSimBtn, nextBtn);
  }

  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "chip-btn";
  resetBtn.textContent = "Reset Demo";
  resetBtn.addEventListener("click", async () => {
    if (!activeOrderState) return;
    if (activeOrderState.autoProgress) {
      try {
        const fresh = await apiRequest(`/orders/${encodeURIComponent(activeOrderState.id)}/reset`, { method: "POST" });
        autoSimEnabled = true;
        applyServerOrderUpdate(fresh, false);
        startTrackingTimers();
        showToast(`Restarted real-time tracking for ${activeOrderState.id}.`);
      } catch (err) {
        showToast(err.message);
      }
      return;
    }
    if (!initialOrderSnapshot) return;
    activeOrderState = JSON.parse(JSON.stringify(initialOrderSnapshot));
    activeOrderState.etaSeconds = (activeOrderState.details?.etaMinutes || 25) * 60;
    activeOrderState.lastUpdated = formatNowTime();
    autoSimEnabled = true;
    renderTrackingResult();
    startTrackingTimers();
    showToast(`Reset demo simulation for ${activeOrderState.id}.`);
  });
  controls.append(resetBtn);
  liveBanner.append(liveText, controls);

  // 4. Progress Bar + 7-Stage Animated Timeline
  const barTrack = document.createElement("div");
  barTrack.className = "tracking-bar-track";
  const barFill = document.createElement("div");
  barFill.className = "tracking-bar-fill";
  barFill.style.width = `${pct}%`;
  barTrack.append(barFill);

  const stepsGrid = document.createElement("div");
  stepsGrid.className = "track-steps-7";
  stepsList.forEach((step, idx) => {
    const isCurrent = idx === doneCount - 1;
    const item = document.createElement("div");
    item.className = `track-step${step.complete ? " done" : ""}${isCurrent ? " is-current" : ""}`;

    const head = document.createElement("div");
    head.className = "track-step-head";
    const icon = document.createElement("span");
    icon.className = "track-step-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = STAGE_ICONS[idx] || "•";
    const label = document.createElement("span");
    label.textContent = step.label;
    head.append(icon, label);

    const time = document.createElement("span");
    time.className = "track-step-time";
    time.textContent = step.time || (step.complete ? "Completed" : "Upcoming");

    item.append(head, time);
    stepsGrid.append(item);
  });

  // 5. Split Dashboard: Demo Map + Courier & History
  const dashboardGrid = document.createElement("div");
  dashboardGrid.className = "tracking-dashboard-grid";

  const mapCard = document.createElement("div");
  mapCard.className = "demo-map-card";
  const mapHead = document.createElement("div");
  mapHead.className = "demo-map-head";
  const mapTitle = document.createElement("h5");
  mapTitle.textContent = "Simulated Delivery Route";
  const demoPill = document.createElement("span");
  demoPill.className = "demo-pill";
  demoPill.textContent = "DEMO TRACKING";
  mapHead.append(mapTitle, demoPill);

  const mapCanvas = document.createElement("div");
  mapCanvas.className = "demo-map-canvas";
  const gridBg = document.createElement("div");
  gridBg.className = "demo-map-grid-bg";
  const stopsRow = document.createElement("div");
  stopsRow.className = "demo-map-stops";
  [
    ["Origin", d.originHub || "Giftora Warehouse"],
    ["Transit Hub", d.transitHub || "Central Transit Hub"],
    ["Destination", d.destinationZone || "Demo Destination"]
  ].forEach(([tag, place]) => {
    const stop = document.createElement("div");
    stop.className = "map-stop";
    const st = document.createElement("strong");
    st.textContent = tag;
    const sp = document.createElement("span");
    sp.textContent = place;
    stop.append(st, sp);
    stopsRow.append(stop);
  });
  mapCanvas.append(gridBg, buildDemoRouteSvg(progressRatio, d), stopsRow);

  const mapDisclaimer = document.createElement("p");
  mapDisclaimer.className = "demo-map-disclaimer";
  mapDisclaimer.textContent = "DEMO TRACKING ONLY: Fictional route and simulated locations. No real customer addresses or live GPS tracking are used.";
  mapCard.append(mapHead, mapCanvas, mapDisclaimer);

  // Courier + History card
  const rightCard = document.createElement("div");
  rightCard.className = "courier-history-card";
  const courierTitle = document.createElement("h5");
  courierTitle.textContent = "Demo Courier & Tracking History";

  const courierBox = document.createElement("div");
  courierBox.className = "courier-box";
  const avatar = document.createElement("div");
  avatar.className = "courier-avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = "🛵";
  const cMeta = document.createElement("div");
  const cName = document.createElement("strong");
  cName.textContent = d.courierName || "Aarav Mehta (Demo Courier)";
  const cPhone = document.createElement("small");
  cPhone.textContent = `Fictional Contact: ${d.courierPhone || "+91 90000 00104"} · Est: ${d.estimatedDelivery || "Demo ETA"}`;
  cMeta.append(cName, cPhone);
  courierBox.append(avatar, cMeta);

  const historyList = document.createElement("ul");
  historyList.className = "history-list";
  const completedSteps = [...stepsList].filter(s => s.complete).reverse();
  completedSteps.forEach(s => {
    const li = document.createElement("li");
    li.className = "history-item";
    const strong = document.createElement("strong");
    strong.textContent = `${s.label} — ${s.location || "Giftora Demo Hub"}`;
    const span = document.createElement("span");
    span.textContent = `${s.time} · ${s.note || "Updated in demo tracker."}`;
    li.append(strong, span);
    historyList.append(li);
  });

  rightCard.append(courierTitle, courierBox, historyList);
  dashboardGrid.append(mapCard, rightCard);

  const children = [summary, datesGrid, liveBanner, barTrack, stepsGrid, dashboardGrid];

  // 6. Delivery Confirmation Message when Delivered
  if (isDelivered) {
    const conf = document.createElement("div");
    conf.className = "delivery-confirmed-banner";
    const confMsg = document.createElement("span");
    confMsg.textContent = `🎁 Delivery Confirmed! Order #${activeOrderState.id} (${d.productName || "Gift"}) has arrived safely at ${d.destinationZone || "the demo destination"}.`;
    conf.append(confMsg);
    children.push(conf);
  }

  // 7. Footer Actions: Download Demo Invoice + Search Another Order
  const footerActions = document.createElement("div");
  footerActions.className = "tracking-footer-actions";
  const invoiceBtn = document.createElement("button");
  invoiceBtn.type = "button";
  invoiceBtn.className = "button button-dark";
  invoiceBtn.textContent = "Download Demo Invoice ↓";
  invoiceBtn.addEventListener("click", () => downloadDemoInvoice(activeOrderState));

  const searchAnotherBtn = document.createElement("button");
  searchAnotherBtn.type = "button";
  searchAnotherBtn.className = "button button-ghost";
  searchAnotherBtn.textContent = "Search Another Order";
  searchAnotherBtn.addEventListener("click", () => {
    clearTrackingTimers();
    activeOrderState = null;
    result.hidden = true;
    $("#orderId").value = "";
    $("#trackingFeedback").textContent = "Enter an Order ID above (e.g. GFT1024, GFT2048, or GFT3096).";
    $("#orderId").focus();
  });

  footerActions.append(invoiceBtn, searchAnotherBtn);
  children.push(footerActions);

  result.replaceChildren(...children);
}

function activateOrderInTracker(order, feedbackText) {
  const feedback = $("#trackingFeedback");
  feedback.textContent = feedbackText;
  feedback.style.color = "#55734d";

  initialOrderSnapshot = JSON.parse(JSON.stringify(order));
  activeOrderState = JSON.parse(JSON.stringify(order));
  activeOrderState.etaSeconds = order.details?.etaSeconds ?? (order.details?.etaMinutes || 25) * 60;
  activeOrderState.lastUpdated = formatNowTime();
  autoSimEnabled = !activeOrderState.steps.every(s => s.complete);

  renderTrackingResult();
  startTrackingTimers();
}

async function loadRecentVisitorOrders() {
  const row = $("#recentOrdersRow");
  const chips = $("#recentOrdersChips");
  if (!row || !chips) return;
  try {
    const orders = await apiRequest("/orders");
    chips.replaceChildren();
    if (!Array.isArray(orders) || !orders.length) {
      row.hidden = true;
      return;
    }
    orders.forEach(o => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.textContent = `${o.id} · ${o.status}`;
      btn.addEventListener("click", () => {
        $("#orderId").value = o.id;
        lookupOrder(o.id);
      });
      chips.append(btn);
    });
    row.hidden = false;
  } catch (err) {
    row.hidden = true;
  }
}

async function lookupOrder(rawId) {
  const id = String(rawId || "").trim().toUpperCase();
  const feedback = $("#trackingFeedback");
  const result = $("#trackingResult");

  clearTrackingTimers();

  if (!id) {
    feedback.textContent = "Please enter an Order ID to track (e.g. GFT1024).";
    feedback.style.color = "#9a4538";
    result.hidden = true;
    return;
  }
  if (!/^[A-Z0-9-]{4,20}$/.test(id)) {
    feedback.textContent = "Invalid Order ID format. Use 4–20 letters or numbers (e.g. GFT1024, GFT2048, GFT3096).";
    feedback.style.color = "#9a4538";
    result.hidden = true;
    return;
  }

  feedback.textContent = "Loading live delivery tracking...";
  feedback.style.color = "#765746";
  result.hidden = true;

  try {
    const order = await apiRequest(`/orders/${encodeURIComponent(id)}`);
    const note = order.autoProgress
      ? "Live demo order loaded — syncing real-time stage updates from server."
      : order.demo
        ? "Sample order loaded. Live simulation advances through demo stages automatically."
        : "Order found.";
    activateOrderInTracker(order, note);
  } catch (error) {
    feedback.textContent = error.message;
    feedback.style.color = "#9a4538";
  }
}

$("#trackingForm").addEventListener("submit", event => {
  event.preventDefault();
  lookupOrder($("#orderId").value);
});

$$("[data-sample-order]").forEach(btn => {
  btn.addEventListener("click", () => {
    const sampleId = btn.dataset.sampleOrder;
    $("#orderId").value = sampleId;
    lookupOrder(sampleId);
  });
});

// Occasion reminders with quick presets & "Find gift" jump
let occasionReminders = [];

function localDateFromInput(value) {
  const parts = value.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return date.getFullYear() === parts[0] && date.getMonth() === parts[1] - 1 && date.getDate() === parts[2] ? date : null;
}

function daysUntil(dateValue) {
  const target = localDateFromInput(dateValue);
  if (!target) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / 86400000);
}

function renderOccasionReminders() {
  const list = $("#occasionList");
  list.replaceChildren();
  occasionReminders.sort((a, b) => a.date.localeCompare(b.date));

  if (!occasionReminders.length) {
    const empty = document.createElement("li");
    empty.className = "occasion-empty";
    empty.textContent = "No reminders yet. Add a special date above.";
    list.append(empty);
    return;
  }

  occasionReminders.forEach(reminder => {
    const item = document.createElement("li");
    item.className = "occasion-item";

    const main = document.createElement("div");
    main.className = "occasion-item-main";
    const title = document.createElement("strong");
    title.textContent = reminder.label;
    const dateEl = document.createElement("small");
    dateEl.textContent = localDateFromInput(reminder.date)?.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) || reminder.date;
    main.append(title, dateEl);

    const actions = document.createElement("div");
    actions.className = "occasion-item-actions";

    const days = daysUntil(reminder.date);
    const pill = document.createElement("span");
    pill.className = "countdown-pill" + (days !== null && days <= 7 && days >= 0 ? " is-soon" : "");
    pill.textContent = days === 0 ? "Today!" : days === 1 ? "Tomorrow" : days > 1 ? `${days} days left` : "Date passed";

    const shopBtn = document.createElement("button");
    shopBtn.type = "button";
    shopBtn.className = "chip-btn";
    shopBtn.textContent = "Find gift ↗";
    shopBtn.addEventListener("click", () => {
      const lower = reminder.label.toLowerCase();
      const cat = lower.includes("anniversary") ? "Anniversary" : lower.includes("birthday") ? "Birthday" : "all";
      $("#categoryFilter").value = cat;
      applyFilters();
      $("#gifts").scrollIntoView({ behavior: "smooth" });
      showToast(`Showing gift ideas for ${reminder.label}`);
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-reminder";
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove reminder for ${reminder.label}`);
    remove.addEventListener("click", async () => {
      try {
        await apiRequest(`/reminders/${encodeURIComponent(reminder.id)}`, { method: "DELETE" });
        occasionReminders = occasionReminders.filter(i => String(i.id) !== String(reminder.id));
        renderOccasionReminders();
        $("#occasionFeedback").textContent = "Reminder removed from your account.";
      } catch (error) {
        $("#occasionFeedback").textContent = error.message;
      }
    });

    actions.append(pill, shopBtn, remove);
    item.append(main, actions);
    list.append(item);
  });
}

async function loadOccasionReminders() {
  try {
    occasionReminders = await apiRequest("/reminders");
    renderOccasionReminders();
  } catch (error) {
    $("#occasionFeedback").textContent = "Connect to the Giftora server to load saved reminders.";
    renderOccasionReminders();
  }
}

function todayAsInputDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

$("#occasionDate").min = todayAsInputDate();

$$(".occasion-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    $("#occasionLabel").value = chip.dataset.occasion;
    if (!$("#occasionDate").value) {
      const nextWeek = new Date(Date.now() + 7 * 86400000);
      const y = nextWeek.getFullYear();
      const m = String(nextWeek.getMonth() + 1).padStart(2, "0");
      const d = String(nextWeek.getDate()).padStart(2, "0");
      $("#occasionDate").value = `${y}-${m}-${d}`;
    }
    $("#occasionLabel").focus();
  });
});

$("#occasionForm").addEventListener("submit", async event => {
  event.preventDefault();
  const label = $("#occasionLabel").value.trim();
  const date = $("#occasionDate").value;
  const chosen = localDateFromInput(date);
  const feedback = $("#occasionFeedback");
  if (label.length < 2 || !chosen) {
    feedback.textContent = "Enter an occasion name and choose a valid date.";
    return;
  }
  if (daysUntil(date) < 0) {
    feedback.textContent = "Choose today or a future date.";
    return;
  }
  if (occasionReminders.some(item => item.label.toLowerCase() === label.toLowerCase() && item.date === date)) {
    feedback.textContent = "That reminder already exists.";
    return;
  }
  try {
    const saved = await apiRequest("/reminders", { method: "POST", body: JSON.stringify({ label, date }) });
    occasionReminders.push(saved);
    renderOccasionReminders();
    feedback.textContent = "Reminder saved to the Giftora database.";
    event.target.reset();
  } catch (error) {
    feedback.textContent = error.message;
  }
});

loadOccasionReminders();

// Newsletter demo interaction
$("#newsletterForm").addEventListener("submit", event => {
  event.preventDefault();
  const email = $("#newsletterEmail").value.trim();
  $("#newsletterFeedback").textContent = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? "Thanks! This demo did not subscribe or send your email."
    : "Please enter a valid email address.";
  event.target.reset();
});

// Giftora Secret Surprise Easter Egg (hidden until header logo is clicked)
const SECRET_SURPRISES = [
  {
    badge: "MYSTERY RECOMMENDATION",
    title: "Signature Luxury Hamper",
    description: "Our atelier picked a tiered keepsake hamper dressed in hand-tied satin ribbon — ideal for leaving an unforgettable impression.",
    image: "assets/images/luxury-gift-box.jpg",
    alt: "Stacked luxury presentation gift boxes on a brass table",
    category: "Luxury Hampers",
    highlightLabel: "Mystery Highlight: Complimentary custom wax seal & handwritten card note (demo)."
  },
  {
    badge: "BIRTHDAY IDEA",
    title: "Personalized Birthday Surprise",
    description: "Pair our Birthday Surprise Box with rose wrapping, a gold ribbon and their name calligraphed inside the lid.",
    image: "assets/images/birthday-hamper.jpg",
    alt: "Festive birthday gift box with satin gold ribbon and confetti",
    category: "Birthday",
    highlightLabel: "Idea Tip: Try \"Wishing you the brightest birthday filled with joy!\" in our Gift Studio."
  },
  {
    badge: "ROMANTIC ANNIVERSARY",
    title: "Evening Blooms & Keepsake Note",
    description: "Celebrate shared chapters with our Anniversary Hamper — blush floral stems, artisan cups and a rose-tinted card.",
    image: "assets/images/anniversary-gift.jpg",
    alt: "Romantic bouquet of pink peony tulips tied with cream ribbon",
    category: "Anniversary",
    highlightLabel: "Pairing Tip: Choose velvet brown ribbon with a ♡ wax seal in the studio."
  },
  {
    badge: "DEMO PRIVILEGE (10% OFF)",
    title: "Fictional 10% Demo Privilege",
    description: "Enjoy a playful fictional 10% demo perk for discovering Giftora's hidden surprise! Note: demo only — no real checkout or payment is active.",
    image: "assets/images/hero-gift-hamper.jpg",
    alt: "Luxury cream craft gift box tied with a satin gold ribbon",
    category: "all",
    couponCode: "GIFTORA10"
  },
  {
    badge: "CHOCOLATE HAMPER",
    title: "Luxury Artisan Chocolate Hamper",
    description: "Handcrafted hazelnut pralines and velvety dark cocoa truffles paired with delicate pressed blooms.",
    image: "assets/images/chocolate-flower-bouquet.jpg",
    alt: "Assorted luxury artisan chocolate pralines in a gold gift box",
    category: "Chocolate & Flowers",
    highlightLabel: "Sweet Pairing: Matches beautifully with a sage-wrapped greeting card."
  },
  {
    badge: "GREETING MESSAGE",
    title: "A Keepsake Note Ready to Send",
    description: "\"Some moments deserve more than words — here is a little box of warmth, gratitude and memories made to stay.\"",
    image: "assets/images/photo-frame.jpg",
    alt: "Minimalist cream tabletop photo frame in warm sunlight",
    category: "Thank You",
    greetingNote: "Some moments deserve more than words — here is a little box of warmth and memories."
  },
  {
    badge: "SPECIAL OCCASION",
    title: "Festive Diya & Mithai Celebration",
    description: "Bring warmth to upcoming celebrations with handcrafted terracotta diyas, saffron mithai and marigold accents.",
    image: "assets/images/festival-gift.jpg",
    alt: "Traditional lit terracotta diya beside yellow marigold blooms",
    category: "Festival",
    highlightLabel: "Occasion Tip: Save upcoming festive dates in our Occasion Reminder below."
  },
  {
    badge: "MYSTERY COLLECTION",
    title: "Exclusive Atelier Collector's Edit",
    description: "A curated pairing from our signature scent and accessory vault — oud & amber fragrance alongside timeless finishes.",
    image: "assets/images/perfume-beauty-set.jpg",
    alt: "Luxury gold-topped perfume bottle atop a cream presentation box",
    category: "Perfumes & Beauty",
    highlightLabel: "Collection Note: Explore both Oud & Velvet and Heritage Timepiece in our catalog."
  }
];

(function initSecretSurprise() {
  const trigger = $("#brandSurpriseTrigger");
  const modal = $("#secretSurpriseModal");
  if (!trigger || !modal) return;

  const closeBtn = $("#closeSurpriseBtn");
  const openBtn = $("#openSurpriseBtn");
  const anotherBtn = $("#anotherSurpriseBtn");
  const exploreBtn = $("#exploreSurpriseGiftsBtn");
  const stage = $("#secretStage");
  const mysteryBox = $("#secretMysteryBox");
  const revealCard = $("#surpriseRevealCard");
  const surprisePhoto = $("#surprisePhoto");
  const surpriseBadge = $("#surpriseBadge");
  const surpriseHeading = $("#surpriseHeading");
  const surpriseCopy = $("#surpriseCopy");
  const surpriseHighlight = $("#surpriseHighlightBox");

  if (surprisePhoto) attachImageFallback(surprisePhoto);

  let lastSurpriseIdx = -1;
  let lastFocusedEl = null;
  let currentCategory = "all";
  let closeTimer = null;

  function getFocusableElements() {
    return $$(
      'button:not([disabled]):not([hidden]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      modal
    ).filter(el => el.offsetParent !== null && !el.closest("[hidden]"));
  }

  function renderSurprise(index) {
    const item = SECRET_SURPRISES[index];
    lastSurpriseIdx = index;
    currentCategory = item.category || "all";

    if (surprisePhoto) {
      delete surprisePhoto.dataset.fallbackApplied;
      surprisePhoto.src = item.image || FALLBACK_IMAGE;
      surprisePhoto.alt = item.alt || item.title;
    }
    surpriseBadge.textContent = item.badge;
    surpriseHeading.textContent = item.title;
    surpriseCopy.textContent = item.description;

    surpriseHighlight.replaceChildren();
    if (item.couponCode) {
      const text = document.createElement("span");
      const label = document.createTextNode("Demo Code: ");
      const codeStrong = document.createElement("strong");
      codeStrong.textContent = item.couponCode;
      const note = document.createTextNode(" (Fictional 10% demo only)");
      text.append(label, codeStrong, note);

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "chip-btn";
      copyBtn.textContent = "Copy demo code";
      copyBtn.addEventListener("click", () => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(item.couponCode).catch(() => {});
        }
        copyBtn.textContent = "Copied! (Demo)";
        showToast("Copied fictional demo code GIFTORA10.");
      });
      surpriseHighlight.append(text, copyBtn);
      surpriseHighlight.hidden = false;
    } else if (item.greetingNote) {
      const noteSpan = document.createElement("span");
      noteSpan.textContent = "Send this greeting directly to the Live Gift Studio:";
      const useBtn = document.createElement("button");
      useBtn.type = "button";
      useBtn.className = "chip-btn";
      useBtn.textContent = "Use in Studio ✦";
      useBtn.addEventListener("click", () => {
        $("#giftMessage").value = item.greetingNote.slice(0, 100);
        updatePreview();
        closeSecretModal(false);
        $("#personalize").scrollIntoView({ behavior: "smooth" });
        showToast("Loaded surprise greeting into the Live Gift Studio.");
      });
      surpriseHighlight.append(noteSpan, useBtn);
      surpriseHighlight.hidden = false;
    } else if (item.highlightLabel) {
      const infoSpan = document.createElement("span");
      infoSpan.textContent = item.highlightLabel;
      surpriseHighlight.append(infoSpan);
      surpriseHighlight.hidden = false;
    } else {
      surpriseHighlight.hidden = true;
    }

    revealCard.hidden = false;
    revealCard.style.animation = "none";
    void revealCard.offsetWidth;
    revealCard.style.animation = "";
  }

  function pickRandomIndex() {
    let next = Math.floor(Math.random() * SECRET_SURPRISES.length);
    if (SECRET_SURPRISES.length > 1 && next === lastSurpriseIdx) {
      next = (next + 1 + Math.floor(Math.random() * (SECRET_SURPRISES.length - 1))) % SECRET_SURPRISES.length;
    }
    return next;
  }

  function resetToMysteryBox() {
    mysteryBox.classList.remove("is-opened");
    stage.classList.remove("is-compact");
    openBtn.hidden = false;
    revealCard.hidden = true;
  }

  function openSecretModal() {
    window.clearTimeout(closeTimer);
    lastFocusedEl = document.activeElement;
    resetToMysteryBox();
    modal.hidden = false;
    document.body.classList.add("modal-lock");
    requestAnimationFrame(() => {
      modal.classList.add("is-visible");
      openBtn.focus();
    });
  }

  function closeSecretModal(restoreFocus = true) {
    if (modal.hidden) return;
    modal.classList.remove("is-visible");
    document.body.classList.remove("modal-lock");
    closeTimer = window.setTimeout(() => {
      modal.hidden = true;
      if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
        lastFocusedEl.focus();
      }
    }, prefersReducedMotion() ? 10 : 280);
  }

  trigger.addEventListener("click", event => {
    event.preventDefault();
    openSecretModal();
  });

  openBtn.addEventListener("click", () => {
    mysteryBox.classList.add("is-opened");
    stage.classList.add("is-compact");
    openBtn.hidden = true;
    launchConfetti("gold");
    renderSurprise(pickRandomIndex());
    anotherBtn.focus();
  });

  anotherBtn.addEventListener("click", () => {
    launchConfetti("gold");
    renderSurprise(pickRandomIndex());
  });

  exploreBtn.addEventListener("click", () => {
    const targetCat = currentCategory;
    closeSecretModal(false);
    $("#productSearch").value = "";
    $("#categoryFilter").value = targetCat;
    spotlightId = null;
    applyFilters();
    window.setTimeout(() => {
      $("#gifts").scrollIntoView({ behavior: "smooth" });
    }, 120);
  });

  closeBtn.addEventListener("click", () => closeSecretModal(true));
  $$("[data-close-surprise]", modal).forEach(el => {
    el.addEventListener("click", () => closeSecretModal(true));
  });

  document.addEventListener("keydown", event => {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeSecretModal(true);
      return;
    }
    if (event.key === "Tab") {
      const focusable = getFocusableElements();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();

// Initial render & backend sync
renderCategoryShowcase();
renderProducts(products);
updatePreview();
(async function initializeBackendData() {
  try {
    const serverProducts = await apiRequest("/products");
    if (Array.isArray(serverProducts) && serverProducts.length) products = serverProducts;
    backendAvailable = true;
    renderCategoryShowcase();
    renderProducts(products);
    updatePreview();
    await syncWishlistFromBackend();
    await loadRecentVisitorOrders();
  } catch (error) {
    console.warn("Giftora backend is offline. Static catalogue remains available.", error.message);
    showToast("Preview mode: start the backend for database features.");
  }
})();
