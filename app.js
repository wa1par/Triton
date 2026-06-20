/* ==========================================================================
   TRITON SURFWEAR - INTERACTIVE APPLICATION LOGIC
   ========================================================================== */

// 1. Catalog Products Data
const PRODUCTS = [
  {
    id: 1,
    name: "Triton Pacific Blue",
    category: "classic",
    price: 89.90,
    badge: "Popular",
    colors: {
      primary: "#0c2c4d",
      secondary: "#00f2fe",
      collar: "#00f2fe"
    },
    logo: {
      style: "trident",
      color: "gold",
      pos: "chest"
    }
  },
  {
    id: 2,
    name: "Triton Sunset Coral",
    category: "classic",
    price: 89.90,
    badge: "Nuevo",
    colors: {
      primary: "#d35255",
      secondary: "#ffffff",
      collar: "#d35255"
    },
    logo: {
      style: "wave",
      color: "white",
      pos: "sleeve"
    }
  },
  {
    id: 3,
    name: "Triton Maverick's Teal",
    category: "sport",
    price: 94.90,
    badge: "Resistente",
    colors: {
      primary: "#0b6973",
      secondary: "#00f2fe",
      collar: "#191f28"
    },
    logo: {
      style: "trident",
      color: "cyan",
      pos: "chest"
    }
  },
  {
    id: 4,
    name: "Triton Waimea Black",
    category: "premium",
    price: 99.90,
    badge: "Edición Limitada",
    colors: {
      primary: "#191f28",
      secondary: "#f59e0b",
      collar: "#f59e0b"
    },
    logo: {
      style: "trident",
      color: "gold",
      pos: "back"
    }
  },
  {
    id: 5,
    name: "Triton Sandy Gold",
    category: "classic",
    price: 89.90,
    badge: "Sol y Playa",
    colors: {
      primary: "#c3ad7d",
      secondary: "#191f28",
      collar: "#c3ad7d"
    },
    logo: {
      style: "wave",
      color: "white",
      pos: "chest"
    }
  },
  {
    id: 6,
    name: "Triton Ocean Emerald",
    category: "premium",
    price: 99.90,
    badge: "Edición Limitada",
    colors: {
      primary: "#0f624d",
      secondary: "#c3ad7d",
      collar: "#0f624d"
    },
    logo: {
      style: "trident",
      color: "gold",
      pos: "sleeve"
    }
  }
];

// Color mapping for customizer
const COLOR_MAP = {
  pacific: { name: "Azul Pacífico", hex: "#0c2c4d" },
  teal: { name: "Verde Aqua", hex: "#0b6973" },
  coral: { name: "Coral Atardecer", hex: "#d35255" },
  charcoal: { name: "Negro Carbón", hex: "#191f28" },
  sand: { name: "Arena Dorada", hex: "#c3ad7d" },
  emerald: { name: "Esmeralda Marina", hex: "#0f624d" }
};

const LOGO_COLOR_MAP = {
  gold: "#d4af37",
  white: "#ffffff",
  cyan: "#00f2fe"
};

// 2. State Variables
let cart = JSON.parse(localStorage.getItem('triton_cart')) || [];
let activeCategory = 'all';

// Customizer current selection state
let customizerState = {
  baseColorKey: 'pacific',
  collarStyle: 'matching', // matching, cyan, white, black
  logoStyle: 'trident',    // trident, wave, none
  logoColorKey: 'gold',
  logoPos: 'chest',        // chest, sleeve, back
  size: 'M',
  price: 119.90
};

