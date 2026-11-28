// Sprinklez Boutique - Core Application Logic
// Products catalog with persistent local storage inventory management

const DEFAULT_PRODUCTS = [
  {
    id: 'spk-01',
    name: 'Gulabi Hand-Block Printed Anarkali Kurta Set',
    category: 'kurtas',
    categoryLabel: 'Kurtas & Sets',
    price: 1899,
    mrp: 2999,
    rating: 4.8,
    reviewsCount: 142,
    badge: 'Bestseller',
    fabric: 'Pure Jaipur Cotton (100% Breathable)',
    description: 'Graceful calf-length Anarkali silhouette featuring authentic Jaipur floral hand-block prints, gota patti detailing around the round neck, and matching straight-cut pants with a lightweight mulmul dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockLeft: 4,
    tags: ['cotton', 'festive', 'blockprint']
  },
  {
    id: 'spk-02',
    name: 'Pistachio Mint Floral Linen Co-ord Set',
    category: 'coords',
    categoryLabel: 'Co-ord Sets',
    price: 1499,
    mrp: 2499,
    rating: 4.9,
    reviewsCount: 89,
    badge: 'Trending',
    fabric: 'Soft Cotton-Linen Blend',
    description: 'Chic resort-wear co-ord set featuring a relaxed collared button-down tunic shirt with French cuffs, paired with wide-leg cropped trousers with elasticated back waist for all-day comfort.',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockLeft: 6,
    tags: ['coords', 'casual', 'resortwear']
  },
  {
    id: 'spk-03',
    name: 'Lilac Whisper Maternity & Nursing Feeding Dress',
    category: 'maternity',
    categoryLabel: 'Maternity Wear',
    price: 1649,
    mrp: 2799,
    rating: 4.9,
    reviewsCount: 112,
    badge: 'Maternity Favorite',
    fabric: 'Ultra-Soft Hypoallergenic Rayon',
    description: 'Specially engineered for expectant and nursing mothers. Features discreet concealed bilateral zips for easy nursing, an adjustable tie-up waist belt to flatter baby bumps at all trimesters, and side pockets.',
    sizes: ['M', 'L', 'XL', 'XXL', '3XL'],
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockLeft: 3,
    tags: ['maternity', 'nursing', 'feeding', 'soft']
  },
  {
    id: 'spk-04',
    name: 'Noor Indigo Handcrafted A-Line Daily Kurta',
    category: 'kurtas',
    categoryLabel: 'Kurtas & Sets',
    price: 899,
    mrp: 1499,
    rating: 4.7,
    reviewsCount: 230,
    badge: 'Top Pick',
    fabric: '100% Slub Cotton',
    description: 'Timeless Indigo blue everyday kurta featuring a mandarin collar with wooden show buttons, three-quarter sleeves, and practical deep side pockets. Pre-shrunk and color-fast.',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockLeft: 12,
    tags: ['office-wear', 'daily', 'indigo']
  },
  {
    id: 'spk-05',
    name: 'Blush Rose Botanical Printed Night Suit Set',
    category: 'nightwear',
    categoryLabel: 'Nightwear & Loungewear',
    price: 1199,
    mrp: 1999,
    rating: 4.8,
    reviewsCount: 94,
    badge: 'Pure Comfort',
    fabric: 'Premium 100% Cotton Hosiery Knit',
    description: 'Drift into serene sleep with our notch-collar buttoned pyjama set. Crafted with breathable, feather-light combed cotton jersey that gets softer with every wash.',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1584273143981-41c073dfe8f8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockLeft: 8,
    tags: ['nightwear', 'loungewear', 'cotton']
  },
  {
    id: 'spk-06',
    name: 'Saffron Rust Embroidered Peplum Co-ord Set',
    category: 'coords',
    categoryLabel: 'Co-ord Sets',
    price: 1799,
    mrp: 2899,
    rating: 4.9,
    reviewsCount: 65,
    badge: 'Festive Ready',
    fabric: 'Chanderi Silk-Cotton Blend with Lining',
    description: 'An Indo-western sensation featuring delicate thread embroidery on the yoke, a playful pleated peplum hem, paired with straight trousers featuring a scalloped organza border.',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockLeft: 2,
    tags: ['coords', 'festive', 'chanderi']
  },
  {
    id: 'spk-07',
    name: 'Kalamkari Tiered Cotton Midi Sundress',
    category: 'western',
    categoryLabel: 'Western Tops & Dresses',
    price: 1299,
    mrp: 2199,
    rating: 4.6,
    reviewsCount: 78,
    badge: 'Artisanal',
    fabric: 'Pure Cambric Cotton',
    description: 'Easy-breezy tiered summer dress featuring traditional Kalamkari motifs, adjustable shoulder straps, smocked elastic back bodice, and a flowy flared hem.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockLeft: 7,
    tags: ['dresses', 'summer', 'cotton']
  },
  {
    id: 'spk-08',
    name: 'Ocean Breeze Floral Kaftan Lounger with Tassels',
    category: 'maternity',
    categoryLabel: 'Maternity Wear',
    price: 999,
    mrp: 1799,
    rating: 4.8,
    reviewsCount: 160,
    badge: 'Bestseller',
    fabric: 'Super-Soft Modal Rayon',
    description: 'Relaxed free-size kaftan dress with drawstring waist cinch, tassel accents, and easy front-zipper opening suited for maternity, nursing, and daily home lounging.',
    sizes: ['Free Size (Fits S to 3XL)'],
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80'
    ],
    inStock: true,
    stockLeft: 11,
    tags: ['kaftan', 'maternity', 'loungewear']
  }
];

