# Master Prompt — Lokaparo E-Commerce Platform

> A production-grade, fully functional e-commerce platform for **Lokaparo**, an Assamese jewelry and clothing brand celebrating the craft heritage of Assam.

---

## The Prompt

You are building a production-grade, fully functional e-commerce platform for **"Lokaparo"** — a premium Assamese jewelry and clothing brand rooted in the cultural heritage of Assam. The brand draws its visual identity from two iconic Assamese symbols: the **Gamusa** (the sacred red-and-white handwoven cloth) and **Muga Silk** (the golden, lustrous natural silk unique to Assam). The tech stack is strictly: Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Supabase (Auth + Database + Storage), and Razorpay for payments. The project must be deployable to Vercel with zero configuration issues.

**This is NOT a template or mockup. Every feature must be wired to Supabase and fully functional.**

---

## Section 1 — UI Design System

The UI must look like it was designed by a top-tier South Asian design agency. The aesthetic must honor Assamese handloom culture while feeling contemporary, editorial, and premium. Think: the warmth of muga silk, the bold spirit of the gamusa, and the silence of Majuli in the morning.

**Brand Name:** Lokaparo (লোকাপাৰো) — meaning "folk bird" or "bird of the people" in Assamese, evoking freedom, indigenous craft, and cultural pride.

**Brand Tagline:** "Woven from the Earth. Worn with Pride."

All headings should optionally support Assamese script (Unicode) alongside English using the Google Font **"Noto Serif"** for Assamese script rendering.

---

### Typography

- **Hero headings & product titles:** "Cormorant Garamond" (serif) at weights 300 and 600
- **Body text:** "DM Sans" — clean, modern, highly legible
- **Labels & badges:** "DM Sans" uppercase with `letter-spacing: 0.12em`
- **Assamese script:** "Noto Serif" for all Assamese Unicode text

**Font sizes:**

| Element | Size |
|---|---|
| Hero headings | 60–76px |
| Section headings | 36–46px |
| Product titles | 18–22px (Cormorant Garamond) |
| Body text | 15–16px (DM Sans) |
| Captions / labels | 11–13px uppercase tracked-out |
| Assamese subheadings | 60–70% of English heading size, Noto Serif, color `#B5541A` |

**Line height:** 1.15 for headings, 1.7 for body. Never use default line heights.

---

### Color Palette — Gamusa & Muga Silk

**Primary palette:**

| Token | Value | Usage |
|---|---|---|
| Page background | `#FAF7F2` | Warm ivory — undyed handloom base |
| Secondary background | `#F3EDE3` | Cream — bleached muga thread |
| Card background | `#FFFFFF` | Pure white for product cards |
| Primary text | `#1C1410` | Deep ink — like block print on cotton |
| Secondary text | `#6B5C4E` | Warm brown — aged gamusa thread |

**Gamusa palette (bold, sacred, celebratory):**

| Token | Value | Usage |
|---|---|---|
| Gamusa Red | `#C0392B` | CTAs, active states, badges, sale prices, all primary interactive elements |
| Gamusa Red hover | `#A93226` | Darkened state on hover |
| Gamusa Red light bg | `#FDECEA` | Tag backgrounds, alert tones |
| Gamusa White | `#FDFCFB` | The white of the gamusa weave |
| Gamusa border red | `rgba(192, 57, 43, 0.15)` | Card borders on hover |

**Muga Silk palette (warm, golden, luxurious):**

| Token | Value | Usage |
|---|---|---|
| Muga Gold | `#C9973A` | Star ratings, wishlist hearts, premium badges, Best Seller tags, dividers |
| Muga Gold light | `#F5E6C8` | Featured section backgrounds, promotional banners |
| Muga Gold deep | `#9A6F28` | Text on gold backgrounds, hover states |
| Muga Silk sheen | `linear-gradient(135deg, #E8C96A 0%, #C9973A 50%, #9A6F28 100%)` | Premium product badges, Muga Collection labels |

**Neutral tones:**

| Token | Value |
|---|---|
| Border default | `rgba(28, 20, 16, 0.08)` |
| Border hover | `rgba(192, 57, 43, 0.2)` |
| Divider | `#E8DDD3` |
| Skeleton base | `#EDE7DF` |
| Skeleton shimmer | `#F7F1EB` |

**Semantic colors:**

| Token | Value | Note |
|---|---|---|
| Success | `#1E7E4B` | Forest green — like Assam's tea fields |
| Warning | `#C9973A` | Reuse Muga Gold |
| Destructive | `#C0392B` | Reuse Gamusa Red |
| Info | `#1A5276` | Deep indigo-blue — like the Brahmaputra at dusk |

---

### Card & Container Styling

```css
background: #FFFFFF;
border: 1px solid rgba(28, 20, 16, 0.07);
box-shadow: 0 1px 3px rgba(28,20,16,0.04), 0 4px 16px rgba(28,20,16,0.04);
border-radius: 4px;

/* On hover */
border-color: rgba(192, 57, 43, 0.18);
box-shadow: 0 4px 24px rgba(192,57,43,0.08);
```

---

### Decorative Design Motifs

- Use SVG geometric motifs inspired by **gamusa weave patterns** (repeating diamond grids, cross-stitch borders) as subtle section dividers, hero overlays, and watermarks at **3–5% opacity** in `#C0392B`
- A thin horizontal border made of a repeating gamusa-inspired SVG pattern (alternating red diamonds) separates major sections on the homepage
- Category and collection badges use a textured fabric-feel background via CSS noise overlay or SVG filter — not flat color blocks
- **"New Arrival"** badge: Gamusa Red background, white text
- **"Best Seller"** badge: Muga Gold gradient, deep gold text
- **"Handcrafted"** badge: warm tan `#8B6F47` with embossed inset shadow