// 3. Helper Functions to generate Polo SVG Dynamically
function getLogoMarkup(style, colorHex) {
  if (style === 'none') return '';
  if (style === 'trident') {
    return `<path d="M 0,-12 L 0,10 M -8,-2 L -5,-2 C -5,4 -1,6 0,6 C 1,6 5,4 5,-2 L 8,-2 M -8,-5 L -8,-2 M 8,-5 L 8,-2 M 0,-12 L -2,-8 M 0,-12 L 2,-8" stroke="${colorHex}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;
  }
  if (style === 'wave') {
    return `<path d="M -10,3 C -5,-3 0,5 5,-1 C 8,-4 10,-2 10,-2 C 10,-2 8,-4 5,-1 C 0,5 -5,-3 -10,3 Z" fill="${colorHex}" />`;
  }
  return '';
}

function getLogoTransform(pos) {
  if (pos === 'chest') return 'translate(170, 160) scale(0.6)';
  if (pos === 'sleeve') return 'translate(95, 175) scale(0.5) rotate(20)';
  if (pos === 'back') return 'translate(200, 230) scale(0.9)'; // Center chest large
  return 'translate(170, 160) scale(0.6)';
}

function generatePoloSvgString(primary, secondary, collar, logoStyle, logoColor, logoPos, uniqueId = '') {
  const shadowId = `shadow-${uniqueId || Math.random().toString(36).substr(2, 9)}`;
  const bodyGradId = `body-grad-${uniqueId || Math.random().toString(36).substr(2, 9)}`;
  const sleeveLGradId = `sleeve-l-${uniqueId || Math.random().toString(36).substr(2, 9)}`;
  const sleeveRGradId = `sleeve-r-${uniqueId || Math.random().toString(36).substr(2, 9)}`;
  
  const logoColorHex = LOGO_COLOR_MAP[logoColor] || logoColor;
  const logoMarkup = getLogoMarkup(logoStyle, logoColorHex);
  const logoTransform = getLogoTransform(logoPos);

  return `
    <svg class="polo-svg-graphic" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="${shadowId}" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="10" stdDeviation="7" flood-color="#000" flood-opacity="0.22" />
        </filter>
        <linearGradient id="${bodyGradId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.12"/>
          <stop offset="50%" stop-color="#000000" stop-opacity="0"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.32"/>
        </linearGradient>
        <linearGradient id="${sleeveLGradId}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#000000" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.08"/>
        </linearGradient>
        <linearGradient id="${sleeveRGradId}" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#000000" stop-opacity="0.22"/>
        </linearGradient>
      </defs>
      <g filter="url(#${shadowId})">
        <!-- Left Sleeve -->
        <path d="M 120,120 L 70,160 L 90,200 L 135,165 Z" fill="${primary}" />
        <path d="M 120,120 L 70,160 L 90,200 L 135,165 Z" fill="url(#${sleeveLGradId})" />
        <path d="M 70,160 L 65,164 L 85,204 L 90,200 Z" fill="${secondary}" />

        <!-- Right Sleeve -->
        <path d="M 280,120 L 330,160 L 310,200 L 265,165 Z" fill="${primary}" />
        <path d="M 280,120 L 330,160 L 310,200 L 265,165 Z" fill="url(#${sleeveRGradId})" />
        <path d="M 330,160 L 335,164 L 315,204 L 310,200 Z" fill="${secondary}" />

        <!-- Body -->
        <path d="M 120,120 L 135,165 L 140,340 Q 200,345 260,340 L 265,165 L 280,120 Q 200,125 120,120 Z" fill="${primary}" />
        <path d="M 120,120 L 135,165 L 140,340 Q 200,345 260,340 L 265,165 L 280,120 Q 200,125 120,120 Z" fill="url(#${bodyGradId})" />

        <!-- Folds & Shading details -->
        <path d="M 135,165 Q 170,180 200,175 Q 230,180 265,165" fill="none" stroke="#000000" stroke-width="3" stroke-opacity="0.08" />
        <path d="M 140,240 Q 200,252 260,235" fill="none" stroke="#000000" stroke-width="4" stroke-opacity="0.06" />
        <path d="M 140,295 Q 200,305 260,290" fill="none" stroke="#ffffff" stroke-width="3" stroke-opacity="0.07" />

        <!-- Placket -->
        <path d="M 190,125 L 210,125 L 210,195 Q 200,200 190,195 Z" fill="${primary}" />
        <path d="M 190,125 L 210,125 L 210,195 Q 200,200 190,195 Z" fill="url(#${bodyGradId})" />
        <line x1="200" y1="125" x2="200" y2="190" stroke="#000000" stroke-opacity="0.15" stroke-width="1" />

        <!-- Buttons -->
        <circle cx="200" cy="142" r="3.5" fill="#ffffff" stroke="#cccccc" stroke-width="0.5" />
        <circle cx="200" cy="162" r="3.5" fill="#ffffff" stroke="#cccccc" stroke-width="0.5" />
        <circle cx="200" cy="182" r="3.5" fill="#ffffff" stroke="#cccccc" stroke-width="0.5" />

        <!-- Collar -->
        <path d="M 200,128 L 120,120 Q 150,110 200,128 Z" fill="${collar}" />
        <path d="M 200,128 L 280,120 Q 250,110 200,128 Z" fill="${collar}" />
        <path d="M 120,120 L 175,155 L 200,128 L 225,155 L 280,120 Q 200,135 120,120 Z" fill="${collar}" />
        <path d="M 120,120 L 175,155 L 200,128 L 225,155 L 280,120 Q 200,135 120,120 Z" fill="url(#${bodyGradId})" />

        <!-- Hem -->
        <path d="M 140,335 Q 200,340 260,335" fill="none" stroke="#000000" stroke-opacity="0.15" stroke-width="1.5" stroke-dasharray="3,2" />

        <!-- Logo -->
        <g transform="${logoTransform}">
          ${logoMarkup}
        </g>
      </g>
    </svg>
  `;
}

// 4. Initializing Catalog Rendering
function renderCatalog() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;
  grid.innerHTML = '';

  const filtered = PRODUCTS.filter(p => activeCategory === 'all' || p.category === activeCategory);

  filtered.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card reveal-item';
    
    // Dynamic styling category name
    const categoryName = p.category === 'classic' ? 'Básico' : p.category === 'sport' ? 'Deportivo' : 'Edición Limitada';
    
    // Generate the SVG code for the product
    const svgStr = generatePoloSvgString(
      p.colors.primary, 
      p.colors.secondary, 
      p.colors.collar, 
      p.logo.style, 
      p.logo.color, 
      p.logo.pos,
      `prod-${p.id}`
    );

    card.innerHTML = `
      <div class="product-image-container">
        ${p.badge ? `<span class="product-badge badge-${p.category}">${p.badge}</span>` : ''}
        <div class="product-card-polo-svg">
          ${svgStr}
        </div>
      </div>
      <div class="product-details">
        <span class="product-category">${categoryName}</span>
        <h3 class="product-title">${p.name}</h3>
        <span class="product-price">S/ ${p.price.toFixed(2)}</span>
        <button class="btn-add-cart" data-id="${p.id}">
          Añadir al Carrito <i class="ri-add-line"></i>
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  // Re-run intersection observer on newly loaded elements
  initRevealScroll();
}

// 5. Customizer Management Logic
function updateCustomizerPreview() {
  const baseColor = COLOR_MAP[customizerState.baseColorKey].hex;
  
  // Decide collar and cuffs colors
  let collarColor = baseColor;
  let secondaryColor = baseColor;
  
  if (customizerState.collarStyle === 'cyan') {
    collarColor = '#00f2fe';
    secondaryColor = '#00f2fe';
  } else if (customizerState.collarStyle === 'white') {
    collarColor = '#ffffff';
    secondaryColor = '#ffffff';
  } else if (customizerState.collarStyle === 'black') {
    collarColor = '#191f28';
    secondaryColor = '#191f28';
  }

  // Update elements on Customizer SVG
  const svgGroup = document.getElementById('custom-polo-group');
  if (svgGroup) {
    document.getElementById('cust-body').setAttribute('fill', baseColor);
    document.getElementById('cust-sleeve-left').setAttribute('fill', baseColor);
    document.getElementById('cust-sleeve-right').setAttribute('fill', baseColor);
    document.getElementById('cust-placket').setAttribute('fill', baseColor);
    
    // Collar pieces
    document.getElementById('cust-collar-l').setAttribute('fill', collarColor);
    document.getElementById('cust-collar-r').setAttribute('fill', collarColor);
    document.getElementById('cust-collar-m').setAttribute('fill', collarColor);
    
    // Cuffs
    document.getElementById('cust-cuff-left').setAttribute('fill', secondaryColor);
    document.getElementById('cust-cuff-right').setAttribute('fill', secondaryColor);

    // Logo Anchor
    const logoAnchor = document.getElementById('cust-logo-anchor');
    if (logoAnchor) {
      const logoColorHex = LOGO_COLOR_MAP[customizerState.logoColorKey];
      logoAnchor.innerHTML = getLogoMarkup(customizerState.logoStyle, logoColorHex);
      logoAnchor.setAttribute('transform', getLogoTransform(customizerState.logoPos));
    }
  }

  // Hide or show logo settings depending on logo selection
  const logoColorContainer = document.getElementById('logo-color-container');
  const logoPosContainer = document.getElementById('logo-pos-container');
  if (customizerState.logoStyle === 'none') {
    if (logoColorContainer) logoColorContainer.classList.add('hidden');
    if (logoPosContainer) logoPosContainer.classList.add('hidden');
  } else {
    if (logoColorContainer) logoColorContainer.classList.remove('hidden');
    if (logoPosContainer) logoPosContainer.classList.remove('hidden');
  }

  // Update details summary text
  const sizeText = customizerState.size;
  const colorText = COLOR_MAP[customizerState.baseColorKey].name;
  document.getElementById('preview-polo-name').innerHTML = `Triton Custom (${sizeText} / ${colorText})`;
}

// Attach event listeners to all Customizer controls
function initCustomizer() {
  // Base colors
  const colorRadios = document.querySelectorAll('input[name="polo-base-color"]');
  colorRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      customizerState.baseColorKey = e.target.value;
      updateCustomizerPreview();
    });
  });

  // Collar Styles
  const collarButtons = document.querySelectorAll('[data-collar-style]');
  collarButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      collarButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      customizerState.collarStyle = btn.dataset.collarStyle;
      updateCustomizerPreview();
    });
  });

  // Logo Styles
  const logoButtons = document.querySelectorAll('[data-logo-style]');
  logoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      logoButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      customizerState.logoStyle = btn.dataset.logoStyle;
      updateCustomizerPreview();
    });
  });

  // Logo Colors
  const logoColorRadios = document.querySelectorAll('input[name="logo-color"]');
  logoColorRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      customizerState.logoColorKey = e.target.value;
      updateCustomizerPreview();
    });
  });

  // Logo Positions
  const logoPosButtons = document.querySelectorAll('[data-logo-pos]');
  logoPosButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      logoPosButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      customizerState.logoPos = btn.dataset.logoPos;
      updateCustomizerPreview();
    });
  });

  // Sizes
  const sizeRadios = document.querySelectorAll('input[name="polo-size"]');
  sizeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      customizerState.size = e.target.value;
      updateCustomizerPreview();
    });
  });

  // Add Custom Polo Button
  const btnCustomAdd = document.getElementById('btn-custom-add-to-cart');
  if (btnCustomAdd) {
    btnCustomAdd.addEventListener('click', () => {
      addCustomPoloToCart();
    });
  }

  // Initial preview update
  updateCustomizerPreview();
}