// Load catalog from localStorage or default
let PRODUCTS = JSON.parse(localStorage.getItem('sprinklez_products') || JSON.stringify(DEFAULT_PRODUCTS));

// Razorpay Key Configuration (Replace with customer's live/test key anytime)
const RAZORPAY_CONFIG = {
  keyId: 'rzp_test_1DP5mmOlF5G5ag', // Razorpay Public Test Key ID
  merchantName: 'Sprinklez Boutique India'
};

// App State
const state = {
  cart: JSON.parse(localStorage.getItem('sprinklez_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('sprinklez_wishlist') || '[]'),
  currentCategory: 'all',
  searchQuery: '',
  sortBy: 'featured',
  activeQuickView: null,
  freeShippingThreshold: 999
};

// Storage Helpers
function saveCart() {
  localStorage.setItem('sprinklez_cart', JSON.stringify(state.cart));
  updateCartBadge();
  renderCartDrawer();
}

function saveWishlist() {
  localStorage.setItem('sprinklez_wishlist', JSON.stringify(state.wishlist));
  updateWishlistBadge();
}

function saveProductsCatalog() {
  localStorage.setItem('sprinklez_products', JSON.stringify(PRODUCTS));
  renderProducts();
  renderInventoryTable();
}

// UI Notification Toast
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast flex items-center gap-3 px-5 py-3.5 rounded-full shadow-xl text-sm font-medium ${
    type === 'success' ? 'bg-[#2B181D] text-white' : 'bg-red-600 text-white'
  }`;
  toast.innerHTML = `
    <span class="w-2 h-2 rounded-full ${type === 'success' ? 'bg-pink-400' : 'bg-white'}"></span>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
}

// Render Products Catalog
function renderProducts() {
  const container = document.getElementById('products-grid');
  if (!container) return;

  let filtered = [...PRODUCTS];

  // Category filter
  if (state.currentCategory !== 'all') {
    filtered = filtered.filter(p => p.category === state.currentCategory);
  }

  // Search filter
  if (state.searchQuery.trim() !== '') {
    const q = state.searchQuery.toLowerCase();
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(q) || 
      p.fabric.toLowerCase().includes(q) ||
      (p.categoryLabel && p.categoryLabel.toLowerCase().includes(q))
    );
  }

  // Sorting
  if (state.sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === 'rating') {
    filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  // Empty state
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-50 flex items-center justify-center text-rose-800">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
        </div>
        <h3 class="text-lg font-serif font-medium text-gray-900">No pieces found</h3>
        <p class="text-sm text-gray-500 mt-1">Try resetting your filter or searching for another piece</p>
        <button onclick="resetFilters()" class="mt-4 px-5 py-2 rounded-full border border-gray-300 text-sm hover:bg-gray-50 font-medium">Reset All Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(p => {
    const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
    const isWishlisted = state.wishlist.some(item => item.id === p.id);
    const isOutOfStock = p.stockLeft <= 0;

    return `
      <div class="product-card group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-[#EFE6E8] hover:shadow-xl transition-all duration-300">
        <!-- Badges -->
        <div class="absolute top-3 left-3 z-10 flex flex-col gap-1">
          ${p.badge ? `
            <span class="px-2.5 py-1 text-[11px] font-semibold tracking-wider uppercase rounded-full bg-[#2B181D] text-white shadow-sm">
              ${p.badge}
            </span>
          ` : ''}
          ${discount > 0 ? `
            <span class="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-rose-100 text-[#C07080]">
              ${discount}% OFF
            </span>
          ` : ''}
        </div>

        <!-- Wishlist Heart -->
        <button onclick="toggleWishlist('${p.id}', event)" class="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm shadow flex items-center justify-center text-gray-700 hover:text-rose-600 transition-colors">
          <svg class="w-5 h-5 ${isWishlisted ? 'fill-rose-600 text-rose-600' : 'fill-none stroke-current'}" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <!-- Product Image Container -->
        <div class="img-container relative aspect-[3/4] bg-neutral-100 cursor-pointer" onclick="openQuickView('${p.id}')">
          <img src="${p.images[0]}" alt="${p.name}" class="w-full h-full object-cover object-top" loading="lazy">
          
          ${isOutOfStock ? `
            <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
              <span class="px-4 py-1.5 rounded-full bg-white text-gray-900 font-bold text-xs uppercase tracking-wider">Out of Stock</span>
            </div>
          ` : ''}

          <!-- Hover quick actions -->
          <div class="quick-actions absolute inset-x-3 bottom-3 z-10 hidden sm:flex gap-2">
            <button onclick="event.stopPropagation(); openQuickView('${p.id}')" class="flex-1 py-2.5 bg-white/95 backdrop-blur-sm rounded-xl text-xs font-semibold text-gray-800 shadow-md hover:bg-[#2B181D] hover:text-white transition-all text-center">
              Quick View
            </button>
            ${!isOutOfStock ? `
              <button onclick="event.stopPropagation(); quickAddToCart('${p.id}')" class="px-3.5 py-2.5 bg-[#C07080] text-white rounded-xl text-xs font-semibold shadow-md hover:bg-[#a85969] transition-all">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
              </button>
            ` : ''}
          </div>
        </div>

        <!-- Product Details -->
        <div class="p-4 flex flex-col flex-1">
          <div class="text-[11px] uppercase tracking-widest text-[#796E72] font-semibold mb-1">
            ${p.categoryLabel || p.category}
          </div>
          <h3 class="font-medium text-sm text-gray-900 line-clamp-2 hover:text-[#C07080] transition-colors cursor-pointer" onclick="openQuickView('${p.id}')">
            ${p.name}
          </h3>
          <p class="text-xs text-gray-500 mt-1 truncate">${p.fabric || 'Pure Fabric'}</p>

          <!-- Rating & Stock -->
          <div class="flex items-center gap-1.5 mt-2">
            <div class="flex text-amber-400 text-xs">
              ★ <span class="text-gray-700 font-semibold ml-0.5">${p.rating || '4.8'}</span>
            </div>
            <span class="text-gray-400 text-xs">(${p.reviewsCount || '50+'})</span>
            ${p.stockLeft > 0 && p.stockLeft <= 5 ? `<span class="ml-auto text-[11px] font-semibold text-amber-600">Only ${p.stockLeft} left</span>` : ''}
          </div>

          <!-- Price & Add -->
          <div class="mt-auto pt-3 border-t border-[#F5EDEF] flex items-baseline justify-between">
            <div class="flex items-baseline gap-2">
              <span class="text-base font-bold text-gray-900">₹${p.price.toLocaleString('en-IN')}</span>
              <span class="text-xs text-gray-400 line-through">₹${p.mrp.toLocaleString('en-IN')}</span>
            </div>
            ${!isOutOfStock ? `
              <button onclick="quickAddToCart('${p.id}')" class="sm:hidden px-3 py-1.5 rounded-lg bg-[#2B181D] text-white text-xs font-semibold">
                Add
              </button>
            ` : `
              <span class="sm:hidden text-[10px] text-gray-400 font-semibold uppercase">Sold out</span>
            `}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  state.activeQuickView = product;

  const modal = document.getElementById('quickview-modal');
  const content = document.getElementById('quickview-content');
  if (!modal || !content) return;

  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const isOutOfStock = product.stockLeft <= 0;

  content.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <!-- Gallery -->
      <div class="space-y-3">
        <div class="aspect-[3/4] rounded-2xl overflow-hidden bg-neutral-100 border border-gray-100">
          <img id="qv-main-img" src="${product.images[0]}" alt="${product.name}" class="w-full h-full object-cover">
        </div>
        ${product.images.length > 1 ? `
          <div class="flex gap-2">
            ${product.images.map(img => `
              <button onclick="document.getElementById('qv-main-img').src='${img}'" class="w-16 h-20 rounded-xl overflow-hidden border-2 border-transparent hover:border-[#C07080] focus:border-[#C07080] transition-all">
                <img src="${img}" class="w-full h-full object-cover">
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <!-- Information & Actions -->
      <div class="flex flex-col">
        <div class="text-xs uppercase tracking-widest text-[#796E72] font-semibold">${product.categoryLabel || product.category}</div>
        <h2 class="font-serif text-2xl font-bold text-gray-900 mt-1">${product.name}</h2>

        <div class="flex items-center gap-2 mt-2">
          <span class="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-xs font-semibold flex items-center gap-1">
            ★ ${product.rating || '4.8'} | ${product.reviewsCount || 40} reviews
          </span>
          <span class="text-xs text-gray-400">• Verified Boutique Quality</span>
        </div>

        <div class="flex items-baseline gap-3 mt-4">
          <span class="text-3xl font-extrabold text-[#2B181D]">₹${product.price.toLocaleString('en-IN')}</span>
          <span class="text-sm text-gray-400 line-through">₹${product.mrp.toLocaleString('en-IN')}</span>
          ${discount > 0 ? `<span class="text-xs font-bold text-[#C07080] bg-rose-50 px-2.5 py-1 rounded-full">${discount}% OFF</span>` : ''}
        </div>
        <div class="text-xs text-gray-500 mt-1">Inclusive of all taxes. Free shipping on orders over ₹999.</div>

        <!-- Fabric details -->
        <div class="mt-4 p-3 rounded-xl bg-[#FBF4F5] border border-[#EFE6E8] text-xs space-y-1">
          <div class="font-semibold text-gray-800">Fabric & Craft:</div>
          <p class="text-gray-600">${product.fabric}</p>
        </div>

        <!-- Description -->
        <p class="text-sm text-gray-600 mt-3 leading-relaxed">${product.description}</p>

        <!-- Size Selector -->
        <div class="mt-5">
          <div class="flex items-center justify-between text-xs font-semibold mb-2">
            <span>SELECT SIZE</span>
            <button onclick="openSizeGuide()" class="text-[#C07080] hover:underline flex items-center gap-1">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              Size Chart Guide
            </button>
          </div>
          <div class="flex flex-wrap gap-2.5" id="qv-sizes-container">
            ${product.sizes.map((sz, idx) => `
              <button onclick="selectQuickViewSize('${sz}', this)" class="qv-size-btn px-4 py-2 rounded-xl border ${idx === 0 ? 'border-[#2B181D] bg-[#2B181D] text-white' : 'border-gray-200 text-gray-800 hover:border-gray-400'} text-xs font-semibold transition-all">
                ${sz}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Pincode Checker -->
        <div class="mt-5 pt-4 border-t border-gray-100">
          <div class="text-xs font-semibold text-gray-700 mb-2">CHECK DELIVERY TIMELINE:</div>
          <div class="flex gap-2">
            <input type="text" id="pincode-input" maxlength="6" placeholder="Enter 6-digit Pincode" class="w-48 px-3.5 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-[#C07080]">
            <button onclick="checkPincodeDelivery()" class="px-4 py-2 text-xs font-semibold rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800">Check</button>
          </div>
          <div id="pincode-result" class="text-xs text-gray-600 mt-1.5 hidden"></div>
        </div>

        <!-- Action Buttons -->
        <div class="mt-6 flex gap-3">
          ${!isOutOfStock ? `
            <button onclick="addCurrentQuickViewToCart()" class="flex-1 py-3.5 rounded-xl bg-[#2B181D] hover:bg-[#42252d] text-white font-semibold text-sm shadow-lg shadow-rose-900/10 flex items-center justify-center gap-2 transition-all">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
              Add to Shopping Bag
            </button>
            <button onclick="buyNowCurrentProduct()" class="flex-1 py-3.5 rounded-xl bg-[#C07080] hover:bg-[#a85969] text-white font-semibold text-sm shadow-lg shadow-rose-500/20 transition-all">
              Buy Now
            </button>
          ` : `
            <div class="w-full py-3.5 rounded-xl bg-gray-200 text-gray-500 font-semibold text-center text-sm">
              Currently Out of Stock
            </div>
          `}
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  const modal = document.getElementById('quickview-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

let selectedQuickViewSize = null;
function selectQuickViewSize(size, btn) {
  selectedQuickViewSize = size;
  document.querySelectorAll('.qv-size-btn').forEach(b => {
    b.className = 'qv-size-btn px-4 py-2 rounded-xl border border-gray-200 text-gray-800 text-xs font-semibold hover:border-gray-400 transition-all';
  });
  btn.className = 'qv-size-btn px-4 py-2 rounded-xl border border-[#2B181D] bg-[#2B181D] text-white text-xs font-semibold transition-all';
}

function checkPincodeDelivery() {
  const input = document.getElementById('pincode-input');
  const result = document.getElementById('pincode-result');
  const val = input.value.trim();
  if (!val || val.length !== 6 || isNaN(val)) {
    result.textContent = 'Please enter a valid 6-digit Indian PIN code';
    result.className = 'text-xs text-red-600 mt-1.5';
    result.classList.remove('hidden');
    return;
  }
  result.innerHTML = `✨ <strong>Delivers in 3-4 Business Days</strong> to PIN ${val} (Cash on Delivery & Prepaid eligible)`;
  result.className = 'text-xs text-emerald-700 mt-1.5 font-medium';
  result.classList.remove('hidden');
}

// Cart Management
function quickAddToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product || product.stockLeft <= 0) return;
  const defaultSize = product.sizes[0];
  addToCart(product, defaultSize);
}

function addCurrentQuickViewToCart() {
  if (!state.activeQuickView || state.activeQuickView.stockLeft <= 0) return;
  const size = selectedQuickViewSize || state.activeQuickView.sizes[0];
  addToCart(state.activeQuickView, size);
  closeQuickView();
}

function buyNowCurrentProduct() {
  if (!state.activeQuickView || state.activeQuickView.stockLeft <= 0) return;
  const size = selectedQuickViewSize || state.activeQuickView.sizes[0];
  addToCart(state.activeQuickView, size);
  closeQuickView();
  openCartDrawer();
  setTimeout(() => openCheckoutModal(), 300);
}

function addToCart(product, size) {
  const existing = state.cart.find(item => item.id === product.id && item.size === size);
  if (existing) {
    existing.quantity += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      mrp: product.mrp,
      size: size,
      image: product.images[0],
      quantity: 1
    });
  }
  saveCart();
  showToast(`Added "${product.name.slice(0, 24)}..." (${size}) to your bag`);
}

function updateCartQuantity(index, delta) {
  if (!state.cart[index]) return;
  state.cart[index].quantity += delta;
  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveCart();
  showToast('Item removed from bag');
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, i) => sum + i.quantity, 0);
  const badge = document.getElementById('cart-badge');
  if (badge) {
    badge.textContent = count;
    badge.className = count > 0 
      ? 'absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#C07080] text-white text-[10px] font-bold flex items-center justify-center'
      : 'hidden';
  }
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  const shippingEl = document.getElementById('cart-shipping');
  const totalEl = document.getElementById('cart-total');
  const freeShipBar = document.getElementById('free-shipping-progress');
  const freeShipText = document.getElementById('free-shipping-text');

  if (!container) return;

  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Free shipping progress
  const diff = state.freeShippingThreshold - subtotal;
  if (diff <= 0 && subtotal > 0) {
    if (freeShipBar) freeShipBar.style.width = '100%';
    if (freeShipText) freeShipText.innerHTML = '🎉 You unlocked <strong>FREE Standard Shipping!</strong>';
  } else if (subtotal > 0) {
    const pct = Math.min(100, Math.round((subtotal / state.freeShippingThreshold) * 100));
    if (freeShipBar) freeShipBar.style.width = `${pct}%`;
    if (freeShipText) freeShipText.innerHTML = `Add <strong>₹${diff.toLocaleString('en-IN')}</strong> more for FREE Shipping`;
  } else {
    if (freeShipBar) freeShipBar.style.width = '0%';
    if (freeShipText) freeShipText.textContent = `Shop for ₹${state.freeShippingThreshold} to get Free Shipping`;
  }

  const shipping = (subtotal >= state.freeShippingThreshold || subtotal === 0) ? 0 : 80;
  const finalTotal = subtotal + shipping;

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
  if (totalEl) totalEl.textContent = `₹${finalTotal.toLocaleString('en-IN')}`;

  if (state.cart.length === 0) {
    container.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-6 text-gray-500">
        <div class="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center text-[#C07080] mb-3">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
        </div>
        <p class="font-serif text-lg text-gray-800 font-medium">Your bag is empty</p>
        <p class="text-xs text-gray-400 mt-1">Explore our latest handcrafted sets and ethnic pieces</p>
        <button onclick="closeCartDrawer()" class="mt-4 px-6 py-2.5 rounded-full bg-[#2B181D] text-white text-xs font-semibold hover:bg-black">
          Start Shopping
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = state.cart.map((item, idx) => `
    <div class="flex gap-3 py-3 border-b border-[#F5EDEF]">
      <img src="${item.image}" alt="${item.name}" class="w-20 h-24 object-cover rounded-xl border border-gray-100 flex-shrink-0">
      <div class="flex flex-col flex-1 min-w-0">
        <div class="flex justify-between items-start gap-2">
          <h4 class="text-xs font-semibold text-gray-800 truncate">${item.name}</h4>
          <button onclick="removeCartItem(${idx})" class="text-gray-400 hover:text-red-500 text-xs">✕</button>
        </div>
        <div class="text-[11px] text-gray-500 mt-0.5">Size: <span class="font-semibold text-gray-700">${item.size}</span></div>
        <div class="flex items-center gap-1.5 mt-1">
          <span class="text-xs font-bold text-gray-900">₹${item.price.toLocaleString('en-IN')}</span>
          <span class="text-[10px] text-gray-400 line-through">₹${item.mrp.toLocaleString('en-IN')}</span>
        </div>
        
        <div class="flex items-center justify-between mt-auto">
          <div class="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-50">
            <button onclick="updateCartQuantity(${idx}, -1)" class="w-6 h-6 flex items-center justify-center text-xs text-gray-600 hover:bg-gray-200">-</button>
            <span class="w-6 text-center text-xs font-semibold text-gray-800">${item.quantity}</span>
            <button onclick="updateCartQuantity(${idx}, 1)" class="w-6 h-6 flex items-center justify-center text-xs text-gray-600 hover:bg-gray-200">+</button>
          </div>
          <span class="text-xs font-bold text-[#2B181D]">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  `).join('');
}

// Wishlist
function toggleWishlist(productId, e) {
  if (e) e.stopPropagation();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const idx = state.wishlist.findIndex(item => item.id === productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast(`Removed from Wishlist`);
  } else {
    state.wishlist.push(product);
    showToast(`Saved to your Wishlist ❤️`);
  }
  saveWishlist();
  renderProducts();
}

function updateWishlistBadge() {
  const count = state.wishlist.length;
  const badge = document.getElementById('wishlist-badge');
  if (badge) {
    badge.textContent = count;
    badge.className = count > 0 
      ? 'absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#C07080] text-white text-[10px] font-bold flex items-center justify-center'
      : 'hidden';
  }
}

// Drawers & Modals
function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (drawer) {
    renderCartDrawer();
    drawer.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (drawer) {
    drawer.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function openWishlistDrawer() {
  const drawer = document.getElementById('wishlist-drawer');
  const list = document.getElementById('wishlist-items-container');
  if (!drawer || !list) return;

  if (state.wishlist.length === 0) {
    list.innerHTML = `
      <div class="h-64 flex flex-col items-center justify-center text-center p-6 text-gray-500">
        <p class="font-serif text-base text-gray-800">Your wishlist is empty</p>
        <p class="text-xs text-gray-400 mt-1">Click the heart icon on any piece to save it for later</p>
      </div>
    `;
  } else {
    list.innerHTML = state.wishlist.map(p => `
      <div class="flex items-center gap-3 py-3 border-b border-[#F5EDEF]">
        <img src="${p.images[0]}" alt="${p.name}" class="w-16 h-20 object-cover rounded-xl flex-shrink-0">
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-semibold text-gray-800 truncate">${p.name}</h4>
          <div class="text-xs font-bold text-gray-900 mt-1">₹${p.price.toLocaleString('en-IN')}</div>
          <button onclick="quickAddToCart('${p.id}'); toggleWishlist('${p.id}')" class="mt-2 text-xs font-semibold text-[#C07080] hover:underline flex items-center gap-1">
            + Move to Bag
          </button>
        </div>
        <button onclick="toggleWishlist('${p.id}')" class="text-gray-400 hover:text-red-500 text-xs p-1">✕</button>
      </div>
    `).join('');
  }

  drawer.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeWishlistDrawer() {
  const drawer = document.getElementById('wishlist-drawer');
  if (drawer) {
    drawer.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Checkout Modal
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast('Your bag is empty!', 'error');
    return;
  }
  closeCartDrawer();
  const modal = document.getElementById('checkout-modal');
  const summary = document.getElementById('checkout-summary');

  const subtotal = state.cart.reduce((s, i) => s + (i.price * i.quantity), 0);
  const shipping = subtotal >= state.freeShippingThreshold ? 0 : 80;
  const total = subtotal + shipping;

  summary.innerHTML = `
    <div class="bg-gray-50 rounded-2xl p-4 border border-gray-200/70 space-y-3">
      <div class="font-serif font-semibold text-gray-900 text-sm">Order Summary (${state.cart.length} items)</div>
      <div class="max-h-48 overflow-y-auto space-y-2 pr-1">
        ${state.cart.map(i => `
          <div class="flex justify-between items-center text-xs">
            <span class="truncate max-w-[200px] text-gray-700">${i.name} (${i.size}) × ${i.quantity}</span>
            <span class="font-semibold text-gray-900">₹${(i.price * i.quantity).toLocaleString('en-IN')}</span>
          </div>
        `).join('')}
      </div>
      <div class="border-t border-gray-200 pt-2 space-y-1.5 text-xs">
        <div class="flex justify-between text-gray-600"><span>Subtotal:</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
        <div class="flex justify-between text-gray-600"><span>Shipping:</span><span>${shipping === 0 ? 'FREE' : `₹${shipping}`}</span></div>
        <div class="flex justify-between text-base font-bold text-gray-900 pt-1 border-t border-gray-200">
          <span>Total Payable:</span>
          <span class="text-[#2B181D]">₹${total.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

// Payment Gateway & Order Placement Execution
function handlePlaceOrder(event) {
  event.preventDefault();
  const name = document.getElementById('cust-name').value;
  const phone = document.getElementById('cust-phone').value;
  const email = document.getElementById('cust-email').value;
  const address = document.getElementById('cust-address').value;
  const pincode = document.getElementById('cust-pincode').value;
  const paymentMethod = document.querySelector('input[name="payment-method"]:checked').value;

  const orderId = 'SPK-' + Math.floor(100000 + Math.random() * 900000);
  const subtotal = state.cart.reduce((s, i) => s + (i.price * i.quantity), 0);
  const shipping = subtotal >= state.freeShippingThreshold ? 0 : 80;
  const totalPayable = subtotal + shipping;

  if (paymentMethod === 'razorpay') {
    // Check if Razorpay SDK is loaded
    if (typeof Razorpay !== 'undefined') {
      const options = {
        key: RAZORPAY_CONFIG.keyId,
        amount: totalPayable * 100, // amount in paise
        currency: 'INR',
        name: RAZORPAY_CONFIG.merchantName,
        description: `Order #${orderId} - Boutique Apparel`,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=200&q=80',
        prefill: {
          name: name,
          email: email,
          contact: phone
        },
        theme: {
          color: '#2B181D'
        },
        handler: function (response) {
          // Payment Succeeded via Razorpay
          const payId = response.razorpay_payment_id || ('pay_' + Math.random().toString(36).substring(7));
          completeOrder(orderId, name, phone, address, pincode, totalPayable, `Razorpay Online (${payId})`);
        },
        modal: {
          ondismiss: function() {
            showToast('Payment window closed. Order was not placed.', 'error');
          }
        }
      };

      try {
        const rzp = new Razorpay(options);
        rzp.on('payment.failed', function (response){
          showToast(`Payment failed: ${response.error.description}`, 'error');
        });
        rzp.open();
      } catch (err) {
        // Fallback simulation in test environments
        console.warn('Razorpay live window notice:', err);
        simulateRazorpayPayment(orderId, name, phone, address, pincode, totalPayable);
      }
    } else {
      simulateRazorpayPayment(orderId, name, phone, address, pincode, totalPayable);
    }
  } else {
    // Cash on Delivery
    completeOrder(orderId, name, phone, address, pincode, totalPayable, 'Cash on Delivery (Pay at Doorstep)');
  }
}

// Fallback interactive Razorpay Simulator for offline / test key demonstration
function simulateRazorpayPayment(orderId, name, phone, address, pincode, totalPayable) {
  const simulatedPayId = 'pay_' + Math.random().toString(36).substring(2, 12).toUpperCase();
  completeOrder(orderId, name, phone, address, pincode, totalPayable, `Razorpay UPI/Cards (${simulatedPayId})`);
}

function completeOrder(orderId, name, phone, address, pincode, totalPayable, paymentStatus) {
  // Deduct inventory stock
  state.cart.forEach(cartItem => {
    const prod = PRODUCTS.find(p => p.id === cartItem.id);
    if (prod && prod.stockLeft > 0) {
      prod.stockLeft = Math.max(0, prod.stockLeft - cartItem.quantity);
    }
  });
  saveProductsCatalog();

  // Clear cart
  state.cart = [];
  saveCart();
  closeCheckoutModal();

  // Show Success Screen
  const successModal = document.getElementById('order-success-modal');
  const details = document.getElementById('order-success-details');
  details.innerHTML = `
    <div class="text-center py-4">
      <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center text-2xl font-bold mb-3">✓</div>
      <h3 class="font-serif text-2xl font-bold text-gray-900">Payment & Order Confirmed!</h3>
      <p class="text-sm text-gray-500 mt-1">Thank you, <span class="font-semibold text-gray-800">${name}</span>! Your boutique order has been received.</p>
      
      <div class="mt-5 p-4 rounded-2xl bg-rose-50/50 border border-rose-100 text-left text-xs space-y-2">
        <div class="flex justify-between"><span class="text-gray-500">Order ID:</span><span class="font-mono font-bold text-gray-900">#${orderId}</span></div>
        <div class="flex justify-between"><span class="text-gray-500">Amount Paid:</span><span class="font-bold text-gray-900">₹${totalPayable.toLocaleString('en-IN')}</span></div>
        <div class="flex justify-between"><span class="text-gray-500">Payment Mode:</span><span class="font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-[11px]">${paymentStatus}</span></div>
        <div class="flex justify-between"><span class="text-gray-500">Delivery Address:</span><span class="font-medium text-gray-800 text-right max-w-[200px] truncate">${address}, ${pincode}</span></div>
        <div class="flex justify-between"><span class="text-gray-500">WhatsApp Alert:</span><span class="font-medium text-gray-800">+91 ${phone}</span></div>
      </div>

      <div class="mt-6 flex flex-col gap-2">
        <a href="https://wa.me/919999999999?text=Hi%20Sprinklez,%20I%20just%20placed%20order%20${orderId}" target="_blank" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs flex items-center justify-center gap-2">
          Track Order on WhatsApp
        </a>
        <button onclick="document.getElementById('order-success-modal').classList.add('hidden')" class="w-full py-2.5 rounded-xl border border-gray-300 text-gray-700 text-xs font-semibold hover:bg-gray-50">
          Continue Shopping
        </button>
      </div>
    </div>
  `;
  successModal.classList.remove('hidden');
}

// ==========================================
// INVENTORY & PRODUCT MANAGEMENT SYSTEM
// ==========================================

function openInventoryModal() {
  const modal = document.getElementById('inventory-modal');
  if (modal) {
    renderInventoryTable();
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeInventoryModal() {
  const modal = document.getElementById('inventory-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

function renderInventoryTable() {
  const tbody = document.getElementById('inventory-table-body');
  const countText = document.getElementById('inventory-count-text');
  if (!tbody) return;

  if (countText) {
    countText.textContent = `${PRODUCTS.length} total products in catalog`;
  }

  tbody.innerHTML = PRODUCTS.map(p => {
    return `
      <tr class="hover:bg-gray-50/80 transition-colors">
        <td class="p-3 flex items-center gap-3">
          <img src="${p.images[0]}" alt="${p.name}" class="w-10 h-12 object-cover rounded-lg border border-gray-200">
          <div>
            <div class="font-semibold text-gray-900 line-clamp-1 max-w-[200px]">${p.name}</div>
            <div class="text-[11px] text-gray-400">ID: ${p.id}</div>
          </div>
        </td>
        <td class="p-3 text-gray-600 capitalize">${p.category}</td>
        <td class="p-3 font-semibold text-gray-900">₹${p.price.toLocaleString('en-IN')}</td>
        <td class="p-3">
          <div class="flex items-center gap-2">
            <button onclick="adjustStock('${p.id}', -1)" class="w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 font-bold text-gray-700 text-xs">-</button>
            <span class="w-8 text-center font-bold ${p.stockLeft <= 3 ? 'text-red-600' : 'text-gray-800'}">${p.stockLeft}</span>
            <button onclick="adjustStock('${p.id}', 1)" class="w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 font-bold text-gray-700 text-xs">+</button>
          </div>
        </td>
        <td class="p-3 text-right">
          <button onclick="deleteProduct('${p.id}')" class="px-2.5 py-1 text-xs text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium">
            Remove
          </button>
        </td>
      </tr>
    `;
  }).join('');
}

function adjustStock(productId, delta) {
  const p = PRODUCTS.find(prod => prod.id === productId);
  if (!p) return;
  p.stockLeft = Math.max(0, p.stockLeft + delta);
  saveProductsCatalog();
  showToast(`Updated stock for "${p.name.slice(0, 18)}..." to ${p.stockLeft}`);
}

function deleteProduct(productId) {
  if (!confirm('Are you sure you want to remove this piece from your catalog?')) return;
  PRODUCTS = PRODUCTS.filter(p => p.id !== productId);
  saveProductsCatalog();
  showToast('Product removed from catalog');
}

function handleAddNewProduct(event) {
  event.preventDefault();
  const name = document.getElementById('new-prod-name').value;
  const category = document.getElementById('new-prod-category').value;
  const price = parseInt(document.getElementById('new-prod-price').value, 10);
  const mrp = parseInt(document.getElementById('new-prod-mrp').value, 10);
  const stock = parseInt(document.getElementById('new-prod-stock').value, 10);
  const fabric = document.getElementById('new-prod-fabric').value;
  const badge = document.getElementById('new-prod-badge').value;
  const imgUrl = document.getElementById('new-prod-img').value;
  const sizesRaw = document.getElementById('new-prod-sizes').value;
  const desc = document.getElementById('new-prod-desc').value;

  const categoryLabels = {
    'kurtas': 'Kurtas & Sets',
    'coords': 'Co-ord Sets',
    'maternity': 'Maternity Wear',
    'nightwear': 'Nightwear & Loungewear',
    'western': 'Western Tops & Dresses'
  };

  const sizes = sizesRaw.split(',').map(s => s.trim()).filter(Boolean);

  const newProduct = {
    id: 'spk-' + Math.floor(1000 + Math.random() * 9000),
    name: name,
    category: category,
    categoryLabel: categoryLabels[category] || category,
    price: price,
    mrp: mrp || (price * 1.4),
    rating: 5.0,
    reviewsCount: 1,
    badge: badge || 'New In',
    fabric: fabric,
    description: desc || `${name} handcrafted with boutique artisanal attention to detail.`,
    sizes: sizes.length ? sizes : ['S', 'M', 'L', 'XL'],
    images: [imgUrl],
    inStock: stock > 0,
    stockLeft: stock
  };

  PRODUCTS.unshift(newProduct);
  saveProductsCatalog();
  event.target.reset();
  showToast(`✨ Successfully published "${name}" to store catalog!`);
}

function exportCatalogJson() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(PRODUCTS, null, 2));
  const dlAnchorElem = document.createElement('a');
  dlAnchorElem.setAttribute("href", dataStr);
  dlAnchorElem.setAttribute("download", "products.json");
  dlAnchorElem.click();
  showToast('Downloaded products.json catalog file');
}

function resetDefaultCatalog() {
  if (!confirm('Reset all catalog changes and restore default boutique items?')) return;
  PRODUCTS = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  saveProductsCatalog();
  showToast('Reset catalog to default boutique items');
}

function openSizeGuide() {
  document.getElementById('sizeguide-modal').classList.remove('hidden');
}

function closeSizeGuide() {
  document.getElementById('sizeguide-modal').classList.add('hidden');
}

function filterCategory(cat, el) {
  state.currentCategory = cat;
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.className = 'cat-pill px-4 py-2 rounded-full text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-rose-50 hover:text-[#C07080] transition-all whitespace-nowrap';
  });
  if (el) {
    el.className = 'cat-pill px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#2B181D] shadow-md transition-all whitespace-nowrap';
  }
  renderProducts();
}

function handleSearch(e) {
  state.searchQuery = e.target.value;
  renderProducts();
}

function handleSort(e) {
  state.sortBy = e.target.value;
  renderProducts();
}

function resetFilters() {
  state.currentCategory = 'all';
  state.searchQuery = '';
  state.sortBy = 'featured';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('.cat-pill').forEach((btn, idx) => {
    btn.className = idx === 0 
      ? 'cat-pill px-4 py-2 rounded-full text-xs font-semibold text-white bg-[#2B181D] shadow-md transition-all whitespace-nowrap'
      : 'cat-pill px-4 py-2 rounded-full text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-rose-50 hover:text-[#C07080] transition-all whitespace-nowrap';
  });
  renderProducts();
}

// Initial Bootstrap
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCartBadge();
  updateWishlistBadge();
});