---

### Spacing & Layout

- **Grid system:** 8px base unit. All padding, margins, and gaps must be multiples of 8
- **Max content width:** 1440px, centered
- **Horizontal page padding:** 64px desktop / 24px mobile
- **Section vertical padding:** 96–128px (never less than 64px between major sections)
- **Product grid:** 4 columns desktop / 2 tablet / 1 mobile (clothing); 4 desktop / 2 mobile (jewelry)
- **Grid gap:** 24px. No masonry layouts. Consistent row heights
- **Section headings:** left-aligned on desktop, centered on mobile

---

### Micro-Interactions & Animations (Framer Motion)

Every interaction must feel handcrafted — deliberate, warm, never flashy. Inspired by the slow reveal of a folded gamusa, the drape of muga silk.

**Page transitions**
AnimatePresence wraps the entire app. Pages fade in (`opacity: 0→1`) and rise (`y: 24→0`) over `0.5s` with ease `[0.22, 1, 0.36, 1]`.

**Product card hover**
Image scales to `1.04` over `0.6s` with `cubic-bezier(0.4, 0, 0.2, 1)`. A second lifestyle shot crossfades in at `0.3s`. "Quick Add" button rises from below (`y: 16→0`, `opacity: 0→1`) with `0.12s` delay. A thin Gamusa Red bottom border animates in (`scaleX: 0→1` from center) on hover.

**Add-to-cart flying animation**
A ghost clone of the product image (`position: fixed`) arcs toward the cart icon via a bezier path. It scales `1→0.15`, rotates `8deg`, fades to `0`. Cart icon bounces (`scale: 1→1.25→1`, `spring stiffness: 380`, `damping: 14`). A `+1` badge pops in with `scale: 0→1.2→1`. Use Framer Motion `useAnimation` for full orchestration.

**Button interactions**
`whileTap` scale: `0.96`. Hover: `background-color` transition `0.18s`. Primary CTA (Gamusa Red) has a shimmer sweep — a lighter red diagonal band animates across on hover via `background-position` shift over `0.5s`.

**Muga Collection shimmer badge**
A golden highlight band sweeps left-to-right every `3s` using a keyframe animation on `background-position`.

**Scroll-triggered reveals**
All sections and product cards use Framer Motion `whileInView`. `staggerChildren: 0.07` for grids. Animation: `opacity: 0→1`, `y: 32→0` over `0.65s`. Viewport threshold: `0.15`.

**Cart drawer**
Slides in from right (`x: "100%"→0`) with backdrop `opacity: 0→0.5` and `backdrop-filter: blur(4px)`. Items stagger in (`staggerChildren: 0.06`). Item removal: `opacity→0`, `height→0`, `x→40` over `0.3s` before DOM removal.

**Image gallery on PDP**
`AnimatePresence mode="wait"` for main image crossfade. Mobile: swipeable via Framer Motion `drag` with `dragConstraints`. Pinch-to-zoom on mobile. Supports up to 8 images.

**Skeleton loading**
Shimmer gradient from `#EDE7DF → #F7F1EB → #EDE7DF` animated via `background-position` at `1.5s` cycle. Zero layout shift on all dynamic zones.

**Toast notifications**
Slide in from top-right (`x: 120→0`, `opacity: 0→1`). Auto-dismiss after `3.5s`. Shrinking progress bar at bottom: Gamusa Red for errors, Muga Gold for success, Forest Green for order confirmed. Exit: slide right and fade.

**Navigation sticky behavior**
Header shrinks from `80px` to `58px` on scroll. Background transitions from transparent to `#FAF7F2` with `backdrop-blur(12px)` and a bottom border that fades in.

**Mobile nav**
Full-screen overlay, background `#FAF7F2`. Nav links stagger in from left (`x: -24→0`, `opacity: 0→1`). A gamusa-pattern SVG decorates the bottom-right corner at low opacity.

**Section dividers**
SVG row of gamusa weave diamonds animates `scaleX: 0→1` when scrolled into view between major homepage sections.

**Wishlist heart**
Unfilled heart scales `0.8→1.15→1` and fills with Muga Gold on add. A small burst of 5–6 dots in Gamusa Red and Muga Gold explodes from the center. Reverse animation on remove.

---

### Component Quality Rules

- All images use `next/image` with aspect ratios `3:4` portrait (clothing) and `1:1` square (jewelry). Priority loading on above-fold. `blurDataURL` placeholder on all images.
- Floating label inputs: label starts inside the field and floats up on focus or when filled. Label color `#6B5C4E`, active label color `#C0392B`.
- Focus-visible ring: `2px solid #C0392B`, `2px offset`, on all interactive elements.
- Every clickable element has `cursor-pointer` plus hover and active states.
- Empty states use custom illustrated SVGs of a stylized Lokaparo bird with warm, encouraging copy.
- All currency displays use Indian Rupee (₹) with Indian number formatting (e.g., ₹1,25,000).
- Product material fields support Assamese craft terminology as autocomplete suggestions: Muga Silk, Pat Silk, Eri Silk, Cotton Gamusa, Mekhela Chador, Jaapi-inspired, Dhol-motif.
- Mobile responsive at 375px, 768px, and 1440px.

---

## Section 2 — Storefront Pages & Features

### Homepage

**Announcement Bar**
Above the header. Gamusa Red (`#C0392B`) background, white text.
Example: `"Free shipping on orders above ₹999 · Handcrafted in Assam 🪡"`