// 6. Cart Business Logic
function saveCart() {
  localStorage.setItem('triton_cart', JSON.stringify(cart));
  updateCartBadge();
  renderCartList();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  if (!badge) return;
  const count = cart.reduce((total, item) => total + item.qty, 0);
  badge.textContent = count;
  
  // Animate badge pulsing
  if (count > 0) {
    badge.style.transform = 'scale(1.3)';
    setTimeout(() => {
      badge.style.transform = 'scale(1)';
    }, 200);
  }
}

function addProductToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  // Search if standard product already exists in cart with default size M
  const cartItemKey = `standard-${product.id}-M`;
  const existing = cart.find(item => item.key === cartItemKey);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key: cartItemKey,
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      isCustom: false,
      options: {
        primary: product.colors.primary,
        secondary: product.colors.secondary,
        collar: product.colors.collar,
        logoStyle: product.logo.style,
        logoColor: product.logo.color,
        logoPos: product.logo.pos,
        size: "M"
      }
    });
  }

  showToast(`Añadido: ${product.name}`);
  saveCart();
}

function addCustomPoloToCart() {
  const baseColor = COLOR_MAP[customizerState.baseColorKey].hex;
  const colorName = COLOR_MAP[customizerState.baseColorKey].name;
  
  let collarColor = baseColor;
  let secondaryColor = baseColor;
  if (customizerState.collarStyle === 'cyan') {
    collarColor = '#00f2fe';
    secondaryColor = '#00f2fe';
  } else if (customizerState.collarStyle === 'white') {
    collarColor = '#ffffff';
    secondaryColor = '#ffffff';
  } else if (customizerState.collarStyle === 'black') {
    collarColor = '#191f28';
    secondaryColor = '#191f28';
  }

  // Create a unique key for this configuration combination
  const configKey = `custom-${customizerState.baseColorKey}-${customizerState.collarStyle}-${customizerState.logoStyle}-${customizerState.logoColorKey}-${customizerState.logoPos}-${customizerState.size}`;
  const existing = cart.find(item => item.key === configKey);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      key: configKey,
      id: 0, // id 0 denotes customized item
      name: `Triton Custom: ${colorName}`,
      price: customizerState.price,
      qty: 1,
      isCustom: true,
      options: {
        primary: baseColor,
        secondary: secondaryColor,
        collar: collarColor,
        logoStyle: customizerState.logoStyle,
        logoColor: customizerState.logoColorKey,
        logoPos: customizerState.logoPos,
        size: customizerState.size
      }
    });
  }

  showToast(`¡Polo customizado añadido al carrito!`);
  saveCart();
  openCartSidebar();
}

