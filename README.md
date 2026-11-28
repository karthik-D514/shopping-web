# Sprinklez Boutique - E-Commerce Storefront Prototype

A boutique fashion and ethnic wear e-commerce web platform inspired by **[sprinklez.in](https://sprinklez.in/)**. Built with clean modern standards, zero build configuration overhead, and 100% ready to deploy to GitHub Pages, Vercel, or Netlify using your **GitHub Student Developer Pack**.

---

## 🌸 Features Included

1. **Boutique Aesthetics & Mobile-First UI**
   - Clean, luxury header and navigation without disruptive promotional banners.
   - Elegant typography with *Playfair Display* & *Plus Jakarta Sans*.
   - Responsive multi-column layout with category quick-access circular story pills.
   - Trust highlights: Free shipping badge, 7-day exchange, pure Jaipur cottons, WhatsApp styling.

2. **Catalog & Merchandising**
   - Products across 5 boutique categories: *Kurtas & Sets*, *Co-ord Sets*, *Maternity & Feeding*, *Nightwear*, *Western Tops & Dresses*.
   - Multi-variant sizing: `XS`, `S`, `M`, `L`, `XL`, `XXL`, `3XL`.
   - Dynamic search filter & sorting (Price: Low to High, High to Low, Customer Rating).
   - "Quick View" interactive modal with multi-image gallery.
   - Interactive Indian standard size chart (Bust, Waist, Hip measurements in inches).
   - Indian 6-digit Pincode delivery estimator with instant turnaround feedback.

3. **Cart & Wishlist Engine**
   - Slide-over shopping bag drawer with local storage persistence.
   - Free shipping progress bar (unlocks at ₹999).
   - Wishlist drawer with 1-click "Move to Bag".

4. **Checkout & Payment Integration**
   - Complete checkout form: Full name, 10-digit Indian mobile number for WhatsApp alerts, shipping address, and PIN code.
   - **Razorpay Checkout SDK:** Integrated for instant online payments (UPI, GPay, PhonePe, Cards, NetBanking).
   - **Cash on Delivery (COD):** Available for doorstep payment.
   - Instant order confirmation modal generating unique `#SPK-xxxxxx` order ID and pre-filled WhatsApp order tracking link.

5. **Dedicated Admin & Inventory Portal (`admin.html`)**
   - **Restricted Access:** Public shoppers see only the clean storefront. No unauthorized visitor can add or modify products.
   - **Security Gate:** Protected with an Admin Passcode (`admin@sprinklez2026`).
   - **Live Stock Controls:** Adjust stock levels, mark items out of stock, or delete items.
   - **Add New Products:** Full form with image preview, fabric details, variant sizes, and prices.
   - **Data Export:** Download `products.json` anytime.

---

## 🔐 How to Access the Admin Portal

1. Visit: **`admin.html`** (or click **"Staff Login"** in the website footer).
2. Enter the default passcode:
   ```
   admin@sprinklez2026
   ```
   *(You can change this in `admin.html` under `ADMIN_PASSCODE`)*
3. You now have full access to view stock levels, add new apparel items, adjust units, or download catalog backups.

---

## 🚀 How to Run Locally

### Option 1: One-Click Run (Windows)
Double-click `run.bat` inside this folder. It will start the local server and automatically open your default web browser.

### Option 2: Using Python (Recommended)
Open PowerShell or Command Prompt in this folder and run:
```bash
python serve.py
```
Or use Python's built-in HTTP server:
```bash
python -m http.server 8000
```
Then visit: **`http://localhost:8000`**

### Option 3: Direct Browser Launch
You can also directly double-click or drag `index.html` into Chrome, Edge, or Firefox.

---

## 🎓 Deploying with GitHub Student Developer Pack & Custom Domain

### Step 1: Push Changes
```bash
git add .
git commit -m "feat: separate secure admin portal, Razorpay checkout, and clean storefront"
git push origin main
```

### Step 2: Live Hosting on GitHub Pages
1. Go to your repository settings: [https://github.com/karthik-D514/shopping-web/settings/pages](https://github.com/karthik-D514/shopping-web/settings/pages)
2. Source: `Deploy from a branch` $\rightarrow$ Branch: `main` / `/(root)` $\rightarrow$ Click **Save**.
3. Live URL: **`https://karthik-d514.github.io/shopping-web/`**
4. Admin URL: **`https://karthik-d514.github.io/shopping-web/admin.html`**

### Step 3: Connect Your Free Custom Domain
Through your GitHub Student Developer Pack, claim your free domain (e.g., Namecheap `.me` or Name.com) and add a CNAME record in your registrar DNS pointing to `karthik-d514.github.io`.