**Hero Section**
Full-width editorial lifestyle image — a woman in muga silk mekhela chador standing in a mustard field, or hands weaving on a traditional loom. Overlay: semi-transparent warm-ivory gradient from bottom. Animated headline in Cormorant Garamond with word-by-word stagger reveal. Optional Assamese subheading in Noto Serif, Gamusa Red. CTA: "Explore the Collection" in Gamusa Red with shimmer. Auto-rotating carousel of 3–4 slides (muga silk, gamusa jewelry, festive collection, artisan behind-the-scenes). Progress indicators: thin Gamusa Red line bars below the hero.

**Brand Story Strip**
Full-width muted cream (`#F3EDE3`) band with a single centered quote in Cormorant Garamond italic: *"From the looms of Sualkuchi to your wardrobe — every thread tells a story."* Animates in on scroll.

**Shop by Collection**
Horizontal scrollable row of category cards. Categories: Muga Silk, Gamusa Jewelry, Mekhela Chador, Silk Stoles, Bridal, Festive Edit, Men's. Each card is a full-bleed editorial image with category name overlaid in white Cormorant Garamond. Hover: image zooms to `1.06` and a red bottom border sweeps in.

**New Arrivals**
4-column product grid. Pulled from Supabase by `created_at` descending. "NEW" badge in Gamusa Red. Scroll-triggered stagger animation.

**The Muga Edit (Featured Collection)**
Full-width alternating layout — large editorial image on one side, product info and CTA on the other. Gold (`#C9973A`) accent. Background: Muga Gold light (`#F5E6C8`).

**Best Sellers**
Product grid sorted by total orders. "BEST SELLER" badge in Muga Gold gradient.

**Artisan Spotlight**
2-column section featuring a weaver or artisan. Left: portrait photo. Right: name, craft, region (e.g., "Minati Bora — Muga Silk Weaver, Sualkuchi"), short quote, "Read Their Story" link. Pulled from Supabase `artisans` table via `is_featured` toggle.

**Promotional Banner**
Full-width Gamusa Red gradient background. Countdown timer for active sales from Supabase admin settings. White text.

**Craft Heritage Section**
3-column icon and text section highlighting: "100% Handwoven", "GI-Tagged Muga Silk", "Artisan-Direct". Icons in hand-drawn SVG style in Gamusa Red.

**Customer Testimonials**
Cards from Supabase reviews table. Display customer name, location (e.g., "Priyanka D., Guwahati"), Muga Gold star rating, and review text. Infinite horizontal auto-scroll carousel.

**Instagram / Lifestyle Feed**
Grid of 6–8 lifestyle images uploaded via admin. Title: "Wear Lokaparo · Tag #Lokaparo". Hover: red overlay and Instagram icon.

**Newsletter Signup**
Warm cream background (`#F3EDE3`). Heading in Cormorant Garamond: "Join the Circle of Craft". Email input and Gamusa Red CTA. Store in Supabase `subscribers` table.

**Footer**
- Brand logo (dynamic from admin) and tagline
- Navigation columns: Shop, Collections, Help, Company
- Social icons: Instagram, Facebook, YouTube, Pinterest
- Payment icons: UPI, Razorpay, Visa, Mastercard, Net Banking
- GI Tag badge and "Made in Assam 🪡" text
- Copyright and policy links
- Decorative gamusa pattern SVG strip at the very top of the footer
- Background: `#1C1410` (deep ink) · Text: `#F3EDE3` · Accent links: `#C9973A` (Muga Gold)

---

### Product Listing Page (PLP)

**Filters** — Sidebar on desktop, bottom sheet on mobile:

| Filter | Options |
|---|---|
| Category | Checkbox tree (e.g., Silk → Muga Silk / Pat Silk / Eri Silk) |
| Price range | Dual-thumb slider, ₹ Indian formatting |
| Material | Muga Silk, Pat Silk, Eri Silk, Cotton, Mixed |
| Occasion | Festive, Bridal, Casual, Daily Wear, Gift |
| Color | Swatches: gamusa-red, muga-gold, ivory, black, forest-green, indigo |
| Craft type | Handwoven, Hand-embroidered, Block-printed, Machine-woven |
| Size | XS, S, M, L, XL, XXL, Free Size |
| Rating | 4★ & above / 3★ & above |
| Availability | In Stock Only |

All filters update URL search params for shareable filtered URLs. Active filter chips have slide-and-fade-out remove animation.

**Sort dropdown:** Newest · Price Low to High · Price High to Low · Best Selling · Highest Rated · Most Reviewed

**Collection header:** When browsing a category (e.g., `/collections/muga-silk`), show a full-width editorial banner with category image, name in Cormorant Garamond, and a one-line craft description.

**Infinite scroll** with a spinning gamusa-diamond SVG loading spinner in Gamusa Red.

**Quick view modal:** Centered modal with `scale: 0.95→1` and fade. Shows swipeable image gallery, title, price, material, size selector, color selector, and add-to-cart. Background blur overlay.

---

### Product Detail Page (PDP)

**Breadcrumb:** Home › Collections › Muga Silk › [Product Title]

**Image gallery:**
- Large `3:4` portrait main image (clothing) or `1:1` (jewelry)
- Thumbnail strip on left side (desktop) / below image (mobile)
- Crossfade via `AnimatePresence mode="wait"`
- Hover zoom on desktop (CSS `transform` + `overflow: hidden`)
- Mobile: swipeable with Framer Motion `drag` + `dragConstraints`. Pinch-to-zoom.
- Supports up to 8 images
- A "Handcrafted" watermark SVG badge over the image at 8% opacity

**Product info (right column):**
- Title in Cormorant Garamond 26–30px weight 600
- Optional Assamese title below in Noto Serif 18px Gamusa Red
- SKU and material tag (e.g., "100% Muga Silk · GI Tagged") in uppercase DM Sans
- Muga Gold star rating and review count link
- Price in large `#1C1410`. Sale price in Gamusa Red with strikethrough on original and "Save ₹X" badge
- Short description in DM Sans
- Material and craft info pill tags: Handwoven · Sualkuchi · GI Certified

