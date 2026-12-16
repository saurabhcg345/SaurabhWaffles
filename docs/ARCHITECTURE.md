# SAURABH WAFFLES — Frontend Architecture & Component Guide

> **Tagline:** *Happiness, served warm.*  
> **Stack:** Semantic HTML5 · CSS3 Design Tokens · Modular Vanilla JavaScript (Zero Backend, Zero Build Step)  
> **Currency:** Indian Rupees (`₹`) exclusively across all data, UI cards, and structured schema.

---

## 1. Directory & 31-Page Site Map

Every existing folder and HTML starter file in the repository is preserved and mapped into three clean path depths:

| Depth | Directory | `data-root` | Pages |
| :--- | :--- | :--- | :--- |
| **0 (Root)** | `/` | `.` | `index.html` (1) |
| **1 (Core)** | `/pages/` | `..` | `menu.html`, `our-story.html`, `our-ingredients.html`, `gallery.html`, `contact.html` (5) |
| **2 (Menu Categories)** | `/pages/menu/` | `../..` | `classic-waffles.html`, `chocolate-waffles.html`, `signature-waffles.html`, `brownie-waffles.html`, `fruit-waffles.html`, `waffle-combos.html` (6) |
| **2 (Products)** | `/pages/products/` | `../..` | `belgian-classic.html`, `berry-bliss.html`, `brownie-blast.html`, `caramel-crunch.html`, `dark-chocolate-delight.html`, `nutella-crunch.html`, `oreo-overload.html`, `saurabh-special.html`, `sizzling-chocolate.html`, `strawberry-dream.html` (10) |
| **2 (Customer)** | `/pages/customer/` | `../..` | `build-your-own-waffle.html`, `faq.html`, `find-store.html`, `franchise-enquiry.html`, `offers.html`, `order-online.html`, `reviews.html` (7) |
| **2 (Legal)** | `/pages/legal/` | `../..` | `privacy-policy.html`, `terms-and-conditions.html` (2) |

**Total:** 31 HTML pages (`1 + 5 + 6 + 10 + 7 + 2 = 31`).

---

## 2. How Shared Components Work Without a Backend

### Why `fetch()` and `<script type="module">` are intentionally avoided
In static open-source templates, developers frequently double-click `index.html` directly from the filesystem (`file://`) or host the folder on a subpath (e.g., `username.github.io/SaurabhWaffles/`).
- `fetch('components/header.html')` is blocked by browser CORS policies on `file://`.
- `<script type="module">` is likewise blocked by CORS on `file://`.
- Root-relative URLs (`/css/style.css`, `/pages/menu.html`) break on both `file://` and subpath deployments.

### The Zero-Backend Solution Used Here
1. **Explicit Root Depth Declaration (`data-root`)**  
   Every HTML page declares its depth relative to the project root on `<body>`:
   - `index.html` → `<body data-root="." data-page="home" data-section="home">`
   - `pages/*.html` → `<body data-root=".." data-page="menu" data-section="menu">`
   - `pages/*/*.html` → `<body data-root="../.." data-page="nutella-crunch" data-section="menu">`

2. **Semantic Mount Landmarks**  
   Every HTML page keeps lightweight semantic landmarks in its markup:
   ```html
   <header id="site-header" class="site-header" role="banner"></header>
   <main id="main-content">...</main>
   <footer id="site-footer" class="site-footer" role="contentinfo"></footer>
   ```

3. **Single-Source Component Renderers (`components/header.js` & `components/footer.js`)**  
   On `DOMContentLoaded`, `js/main.js` reads `document.body.dataset.root`, `dataset.page`, and `dataset.section`, then invokes:
   - `SaurabhWaffles.components.renderHeader({ root, page, section })`
   - `SaurabhWaffles.components.renderFooter({ root, page })`
   Every link (`href`) and image (`src`) inside the header, mobile drawer, and footer is dynamically prefixed using the page's `root` (`.` / `..` / `../..`) so there are zero broken links at any depth.

4. **Safe Classic Script Stack**  
   Each page loads the shared scripts in dependency order using its relative prefix:
   ```html
   <!-- Example for Depth-2 pages (e.g. pages/products/saurabh-special.html) -->
   <script src="../../data/categories.js"></script>
   <script src="../../data/products.js"></script>
   <script src="../../components/header.js"></script>
   <script src="../../components/footer.js"></script>
   <script src="../../js/navigation.js"></script>
   <script src="../../js/products.js"></script>
   <script src="../../js/main.js"></script>
   ```

---

## 3. Global CSS Design System (`css/style.css` + `css/responsive.css`)

- **Palette Tokens:**
  - Chocolate Brown: `--color-cocoa-950` (`#1a0e08`), `--color-cocoa-900` (`#2c1810`), `--color-cocoa-800` (`#3e2418`), `--color-cocoa-700` (`#563425`)
  - Warm Cream: `--color-cream-50` (`#fefbf7`), `--color-cream-100` (`#f9f2e7`), `--color-cream-200` (`#f1e4d1`)
  - Caramel Gold: `--color-caramel-600` (`#9f6719`), `--color-caramel-500` (`#c88a32`), `--color-caramel-400` (`#dea34b`), `--color-caramel-100` (`#fbf0dc`)
  - Complementary Accents: Berry (`#9a3742`), Pure Veg Sage (`#2e6b40`)
- **Typography:** `Playfair Display` (display/editorial serif) paired with `Plus Jakarta Sans` (high-legibility geometric sans-serif), backed by native system stacks.
- **Reusable UI Primitives:** `.btn` (`--primary`, `--caramel`, `--outline`, `--outline-inverse`, `--ghost`), `.badge`, `.category-card`, `.product-card`, `.filter-pill`, `.review-card`, `.visit-card`, `.veg-mark`.
- **Responsive Breakpoints (`css/responsive.css`):** `<= 1140px`, `<= 992px` (switches desktop nav to accessible slide-over drawer), `<= 768px`, `<= 540px`, plus `prefers-reduced-motion` and `@media print`.

---

## 4. Template Boilerplate for Subsequent Nested Pages

When building any of the remaining 30 pages in `pages/`:
1. Replace `./` asset/script paths with `../` (Depth 1) or `../../` (Depth 2).
2. Set `<body data-root=".." data-page="..." data-section="...">` (or `../..`).
3. Include `#site-header` and `#site-footer` mounts.
4. Keep all prices formatted via `SaurabhWaffles.products.formatINR(amount)` (`₹`).