function changeQty(itemKey, delta) {
  const item = cart.find(i => i.key === itemKey);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.key !== itemKey);
  }
  
  saveCart();
}

function removeItem(itemKey) {
  cart = cart.filter(i => i.key !== itemKey);
  saveCart();
}

function renderCartList() {
  const container = document.getElementById('cart-items-list');
  const emptyMsg = document.getElementById('cart-empty-message');
  const footer = document.getElementById('cart-footer');
  
  if (!container) return;

  // Clear current dynamic items
  const items = container.querySelectorAll('.cart-item');
  items.forEach(el => el.remove());

  if (cart.length === 0) {
    if (emptyMsg) emptyMsg.classList.remove('hidden');
    if (footer) footer.classList.add('hidden');
    
    // Set totals to 0
    document.getElementById('cart-subtotal').textContent = 'S/ 0.00';
    document.getElementById('cart-total').textContent = 'S/ 0.00';
    return;
  }

  if (emptyMsg) emptyMsg.classList.add('hidden');
  if (footer) footer.classList.remove('hidden');

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.qty;
    
    const card = document.createElement('div');
    card.className = 'cart-item';
    card.dataset.key = item.key;

    // Small SVG Preview for thumbnail
    const svgStr = generatePoloSvgString(
      item.options.primary,
      item.options.secondary,
      item.options.collar,
      item.options.logoStyle,
      item.options.logoColor,
      item.options.logoPos,
      `cart-${item.key}`
    );

    // Meta display
    const metaDetails = `${item.options.size} | ${item.isCustom ? 'Customizado' : 'Básico'}`;

    card.innerHTML = `
      <div class="cart-item-preview">
        ${svgStr}
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-title">${item.name}</h4>
        <span class="cart-item-meta">${metaDetails}</span>
        <div class="cart-item-qty-selector">
          <button class="qty-btn btn-qty-minus" data-key="${item.key}"><i class="ri-subtract-line"></i></button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn btn-qty-plus" data-key="${item.key}"><i class="ri-add-line"></i></button>
        </div>
      </div>
      <div class="cart-item-right">
        <button class="btn-remove-item" data-key="${item.key}" aria-label="Eliminar item">
          <i class="ri-delete-bin-line"></i>
        </button>
        <span class="cart-item-price">S/ ${(item.price * item.qty).toFixed(2)}</span>
      </div>
    `;

    // Append to list, inserted before the empty message placeholder
    container.appendChild(card);
  });

  // Calculate delivery and total
  const delivery = 0; // Free national delivery
  const total = subtotal + delivery;

  document.getElementById('cart-subtotal').textContent = `S/ ${subtotal.toFixed(2)}`;
  document.getElementById('cart-total').textContent = `S/ ${total.toFixed(2)}`;

  // Attach event handlers to quantities and deletes
  container.querySelectorAll('.btn-qty-plus').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.key, 1));
  });

  container.querySelectorAll('.btn-qty-minus').forEach(btn => {
    btn.addEventListener('click', () => changeQty(btn.dataset.key, -1));
  });

  container.querySelectorAll('.btn-remove-item').forEach(btn => {
    btn.addEventListener('click', () => removeItem(btn.dataset.key));
  });
}