**Variant selectors:**
- Color: circular swatches with border and checkmark SVG on select
- Size: pill buttons. Out-of-stock: diagonal strikethrough, disabled, `cursor-not-allowed`
- "Size Guide" link → modal with Indian sizing chart

**Quantity selector:** Styled +/− buttons. Min: 1. Max: stock count.

**Care Instructions icon row:** Small icons for "Dry Clean Only", "Hand Wash Cold" etc.

**Add to Cart & Wishlist row:**
- Full-width "Add to Cart" in Gamusa Red with shimmer on hover and flying animation
- Heart wishlist icon button with Muga Gold fill animation
- Out-of-stock: disabled grey button + "Notify Me" link → email capture modal

**Trust row:** "Free Returns · Authenticity Guarantee · Artisan Made" icon strip

**Accordion sections:**
- Description (full rich text, may include weave technique history)
- Specifications (table: Material, Fabric Weight, Weave Type, Dimensions, Origin Region, Wash Care, SKU)
- Craft Story (the artisan or region behind this product)
- Shipping & Returns
- Reviews

**Customer Reviews section:**
- Star breakdown with 5 bars in Muga Gold gradient
- "Verified Purchase" badge in forest green
- Paginated review cards
- Review submission form with star picker, title, and body stored in Supabase `reviews` table

**Related Products:** Horizontal scrollable card row. Title: "Complete the Look" (clothing) / "You May Also Love" (jewelry).

---

### Cart Page / Cart Drawer

- Slide-over drawer from the right as primary interaction + dedicated `/cart` page
- Each item shows: product image (3:4), title, material, variant (color/size), unit price (₹), quantity adjuster, line total, remove button
- Craft tag on each item: `"🪡 Handwoven in Sualkuchi"`
- Coupon/promo code input with "Apply" — validates against Supabase `coupons` table
- Order summary: Subtotal · Discount (Gamusa Red) · Shipping · GST · **Total**
- "Proceed to Checkout" CTA — Gamusa Red, full-width, shimmer
- Empty cart state: Lokaparo bird SVG illustration + *"Your cart is empty — let's fix that."* + "Explore Collections" button

---

### Checkout Page

**Multi-step flow:** Shipping → Payment → Review Order

Step indicator: thin Gamusa Red progress line and numbered circles.

**Shipping form** with floating label inputs. Fields: Full Name, Email, Phone, Address Line 1, Address Line 2, City, State (Indian states dropdown), PIN Code, Country (India default).

**Shipping method selector** — radio cards pulled from Supabase `shipping_methods`:

| Method | Price | Estimated Delivery |
|---|---|---|
| Standard | ₹99 | 5–7 days |
| Express | ₹199 | 2–3 days |
| Free Shipping | ₹0 | 5–7 days (orders above ₹999) |

**Payment:** Razorpay supporting Card, UPI, Net Banking, and Wallets. Styled in Gamusa Red and DM Sans.

**Order review step:** Full summary of items, shipping address, payment method, and totals.

**Place Order:** Gamusa Red CTA → creates order in Supabase → processes Razorpay → on success updates to "confirmed" → redirects to confirmation page.

---

### Order Confirmation Page

- Animated SVG checkmark path draw in Gamusa Red (`stroke-dashoffset` animation)
- Muga Gold line: *"✦ Thank you for supporting Assamese craft ✦"*
- Order number, items summary, shipping address, estimated delivery
- CTAs: "Continue Shopping" (ghost button) · "View My Orders" (filled)
- Optional: "Share your Lokaparo look on Instagram" with pre-filled caption

---

### User Account Pages

**Sign In / Sign Up:** Supabase Auth with email + password plus Google OAuth. Smooth tab animation between Sign In and Sign Up.

**My Account Dashboard:** Welcome with user name. Sidebar nav (desktop) / tab bar (mobile). Sections: My Orders · Wishlist · Addresses · Profile · Size Guide · My Measurements.

**Order History:** Card list with order number, date, items count, total (₹), and color-coded status badge:

| Status | Color |
|---|---|
| Pending | Yellow |
| Processing | Orange |
| Shipped | Blue |
| Delivered | Green |
| Cancelled | Red |

**Order Detail:** Items, shipping info, tracking timeline, "Download Invoice" button (PDF generation).

**Address Book:** CRUD Indian addresses. Default address selector. State dropdown with all Indian states.

**Profile Settings:** Update name, email, password. Avatar upload to Supabase Storage.

**Wishlist:** Heart icon grid with "Move to Cart" button on each item.

**My Measurements** *(unique to Lokaparo):* Optional personal size profile storing bust, waist, hip, and height in Supabase — used to suggest correct sizes on product pages.

---

### Search

- Full-screen overlay modal on search icon click
- Large input with placeholder: *"Search sarees, jewelry, gamusa..."*
- Debounced query to Supabase searching `products.title`, `products.description`, `products.tags`, `products.material`
- Instant results with product thumbnail, title, and price
- Keyboard navigation: ↑ ↓ and Enter
- Trending Searches shown before any input: e.g., *"Muga Silk Mekhela"*, *"Gamusa Necklace"*, *"Festive Collection"*
- Recent searches stored in `localStorage`

---

### Additional Pages

