# ShopEase — React E-Commerce Storefront

A responsive, beginner-friendly e-commerce web application built with **React.js** and **Bootstrap 5**, powered by the public [FakeStore API](https://fakestoreapi.com/). All prices are converted and displayed in **Indian Rupees (₹)**.

## Live Demo

**[https://rakeshgodumala.github.io/Fakestore-Api-Shopping-Site](https://rakeshgodumala.github.io/Fakestore-Api-Shopping-Site)**

---

## Features

- **Landing Page (`HomeView`)** — Hero banner with quick stats, trust highlights, Shop by Category cards, Top Rated Picks, and promo banner.
- **API Integration & States** — Fetches products and categories concurrently with `Promise.all`, displays animated **loading skeletons**, and shows a friendly **error alert with Retry** on failure.
- **Debounced Search** — Real-time product search with a 400ms debounce using `useEffect` + `clearTimeout`.
- **Filtering & Sorting** — Category dropdown, **multiple category checkboxes**, **max price slider (₹1,000 – ₹85,000)**, sorting (Featured, Price Low → High, Price High → Low, Highest Rated), and Reset button.
- **Product Details Page** — Larger product image, category badge, full description, rating, quantity selector, Add to Cart, Wishlist, and Compare actions.
- **Shopping Cart & `localStorage` Persistence** — Add items, increase/decrease quantity (`+`/`-`), remove items, clear cart, and keep cart data saved after page refresh.
- **Wishlist** — Save favorite products, persisted in `localStorage`, with one-click Move to Cart or Remove.
- **Product Comparison** — Compare up to **3 products side by side** in a responsive comparison table (image, price, category, rating, description, Add to Cart).
- **Coupons & Shipping Calculation**:
  - `SAVE10` — 10% off subtotal
  - `WELCOME20` — 20% off subtotal
  - `FLAT500` — ₹500 instant off
  - **Free shipping** on orders above **₹2,000** (otherwise **₹99**)
- **Checkout Form with Validation** — Inline Bootstrap validation for name, email, address, city, PIN/ZIP code, payment method (demo), and **strict digits-only 10-digit phone number input**, followed by an order confirmation screen with a generated order ID.
- **Toast Notifications** — Clean bottom-right feedback messages instead of browser `alert()` popups.
- **INR Currency Conversion** — Helper utility converts FakeStore API USD prices into Indian Rupees (`₹`) formatted with `toLocaleString("en-IN")`.

---

## Tech Stack

- **Frontend:** React 18 (functional components, `useState`, `useEffect`)
- **UI & Styling:** Bootstrap 5, Bootstrap Icons, custom CSS
- **API:** [FakeStore API](https://fakestoreapi.com/) (public REST API)
- **Storage:** Browser `localStorage` (Cart & Wishlist persistence)
- **Deployment:** GitHub Pages (`gh-pages`)

---

## Project Structure

```text
src/
├── components/
│   ├── CartView.js        # Shopping cart, quantity controls, coupons & totals
│   ├── CheckoutView.js    # Checkout form validation & order confirmation
│   ├── CompareView.js     # Side-by-side comparison table (up to 3 products)
│   ├── FilterSidebar.js   # Category dropdown, checkboxes, price slider & sort
│   ├── Footer.js          # Multi-column footer with links & active coupons
│   ├── HomeView.js        # Landing page with hero, categories & top picks
│   ├── Navbar.js          # Sticky navbar with search & live badge counts
│   ├── ProductCard.js     # Reusable product card with wishlist & compare
│   ├── ProductDetail.js   # Individual product details & quantity picker
│   ├── SkeletonGrid.js    # Animated loading placeholder grid
│   └── WishlistView.js    # Saved wishlist items with Move to Cart
├── utils/
│   └── currency.js        # USD to INR (₹) conversion & formatting helpers
├── FakestoreShopping.js   # Main component (state, API calls, filters, routing)
├── index.css              # Custom storefront styles & animations
└── index.js               # React root entry point (loads Bootstrap CSS/Icons)
```

---

## Hooks Used

To keep the codebase simple and easy to understand, the entire app uses only two React hooks:
- **`useState`** — Manages products, categories, loading/error states, active view, filters, cart, wishlist, compare list, coupon, toast messages, and checkout form data/errors.
- **`useEffect`** — Handles initial API fetching, saving cart & wishlist to `localStorage`, and debouncing search input with cleanup.

No Redux is required for this project size.

---

## Getting Started Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rakeshgodumala/Fakestore-Api-Shopping-Site.git
   cd Fakestore-Api-Shopping-Site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deployment (GitHub Pages)

```bash
npm run deploy
```

This runs `npm run build` automatically (`predeploy`) and publishes the `build/` folder to the `gh-pages` branch.

---

## Limitations & Future Improvements

- This is a **frontend-only demo** using the public FakeStore API—coupons, checkout, and order IDs are simulated on the client side.
- Planned full-stack upgrades: Node.js + Express backend with MongoDB/PostgreSQL, JWT user authentication, server-side coupon/order validation, and automated unit tests.

---

## Author

**Rakesh Godumala**  
GitHub: [@Rakeshgodumala](https://github.com/Rakeshgodumala)