// Sidebar open/close interactions
function openCartSidebar() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('cart-sidebar-overlay').classList.add('open');
  document.body.style.overflow = 'hidden'; // Lock main scroll
}

function closeCartSidebar() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-sidebar-overlay').classList.remove('open');
  document.body.style.overflow = ''; // Unlock main scroll
}

function initCartUI() {
  const toggleBtn = document.getElementById('cart-toggle-btn');
  const closeBtn = document.getElementById('close-cart-btn');
  const overlay = document.getElementById('cart-sidebar-overlay');
  const closeLink = document.querySelector('.close-cart-link');

  if (toggleBtn) toggleBtn.addEventListener('click', openCartSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeCartSidebar);
  if (overlay) overlay.addEventListener('click', closeCartSidebar);
  if (closeLink) closeLink.addEventListener('click', closeCartSidebar);

  // Quick Catalog Add buttons delegation
  document.addEventListener('click', (e) => {
    if (e.target && e.target.classList.contains('btn-add-cart') || e.target.closest('.btn-add-cart')) {
      const button = e.target.classList.contains('btn-add-cart') ? e.target : e.target.closest('.btn-add-cart');
      const productId = parseInt(button.dataset.id);
      if (productId) {
        addProductToCart(productId);
      }
    }
  });

  // Render initial cart
  saveCart();
}