| Page | Description |
|---|---|
| About / Our Story | Brand origin editorial page. GI Tag section. Artisan community section. |
| Artisans | Grid of featured weavers. Each links to their individual story page. |
| Craft Heritage | Educational page on Muga Silk, Gamusa, Mekhela Chador, traditional jewelry. |
| Contact | Form (name, email, subject, message) stored in Supabase. WhatsApp link shown. |
| FAQ | Accordion: GI certification, silk care, international shipping, custom orders. |
| Shipping Policy | Full policy page, styled consistently. |
| Returns Policy | Full policy page. |
| Privacy Policy | Full policy page. |
| Terms of Service | Full policy page. |
| Size Guide | Indian sizing chart with measurement diagram. |

---

## Section 3 — Admin Panel (`/admin`)

Completely separate layout. Protected by Supabase Auth with `role = "admin"` check in the `profiles` table. Redirect non-admins to storefront.

### Admin UI Design

- **Sidebar:** white (`#FFFFFF`), 240px width, collapsible on mobile. Active nav item: Gamusa Red left border + light red background (`#FDECEA`).
- **Content area background:** `#F8F6F3` (warm gray-ivory)
- **Icons:** Lucide throughout
- **Tables:** sortable, searchable, paginated at 20 items/page
- **Forms:** floating label inputs with Gamusa Red focus state
- **Destructive actions:** confirmation modal required
- **Charts:** Recharts using `#C0392B` (Gamusa Red) and `#C9973A` (Muga Gold)
- **Toasts:** top-right — Red for errors · Gold for success · Green for order confirmed

---

### Admin Dashboard

**KPI Cards** (animated count-up on mount):

| Card | Metric |
|---|---|
| Total Revenue | ₹ formatted, % change vs prev 30 days |
| Total Orders | Count, % change |
| Total Customers | Count, % change |
| Avg Order Value | ₹ formatted, % change |

- **Revenue Chart:** Recharts area chart in Gamusa Red. Toggle: 7d / 30d / 90d / 1y
- **Recent Orders:** Table of last 10 orders with status badges, customer name, total
- **Top Selling Products:** Horizontal bar chart in Muga Gold — top 5 by units sold
- **Low Stock Alerts:** Products where `stock_quantity < 10`, shown with red badge
- **Artisan Orders:** Count of orders containing handwoven / GI-tagged items this month

---

### Product Management (`/admin/products`)

**Table columns:** Thumbnail · Name · Material · Category · Price (₹) · Stock · Status · Actions

**Bulk actions:** Delete · Activate · Deactivate

**Add/Edit Product Form:**

| Field | Detail |
|---|---|
| Title (English) | Required |
| Assamese title | Optional, Noto Serif |
| Slug | Auto-generated from title, editable |
| Description | Rich text via TipTap (dynamic import) |
| Material | Autocomplete: Muga Silk, Pat Silk, Eri Silk, Cotton, Xoriyal, etc. |
| Craft Type | Dropdown: Handwoven, Hand-embroidered, Block-printed, etc. |
| Origin Region | Text field (e.g., "Sualkuchi, Kamrup") |
| GI Certified | Boolean toggle — shows GI badge on PDP when true |
| Category | Selector from categories table |
| Tags | Multi-select, creatable |
| Regular price | ₹ |
| Sale price | ₹, with sale start/end dates |
| SKU | Unique |
| Stock quantity | Integer |
| Track inventory | Toggle |
| Allow backorders | Toggle |
| Media | Drag-and-drop upload to Supabase Storage `product-images`. Up to 8 images. Reorder by drag. First = featured. |
| Variants | Size (XS–XXL + Free Size) and Color (color picker). Auto-generate combinations. Each variant has own price, stock, SKU. |
| Care Instructions | Multi-select: Dry Clean, Hand Wash Cold, No Bleach, etc. |
| Meta title | SEO |
| Meta description | SEO |
| OG image | SEO, overrides product image |
| Status | Draft / Active toggle |

---

### Artisan Management (`/admin/artisans`) — Unique to Lokaparo

CRUD artisan profiles with fields:

| Field | Detail |
|---|---|
| Name | English |
| Assamese name | Noto Serif |
| Photo | Upload to Supabase Storage `artisan-photos` |
| Craft specialty | e.g., "Muga Silk Weaving" |
| Region | e.g., "Sualkuchi, Kamrup" |
| Years of experience | Integer |
| Short bio | 2–3 lines for cards |
| Long story | Full rich text for artisan story page |
| Instagram handle | Optional |
| is_featured | Toggle — controls homepage Artisan Spotlight |

Link products to artisans via `product_artisans` junction table.

---

### Category Management (`/admin/categories`)

CRUD fields: Name · Assamese name · Slug · Description · Image (Supabase Storage) · Parent category · Sort order. Tree view for nested categories (e.g., Silk → Muga Silk / Pat Silk / Eri Silk). Drag-and-drop reorder.

---

### Order Management (`/admin/orders`)

**Table columns:** Order # · Date · Customer · Items count · Total (₹) · Payment status · Fulfillment status. Filterable and searchable.

**Order Detail view:**

- Customer info with link to customer profile
- Shipping and billing addresses side by side
- Items table: product image, material, variant, quantity, unit price, line total
- Order summary: subtotal · discount · shipping · GST · **total**
- Payment info: Razorpay payment ID and UPI reference if applicable
- **Order Timeline:** visual timeline with Gamusa Red dots and vertical line. Admin can add notes per status change.
- **Status Update dropdown:** Pending → Processing → Shipped → Delivered → Cancelled / Refunded
- Tracking number and carrier input field
- Print Packing Slip / Invoice button
- Export to CSV

---

### Customer Management (`/admin/customers`)

**Table columns:** Name · Email · Total Orders · Total Spent (₹) · Join Date · Status. Searchable and filterable.

**Customer Detail view:** profile info, full order history, all addresses, lifetime value, admin notes, and the customer's saved Measurement profile if available.

---

### Coupon Management (`/admin/coupons`)

