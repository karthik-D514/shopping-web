# Sprinklez Boutique - E-Commerce Storefront Prototype

A boutique fashion and ethnic wear e-commerce web platform inspired by **[sprinklez.in](https://sprinklez.in/)**. Built with clean modern standards, zero build configuration overhead, and 100% ready to deploy to GitHub Pages, Vercel, or Netlify using your **GitHub Student Developer Pack**.

---

## 🌸 Features Included

1. **Boutique Aesthetics & Mobile-First UI**
   - Elegant typography with *Playfair Display* & *Plus Jakarta Sans*.
   - Responsive multi-column layout with category quick-access circular story pills.
   - Promotional announcement bar with live coupon banner and WhatsApp helpline.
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
   - Free shipping progress bar (e.g. unlocks at ₹999).
   - Dynamic coupon redemption engine (e.g. `FIRST10` for 10% off, `FESTIVE200` for flat ₹200 off).
   - Wishlist drawer with 1-click "Move to Bag".

4. **Checkout & Payment Setup (Payment Blank per Request)**
   - Complete checkout form: Full name, 10-digit Indian mobile number for WhatsApp alerts, shipping address, and PIN code.
   - **Payment Gateway Slot:** Kept clean and blank as requested, with a clear placeholder ready for Razorpay, Cashfree, PhonePe, or Stripe.
   - Instant order confirmation modal generating unique `#SPK-xxxxxx` order ID and pre-filled WhatsApp order tracking link.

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

Your **GitHub Student Developer Pack** provides everything needed for production hosting and free custom domains:

### Step 1: Create a GitHub Repository
1. Initialize git and commit your files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Sprinklez Boutique prototype"
   ```
2. Create a new repository on your GitHub account (e.g., `sprinklez-boutique`) and push:
   ```bash
   git remote add origin https://github.com/<YOUR-USERNAME>/sprinklez-boutique.git
   git branch -M main
   git push -u origin main
   ```

### Step 2: Free Hosting
Choose either of these (both free forever via GitHub pack):
* **Option A: Vercel / Netlify (Recommended for e-commerce)**
  - Go to [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com) $\rightarrow$ Sign in with GitHub.
  - Click **"Add New Project"** $\rightarrow$ Select your `sprinklez-boutique` repository $\rightarrow$ Click **Deploy**.
  - Your website is instantly live with free worldwide SSL/HTTPS in under 30 seconds!
* **Option B: GitHub Pages**
  - In your GitHub repository, go to **Settings** $\rightarrow$ **Pages** $\rightarrow$ Under *Branch*, select `main` and `/ (root)` $\rightarrow$ Save.

### Step 3: Connect Your Free Custom Domain
Through your GitHub Student Developer Pack, you get:
* Free `.me` domain from **Namecheap** (1 year free)
* OR a free domain from **Name.com**

**How to connect it:**
1. In your domain registrar (Namecheap or Name.com), open the **DNS Settings**.
2. Add a **CNAME Record**:
   - Host: `www`
   - Target / Value: `cname.vercel-dns.com` (if using Vercel) or `<YOUR-USERNAME>.github.io` (if using GitHub Pages).
3. In your Vercel or GitHub Pages dashboard, go to **Domains** and enter your custom domain (e.g. `yourboutiquename.me`).
4. SSL certificates are generated automatically.

---

## 💳 How to Integrate Payments When Ready

When your client is ready to accept live payments:

1. **Razorpay (Most popular in India for UPI, Cards, NetBanking):**
   - Add Razorpay Checkout script to `index.html`:
     ```html
     <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
     ```
   - In `app.js`, replace the placeholder in `handlePlaceOrder` with the `Razorpay(options).open()` call using your client's API Key ID.
2. **Cash on Delivery (COD):**
   - Can simply be marked as an active radio button that confirms the order directly.