// 7. Toast Alerts
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  if (!toast) return;

  toast.querySelector('.toast-message').textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// 8. Testimonials Slider Logic
function initTestimonialSlider() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('#slider-dots .dot');
  const btnPrev = document.getElementById('slider-prev');
  const btnNext = document.getElementById('slider-next');
  
  if (slides.length === 0) return;

  let currentIdx = 0;
  let intervalId = null;

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    currentIdx = (index + slides.length) % slides.length;
    slides[currentIdx].classList.add('active');
    dots[currentIdx].classList.add('active');
  }

  function startAutoPlay() {
    stopAutoPlay();
    intervalId = setInterval(() => {
      showSlide(currentIdx + 1);
    }, 6000);
  }

  function stopAutoPlay() {
    if (intervalId) clearInterval(intervalId);
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      showSlide(currentIdx - 1);
      startAutoPlay();
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      showSlide(currentIdx + 1);
      startAutoPlay();
    });
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      showSlide(idx);
      startAutoPlay();
    });
  });

  startAutoPlay();
}

// 9. Catalog Filters Interaction
function initCatalogFilters() {
  const buttons = document.querySelectorAll('#catalog-filters .filter-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.category;
      renderCatalog();
    });
  });
}

// 10. Checkout Modal Logic
function initCheckout() {
  const btnCheckout = document.getElementById('btn-checkout');
  const overlay = document.getElementById('checkout-modal-overlay');
  const closeBtn = document.getElementById('close-modal-btn');
  const chkForm = document.getElementById('checkout-form');
  const modalCheckout = document.getElementById('modal-step-checkout');
  const modalSuccess = document.getElementById('modal-step-success');
  const closeSuccessBtn = document.getElementById('btn-success-close');

  function openCheckout() {
    if (cart.length === 0) return;
    
    // Compute total
    let total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);
    document.getElementById('final-checkout-total').textContent = `S/ ${total.toFixed(2)}`;

    closeCartSidebar();
    overlay.classList.add('open');
    modalCheckout.classList.remove('hidden');
    modalSuccess.classList.add('hidden');
  }

  function closeCheckout() {
    overlay.classList.remove('open');
  }

  if (btnCheckout) btnCheckout.addEventListener('click', openCheckout);
  if (closeBtn) closeBtn.addEventListener('click', closeCheckout);
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeCheckout();
    });
  }

  if (chkForm) {
    chkForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const btnConfirm = document.getElementById('btn-confirm-payment');
      const originalText = btnConfirm.innerHTML;
      btnConfirm.disabled = true;
      btnConfirm.innerHTML = 'Procesando Pago <i class="ri-loader-4-line ri-spin"></i>';

      // Simulate payment network process (1.5 seconds)
      setTimeout(() => {
        btnConfirm.disabled = false;
        btnConfirm.innerHTML = originalText;
        
        // Show success step
        modalCheckout.classList.add('hidden');
        modalSuccess.classList.remove('hidden');
        
        // Generate a random order number
        const orderNumber = `TRT-${Math.floor(1000 + Math.random() * 9000)}-2026`;
        document.getElementById('success-order-id').textContent = orderNumber;

        // Clear cart
        cart = [];
        saveCart();
      }, 1500);
    });
  }

  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', closeCheckout);
  }
}