| Field | Detail |
|---|---|
| Code | Unique string |
| Type | Percentage or ₹ fixed |
| Value | Numeric |
| Min order ₹ | Threshold |
| Usage limit | Total uses |
| Per-customer limit | Max uses per customer |
| Valid from / to | Date range |
| Applicable categories | Multi-select |
| Applicable products | Multi-select |
| is_active | Toggle |

Usage stats: times used and total discount given.

---

### Brand & Site Settings (`/admin/settings`)

| Setting | Detail |
|---|---|
| Brand Logo | Two upload slots (primary + inverted), Supabase Storage, appears in header/footer/invoices/emails |
| Site Name | "Lokaparo" (editable) + tagline |
| Assamese Site Name | "লোকাপাৰো" — rendered in Noto Serif in the header |
| Contact Info | Email, WhatsApp number, Phone, Business address (Guwahati, Assam default) |
| Social Links | Instagram, Facebook, YouTube, Pinterest |
| Announcement Bar | Toggle, text, link, color (default Gamusa Red) |
| Currency | INR (₹) default, Indian number formatting |
| Shipping Methods | CRUD: name, price, free threshold, estimated delivery |
| GST Settings | Rate (5% textiles / 18% jewelry default), inclusive or exclusive toggle |
| Hero Slides | CRUD: image, heading, Assamese subheading, CTA text, CTA link, sort order, active toggle |
| Promotional Banners | image, text, link, start/end date |
| GI Tag Display | Toggle to show/hide "GI Certified" badge globally on Muga Silk products |

---

### SEO Management (`/admin/seo`)

- **Global:** meta title template, default meta description, GA4 ID, Facebook Pixel ID, Search Console tag, OG default image, editable `robots.txt`
- **Per-page SEO** for: Homepage, About, Artisans, Contact, FAQ, and all Policy pages
- Auto-generate `/sitemap.xml` for all products, categories, artisan pages, and static pages
- **JSON-LD Product schema** on all PDPs: include material, `brand="Lokaparo"`, `aggregateRating`, offers with `priceCurrency="INR"`
- **JSON-LD Organization schema** on homepage
- **JSON-LD BreadcrumbList** on PLP and PDP

---

### Media Library (`/admin/media`)

Grid view of all images in Supabase Storage. Upload via drag-and-drop. Delete with warning if image is in use. Copy public URL. Filter by bucket: `product-images` · `brand-assets` · `artisan-photos`.

---

### Analytics (`/admin/analytics`)

- Revenue over time — Recharts area chart in Gamusa Red
- Orders over time — Recharts line chart in Muga Gold
- Top products by revenue and units sold
- Top categories by revenue
- GST collected report
- Customer acquisition over time
- Artisan-linked product performance — which artisan's products sell best

All data pulled from Supabase aggregation queries.

---

## Section 4 — Supabase Database Schema

All tables must have proper relationships, RLS policies, indexes, and triggers.

### Tables

**`profiles`**
`id` (uuid, FK to auth.users) · `email` · `full_name` · `phone` · `avatar_url` · `role` (enum: `'customer' | 'admin'`) · `measurements` (jsonb: bust, waist, hip, height) · `created_at` · `updated_at`

**`site_settings`**
`id` · `site_name` · `assamese_site_name` · `tagline` · `logo_url` · `logo_inverted_url` · `favicon_url` · `contact_email` · `contact_phone` · `whatsapp_number` · `business_address` · `currency_code` · `currency_symbol` · `gst_rate` · `gst_inclusive` (bool) · `announcement_bar_active` (bool) · `announcement_bar_text` · `announcement_bar_link` · `announcement_bar_color` · `social_instagram` · `social_facebook` · `social_youtube` · `social_pinterest` · `gi_badge_active` (bool) · `updated_at`

**`seo_settings`**
`id` · `meta_title_template` · `default_meta_description` · `og_default_image_url` · `ga_tracking_id` · `fb_pixel_id` · `search_console_meta` · `robots_txt` · `updated_at`

**`page_seo`**
`id` · `page_slug` (unique) · `meta_title` · `meta_description` · `og_image_url`

**`categories`**
`id` · `name` · `assamese_name` · `slug` (unique) · `description` · `image_url` · `parent_id` (self-referencing FK) · `sort_order` · `created_at`

**`artisans`**
`id` · `name` · `assamese_name` · `photo_url` · `craft_specialty` · `region` · `years_experience` · `short_bio` · `long_story` · `instagram_handle` · `is_featured` (bool) · `created_at`

**`products`**
`id` · `title` · `assamese_title` · `slug` (unique) · `description` (text/html) · `category_id` (FK) · `material` · `craft_type` · `origin_region` · `gi_certified` (bool) · `care_instructions` (text[]) · `price` (numeric) · `sale_price` (numeric, nullable) · `sale_start` · `sale_end` · `sku` (unique) · `stock_quantity` (int) · `track_inventory` (bool) · `allow_backorders` (bool) · `status` (enum: `'draft' | 'active'`) · `meta_title` · `meta_description` · `og_image_url` · `tags` (text[]) · `created_at` · `updated_at`

**`product_artisans`**
`product_id` (FK) · `artisan_id` (FK). Junction table. Unique constraint on `(product_id, artisan_id)`.

**`product_images`**
`id` · `product_id` (FK) · `image_url` · `sort_order` · `alt_text`

**`product_options`**
`id` · `product_id` (FK) · `name` (e.g., `"Size"`, `"Color"`) · `sort_order`

**`product_option_values`**
`id` · `option_id` (FK) · `value` (e.g., `"XL"`, `"Muga Gold"`) · `sort_order`

**`product_variants`**
`id` · `product_id` (FK) · `sku` · `price` (override, nullable) · `stock_quantity` · `option_values` (jsonb — array of `{option_name, value}`) · `created_at`

**`addresses`**
`id` · `user_id` (FK) · `full_name` · `phone` · `address_line1` · `address_line2` · `city` · `state` · `pin_code` · `country` (default `'India'`) · `is_default` (bool) · `created_at`

**`orders`**
`id` · `order_number` (unique, auto-generated as `"LKP-10001"` format) · `user_id` (FK) · `email` · `shipping_address` (jsonb) · `billing_address` (jsonb) · `shipping_method` · `shipping_cost` (numeric) · `subtotal` · `discount_amount` · `gst_amount` · `total` · `coupon_code` · `payment_status` (enum: `'pending' | 'paid' | 'failed' | 'refunded'`) · `fulfillment_status` (enum: `'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'`) · `razorpay_payment_id` · `razorpay_order_id` · `tracking_number` · `tracking_carrier` · `notes` · `created_at` · `updated_at`

**`order_items`**
`id` · `order_id` (FK) · `product_id` (FK) · `variant_id` (FK, nullable) · `title` · `variant_info` (jsonb) · `quantity` · `unit_price` · `line_total`

**`order_timeline`**
`id` · `order_id` (FK) · `status` · `note` · `created_by` (FK to profiles) · `created_at`

**`reviews`**
`id` · `product_id` (FK) · `user_id` (FK) · `rating` (1–5) · `title` · `body` · `is_verified` (bool) · `created_at`

**`coupons`**
`id` · `code` (unique) · `type` (enum: `'percentage' | 'fixed'`) · `value` (numeric) · `min_order_amount` · `usage_limit` · `per_customer_limit` · `times_used` (int) · `valid_from` · `valid_to` · `applicable_products` (uuid[]) · `applicable_categories` (uuid[]) · `is_active` (bool) · `created_at`

**`subscribers`**
`id` · `email` (unique) · `created_at`

**`hero_slides`**
`id` · `image_url` · `heading` · `assamese_subheading` · `subheading` · `cta_text` · `cta_link` · `sort_order` · `is_active` (bool)

**`wishlist`**
`id` · `user_id` (FK) · `product_id` (FK) · `created_at`. Unique constraint on `(user_id, product_id)`.

**`media`**
`id` · `url` · `filename` · `size` · `mime_type` · `bucket` · `uploaded_by` (FK to profiles) · `created_at`

**`shipping_methods`**
`id` · `name` · `price` · `free_threshold` · `estimated_days` · `is_active` (bool)

---

### RLS Policies

- Customers can only read and update their own `profile`, `addresses`, `orders`, `reviews`, `wishlist`, and `measurements`
- `products`, `categories`, `artisans`, `site_settings`, and `hero_slides` are publicly readable
- Only admins (`role = 'admin'`) can insert, update, or delete `products`, `categories`, `artisans`, `orders`, `coupons`, `settings`, `hero_slides`, `media`, and `shipping_methods`
- Orders: customers see their own; admins see all
- Reviews: publicly readable; customers can create for ordered products; admins can delete

---

### Storage Buckets

| Bucket | Access |
|---|---|
| `product-images` | Public read, admin write |
| `brand-assets` | Public read, admin write (logos, favicons) |
| `artisan-photos` | Public read, admin write |
| `media-library` | Public read, admin write |
| `avatars` | Authenticated read/write own folder only |

---

### Database Functions & Triggers

- Auto-generate `order_number` on insert: `'LKP-' || (10000 + id)`
- Auto-update `updated_at` on all tables via trigger
- Decrement `product.stock_quantity` on order creation when `track_inventory` is true
- Recalculate `coupon.times_used` on order creation when `coupon_code` is present
- Calculate `gst_amount` on order creation based on `site_settings.gst_rate`

---

## Section 5 — Technical Requirements

### Project Structure (Next.js 14 App Router)

```
/app
  /(storefront)
    /layout.tsx                        ← header, footer, cart drawer, site settings context
    /page.tsx                          ← homepage
    /collections/page.tsx              ← all collections
    /collections/[slug]/page.tsx       ← category PLP
    /products/page.tsx                 ← all products PLP
    /products/[slug]/page.tsx          ← PDP (ISR, revalidate: 60)
    /cart/page.tsx
    /checkout/page.tsx
    /order-confirmation/[id]/page.tsx
    /account/page.tsx                  ← dashboard
    /account/orders/page.tsx
    /account/orders/[id]/page.tsx
    /account/wishlist/page.tsx
    /account/addresses/page.tsx
    /account/profile/page.tsx
    /account/measurements/page.tsx
    /search/page.tsx
    /artisans/page.tsx
    /artisans/[slug]/page.tsx
    /about/page.tsx
    /contact/page.tsx
    /faq/page.tsx
    /craft-heritage/page.tsx
    /size-guide/page.tsx
    /policies/[slug]/page.tsx
  /(admin)
    /admin/layout.tsx                  ← sidebar layout, admin auth guard
    /admin/page.tsx                    ← dashboard
    /admin/products/page.tsx
    /admin/products/new/page.tsx
    /admin/products/[id]/page.tsx
    /admin/artisans/page.tsx
    /admin/artisans/new/page.tsx
    /admin/artisans/[id]/page.tsx
    /admin/orders/page.tsx
    /admin/orders/[id]/page.tsx
    /admin/customers/page.tsx
    /admin/customers/[id]/page.tsx
    /admin/categories/page.tsx
    /admin/coupons/page.tsx
    /admin/settings/page.tsx
    /admin/seo/page.tsx
    /admin/media/page.tsx
    /admin/analytics/page.tsx
  /api
    /webhooks/razorpay/route.ts
    /razorpay/create-order/route.ts
    /sitemap.xml/route.ts
    /robots.txt/route.ts
/components
  /ui                                  ← Button, Input, Modal, Toast, Skeleton, Badge,
                                         Accordion, Drawer, DataTable, Pagination, etc.
  /storefront                          ← Header, Footer, ProductCard, CartDrawer,
                                         SearchModal, HeroCarousel, ArtisanCard,
                                         GamsuaDivider, MotifBackground, etc.
  /admin                               ← AdminSidebar, StatCard, ChartCard, etc.
/lib
  /supabase.ts                         ← Supabase client (browser + server)
  /razorpay.ts                         ← Razorpay config and helpers
  /utils.ts                            ← formatINR(), slugify(), formatAssameseDate()
/hooks
  /useCart.ts
  /useWishlist.ts
  /useAuth.ts
  /useDebounce.ts
  /useSiteSettings.ts
/types
  /database.ts                         ← TypeScript interfaces for all DB tables
/public
  /motifs                              ← SVG gamusa weave pattern files
  /illustrations                       ← Lokaparo bird empty-state SVGs
```