// 11. Header scroll listener
function initHeaderScroll() {
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// 12. Mobile navigation menu drawer
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  const menuIcon = document.getElementById('menu-icon');
  const links = document.querySelectorAll('.nav-link');

  if (!menuBtn || !navMenu) return;

  function toggleMenu() {
    const isOpen = navMenu.classList.toggle('open');
    if (isOpen) {
      menuIcon.className = 'ri-close-line';
      document.body.style.overflow = 'hidden';
    } else {
      menuIcon.className = 'ri-menu-4-line';
      document.body.style.overflow = '';
    }
  }

  menuBtn.addEventListener('click', toggleMenu);

  links.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      menuIcon.className = 'ri-menu-4-line';
      document.body.style.overflow = '';
      
      // Update active nav-link
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    });
  });
}

// 13. Form Submissions Mock
function initContactForms() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('¡Mensaje enviado con éxito! Nos contactaremos pronto.');
      contactForm.reset();
    });
  }

  const subscribeForm = document.getElementById('subscribe-form');
  if (subscribeForm) {
    subscribeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('¡Gracias por suscribirte al Club Triton!');
      subscribeForm.reset();
    });
  }
}

// 14. Scroll Reveal Animations (Intersection Observer)
function initRevealScroll() {
  const revealItems = document.querySelectorAll('.reveal-item');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target); // trigger once
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    });

    revealItems.forEach(item => observer.observe(item));
  } else {
    // Fallback: immediately show
    revealItems.forEach(item => item.classList.add('reveal-visible'));
  }
}

// 15. Setup Application
document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileMenu();
  renderCatalog();
  initCatalogFilters();
  initCustomizer();
  initCartUI();
  initCheckout();
  initTestimonialSlider();
  initContactForms();
  initRevealScroll();
});