---

### State Management

- **Cart:** React Context + `localStorage` persistence. Provides: `items`, `addItem` (with flying animation trigger), `removeItem`, `updateQuantity`, `clearCart`, `subtotal` (₹ formatted), `itemCount`
- **Auth:** Supabase auth listener in a root context provider
- **Site settings:** Fetched once on storefront layout mount, stored in React Context (logo URL, Assamese site name, announcement bar, currency, GST rate, etc.). No brand values hard-coded in component files.
- No Redux or Zustand. Keep state management simple and colocated.

---

### Performance

- ISR for all PDP pages: `revalidate: 60`
- Dynamic imports for TipTap rich text editor, Recharts, and heavy modals
- Lazy load all below-fold images; priority loading on hero image and header logo
- Target bundle size: under **200KB** first-load JS

---

### Razorpay Integration

- Create a Razorpay Order on the server (`/api/razorpay/create-order`) with amount in **paise**
- Use `Razorpay.js` on frontend for the checkout modal
- Supports: Card · UPI · Net Banking · Wallets
- Webhook at `/api/webhooks/razorpay`: verify signature → update `order.payment_status` to `'paid'` → trigger stock decrement
- Test Mode supported via `NEXT_PUBLIC_RAZORPAY_KEY_ID`

---

### Environment Variables (`.env.example`)

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
NEXT_PUBLIC_SITE_URL=
```

---

### README.md Must Include

- Project overview and brand context
- Supabase setup: SQL migration file location, storage bucket creation, enabling Google OAuth
- Razorpay setup: test vs live keys, webhook configuration on Razorpay dashboard
- Local dev setup: `npm install`, env setup, `npm run dev`
- Vercel deployment checklist
- How to create the first admin user (update `role` to `'admin'` in Supabase dashboard `profiles` table)

---

## Section 6 — Implementation Order

Generate in this exact order. **Every file must be complete — no placeholder comments, no `// TODO`, no `// implement later`. Every function must be fully written.**

1. Initialize Next.js 14 with TypeScript, Tailwind CSS, and Framer Motion
2. Set up Supabase client, auth context provider, and site settings context
3. Generate the complete SQL migration file — all tables, RLS policies, indexes, functions, and triggers
4. Build all design system components: Button, Input, Modal, Toast, Skeleton, Badge, Accordion, GamsuaDivider SVG, MotifBackground SVG, ProductCard, ArtisanCard
5. Build the storefront layout: Header (dynamic logo, Assamese site name, announcement bar, cart icon, search icon), Footer (dark with gold accents), and CartDrawer
6. Build the homepage with all sections in order
7. Build the PLP with filters, sort, collection header banners, and infinite scroll
8. Build the PDP with full image gallery, variant selectors, artisan link, accordion sections, and reviews
9. Build cart page, checkout (multi-step), and Razorpay integration with ₹ / paise conversion
10. Build the Order Confirmation page and all User Account pages including Measurements
11. Build the Admin layout and Dashboard with KPI cards, Recharts in ₹, and recent orders
12. Build Admin Product Management with all Assamese-specific fields, GI toggle, and artisan linking
13. Build Admin Artisan Management — the feature unique to Lokaparo
14. Build Admin Order Management with LKP- order numbers, GST line, and status timeline
15. Build Admin Settings with Assamese site name, WhatsApp number, GI badge global toggle
16. Build remaining admin pages: Categories, Coupons, Customers, SEO, Media Library, Analytics
17. Build Search with Assamese craft terminology as trending searches
18. Build individual Artisan story pages
19. Build all static pages: About, Craft Heritage, Size Guide (Indian sizing), FAQ, and all Policy pages
20. Final polish: all loading states, error states, empty states with Lokaparo bird SVG illustrations, and a custom 404 page

---

## Bonus: UI Reference Keywords

The website should feel like a blend of **Raw Mango's** editorial quiet luxury, **Fabindia's** craft authenticity, **Good Earth's** color warmth, and **Apple Store's** spatial generosity — all filtered through the specific cultural lens of Assam.

The dominant feeling must be: warmth, pride, craft, and rootedness. Gamusa Red is used with intention — never garish. Muga Gold is used with restraint — it must feel earned, like real silk catching light. The Assamese script should feel celebrated, not tokenized.

The admin panel should feel like a blend of **Vercel's** clarity and **Linear's** precision — but warmer, with Gamusa Red grounding every active state.

> When in doubt about any design choice: choose the more spacious, more refined, more handcrafted-feeling option. Every pixel should feel like it was placed with the same care that a Sualkuchi weaver places each thread.

**White space is sacred. The brand is premium. The craft is real.**

*লোকাপাৰো — Woven from the Earth. Worn with Pride.*
