/* ============================================================
   SF JEWELLERY - Premium Portfolio JavaScript
   ============================================================ */

'use strict';

// ─── WhatsApp Number ─────────────────────────────────────────
const WA_NUMBER = '918793345678';
const WA_LINK = `https://wa.me/${WA_NUMBER}`;

// ─── Product Catalogue (with folder paths) ───────────────────
const CATEGORIES = [
  { id: 'rings',     name: 'Rings',           path: 'assets/rings/',     icon: 'ring' },
  { id: 'necklaces', name: 'Necklaces',        path: 'assets/necklaces/', icon: 'necklace' },
  { id: 'earrings',  name: 'Earrings',         path: 'assets/earrings/',  icon: 'earring' },
  { id: 'bangles',   name: 'Bangles',          path: 'assets/bangles/',   icon: 'bangle' },
  { id: 'bridal',    name: 'Bridal Jewellery', path: 'assets/bridal/',    icon: 'bridal' },
];

// Known image extensions to try loading
const IMG_EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

// ─── Sample reviews data ─────────────────────────────────────
const REVIEWS = [
  {
    text: "Bahut hi premium quality hai. Jo design mujhe chahiye tha woh exactly mila. SF Jewellery ka kaam bilkul lajawaab hai!",
    name: "Priya Mehta",
    location: "Kolhapur",
    initials: "PM",
    color: "#C9A14A"
  },
  {
    text: "I ordered a custom bridal set for my wedding and it was absolutely stunning. The craftsmanship is beyond expectations!",
    name: "Anita Sharma",
    location: "Pune",
    initials: "AS",
    color: "#9E7A2E"
  },
  {
    text: "Aabhushan ki quality aur design dono bahut achhe hain. Price bhi reasonable hai. Highly recommended!",
    name: "Sunita Patil",
    location: "Sangli",
    initials: "SP",
    color: "#C9A14A"
  },
  {
    text: "Excellent service and beautiful gold jewellery. WhatsApp support is very helpful for placing orders.",
    name: "Kavya Joshi",
    location: "Satara",
    initials: "KJ",
    color: "#B8943F"
  },
  {
    text: "Meri beti ki engagement ke liye ring yahan se li. Sabhi ne taarif ki. Bohot acha experience tha!",
    name: "Rekha Desai",
    location: "Kolhapur",
    initials: "RD",
    color: "#9E7A2E"
  },
  {
    text: "Amazing collection of earrings and bangles. Very professional team and superb quality of gold jewellery.",
    name: "Pooja Kulkarni",
    location: "Miraj",
    initials: "PK",
    color: "#C9A14A"
  },
  {
    text: "Custom design kiya tha diamond pendant. Exact design ke saath deliver kiya. Outstanding work!",
    name: "Meena Agarwal",
    location: "Kolhapur",
    initials: "MA",
    color: "#B8943F"
  },
  {
    text: "Best jewellery shop in Kolhapur! Genuine gold with certification. I trust SF Jewellery completely.",
    name: "Shobha Nair",
    location: "Ichalkaranji",
    initials: "SN",
    color: "#9E7A2E"
  },
];

// ─── DOM Ready ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initParticles();
  initMobileMenu();
  buildCategoryCards();
  buildProductTabs();
  buildReviews();
  initScrollReveal();
  initChatAnimation();
  initContactForm();
});

// ─── Navbar ───────────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a');

  const onScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlighting
    const sections = ['hero', 'categories', 'products', 'services', 'ai-assistant', 'reviews', 'contact'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 100) {
        current = id;
      }
    });
    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // close mobile menu if open
        closeMobileMenu();
      }
    });
  });
}

// ─── Mobile Menu ─────────────────────────────────────────────
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn = document.getElementById('mobile-close');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
    document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
  });

  closeBtn.addEventListener('click', closeMobileMenu);
}

function closeMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Hero Particles ───────────────────────────────────────────
function initParticles() {
  const container = document.querySelector('.hero-particles');
  if (!container) return;
  const COUNT = 20;
  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${6 + Math.random() * 8}s`;
    p.style.animationDelay = `${Math.random() * 8}s`;
    p.style.width = p.style.height = `${1 + Math.random() * 2}px`;
    container.appendChild(p);
  }
}

// ─── Category Cards ───────────────────────────────────────────
function buildCategoryCards() {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  grid.innerHTML = '';
  CATEGORIES.forEach((cat, index) => {
    const card = document.createElement('div');
    card.className = `category-card reveal reveal-delay-${(index % 4) + 1}`;
    card.innerHTML = `
      <div class="category-img-wrap">
        <div class="category-placeholder" id="cat-placeholder-${cat.id}">
          ${getCategoryIcon(cat.icon)}
          <span style="font-size:0.7rem;color:var(--gold);font-weight:600;letter-spacing:0.15em;text-transform:uppercase;">${cat.name}</span>
        </div>
      </div>
      <div class="category-overlay">
        <div class="category-name">${cat.name}</div>
        <div class="category-count">View Collection</div>
        <div class="category-arrow">→</div>
      </div>
    `;
    card.addEventListener('click', () => {
      const tabBtn = document.querySelector(`.tab-btn[data-cat="${cat.id}"]`);
      if (tabBtn) {
        tabBtn.click();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    grid.appendChild(card);

    // Try loading the first image from the category folder
    tryLoadCategoryImage(cat, card);
  });
}

function tryLoadCategoryImage(cat, card) {
  const placeholder = card.querySelector(`#cat-placeholder-${cat.id}`);
  const wrap = card.querySelector('.category-img-wrap');

  // Try loading images with different naming patterns and extensions
  const namesToTry = [
    '1', '01', 'main', 'cover', 'hero',
    cat.id, cat.name.toLowerCase().replace(/\s+/g, '-'),
    cat.name.toLowerCase().replace(/\s+/g, '_')
  ];

  let tried = 0;
  const combinations = [];
  namesToTry.forEach(name => {
    IMG_EXTENSIONS.forEach(ext => combinations.push(`${cat.path}${name}.${ext}`));
  });

  function tryNext() {
    if (tried >= combinations.length) return; // keep placeholder
    const src = combinations[tried++];
    const img = new Image();
    img.onload = () => {
      const imgEl = document.createElement('img');
      imgEl.className = 'category-img';
      imgEl.src = src;
      imgEl.alt = cat.name;
      imgEl.loading = 'lazy';
      if (placeholder) placeholder.remove();
      wrap.insertBefore(imgEl, wrap.firstChild);
    };
    img.onerror = tryNext;
    img.src = src;
  }
  tryNext();
}

// ─── Product Tabs & Grid ──────────────────────────────────────
let currentCategory = 'rings';
let loadedImages = {}; // cache

function buildProductTabs() {
  const tabsContainer = document.getElementById('products-tabs');
  if (!tabsContainer) return;

  // Build tabs
  tabsContainer.innerHTML = '';
  CATEGORIES.forEach((cat, i) => {
    const btn = document.createElement('button');
    btn.className = `tab-btn${i === 0 ? ' active' : ''}`;
    btn.dataset.cat = cat.id;
    btn.textContent = cat.name;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = cat.id;
      loadProductGrid(cat);
    });
    tabsContainer.appendChild(btn);
  });

  // Load default
  loadProductGrid(CATEGORIES[0]);
}

function loadProductGrid(cat) {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  // Fade out
  grid.style.opacity = '0';
  grid.style.transform = 'translateY(10px)';

  setTimeout(() => {
    if (loadedImages[cat.id]) {
      renderProductCards(grid, cat, loadedImages[cat.id]);
    } else {
      scanFolderImages(cat, (imgs) => {
        loadedImages[cat.id] = imgs;
        renderProductCards(grid, cat, imgs);
      });
    }

    grid.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    grid.style.opacity = '1';
    grid.style.transform = 'translateY(0)';
  }, 250);
}

function scanFolderImages(cat, callback) {
  const found = [];
  const namesToTry = [];

  // Generate a list of filenames to probe (1.jpg, 2.jpg, etc.)
  for (let i = 1; i <= 20; i++) {
    IMG_EXTENSIONS.forEach(ext => namesToTry.push({ name: `${i}`, ext }));
    IMG_EXTENSIONS.forEach(ext => namesToTry.push({ name: `0${i}`, ext }));
  }

  // Also try descriptive names
  const descriptive = ['ring', 'necklace', 'earring', 'bangle', 'bridal', 'gold', 'diamond',
    'pendant', 'chain', 'set', 'design', 'pattern', 'classic', 'modern', 'traditional',
    cat.id, cat.name.toLowerCase().replace(/\s+/g, '-')];
  descriptive.forEach(name => {
    IMG_EXTENSIONS.forEach(ext => namesToTry.push({ name, ext }));
  });

  let pending = namesToTry.length;
  let checked = 0;

  namesToTry.forEach(({ name, ext }) => {
    const src = `${cat.path}${name}.${ext}`;
    const img = new Image();
    img.onload = () => {
      if (!found.includes(src)) found.push(src);
      check();
    };
    img.onerror = check;
    img.src = src;

    function check() {
      checked++;
      if (checked >= pending) callback(found);
    }
  });
}

function renderProductCards(grid, cat, images) {
  grid.innerHTML = '';

  if (images.length === 0) {
    // Show empty state with instruction
    grid.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" stroke-width="1.2">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
        </svg>
        <h3>Add Your ${cat.name}</h3>
        <p>Place your jewellery photos inside <strong>${cat.path}</strong> folder.<br>Supported formats: JPG, PNG, WEBP</p>
        <a href="${WA_LINK}" target="_blank" class="btn btn-gold-outline" style="margin-top:8px;">
          Chat to Enquire
        </a>
      </div>
    `;
    return;
  }

  images.forEach((src, idx) => {
    const productNames = getProductNames(cat.id);
    const name = productNames[idx % productNames.length];
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${idx * 0.05}s`;
    card.innerHTML = `
      <div class="product-img-wrap">
        ${idx < 3 ? `<div class="product-badge">${idx === 0 ? 'Featured' : idx === 1 ? 'New' : 'Popular'}</div>` : ''}
        <img class="product-img" src="${src}" alt="${name}" loading="lazy" />
      </div>
      <div class="product-info">
        <div class="product-category">${cat.name}</div>
        <div class="product-name">${name}</div>
        <button class="enquire-btn" onclick="enquireProduct('${name}', '${cat.name}')">Enquire Now</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function enquireProduct(name, category) {
  const msg = encodeURIComponent(`Hello SF Jewellery! 🙏\n\nI'm interested in: *${name}* (${category})\n\nCould you please share more details, pricing, and availability?`);
  window.open(`${WA_LINK}?text=${msg}`, '_blank');
}

function getProductNames(catId) {
  const names = {
    rings: ['Solitaire Diamond Ring', 'Gold Band Ring', 'Floral Design Ring', 'Engagement Ring', 'Stackable Ring Set', 'Twisted Gold Ring', 'Pearl Accent Ring', 'Eternity Band', 'Vintage Style Ring', 'Bridal Ring'],
    necklaces: ['Diamond Pendant Necklace', 'Gold Chain Necklace', 'Layered Gold Set', 'Temple Necklace', 'Choker Necklace', 'Long Chain Pendant', 'Pearl Necklace', 'Rani Haar Set', 'Floral Gold Necklace', 'Mangalsutra'],
    earrings: ['Diamond Stud Earrings', 'Gold Jhumka', 'Drop Earrings', 'Chandbali Earrings', 'Pearl Drop Earrings', 'Hoop Earrings', 'Tassel Earrings', 'Studs Set', 'Floral Earrings', 'Bridal Earrings'],
    bangles: ['Gold Kadas Set', 'Diamond Bangles', 'Plain Gold Bangles', 'Antique Bangles', 'Filigree Bangles', 'Stone-set Bangles', 'Twisted Bangles', 'Bridal Bangle Set', 'Temple Bangles', 'Sleek Bangles'],
    bridal: ['Complete Bridal Set', 'Bridal Necklace Set', 'Bridal Bangles Set', 'Bridal Ring Set', 'Haath Phool Set', 'Maang Tikka', 'Nose Ring (Nath)', 'Bridal Matha Patti', 'Anklets Set', 'Bridal Earrings Set'],
  };
  return names[catId] || ['Gold Jewellery'];
}

// ─── Category SVG Icons ───────────────────────────────────────
function getCategoryIcon(type) {
  const icons = {
    ring: `<svg viewBox="0 0 24 24" stroke-width="1.2"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/></svg>`,
    necklace: `<svg viewBox="0 0 24 24" stroke-width="1.2"><path d="M12 2C8 2 4 5 4 9C4 13 7 16 12 16C17 16 20 13 20 9C20 5 16 2 12 2Z"/><path d="M12 16V22"/><circle cx="12" cy="22" r="2"/></svg>`,
    earring: `<svg viewBox="0 0 24 24" stroke-width="1.2"><path d="M8 3C8 3 8 8 12 10C16 8 16 3 16 3"/><circle cx="12" cy="14" r="4"/><path d="M12 18V22"/><circle cx="12" cy="22" r="1.5"/></svg>`,
    bangle: `<svg viewBox="0 0 24 24" stroke-width="1.2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/></svg>`,
    bridal: `<svg viewBox="0 0 24 24" stroke-width="1.2"><path d="M12 2L13.5 8H20L14.5 11.5L16.5 18L12 14L7.5 18L9.5 11.5L4 8H10.5L12 2Z"/></svg>`,
  };
  return icons[type] || icons['ring'];
}

// ─── Reviews ──────────────────────────────────────────────────
function buildReviews() {
  const track = document.getElementById('reviews-track');
  if (!track) return;

  // Double the reviews for seamless infinite scroll
  const allReviews = [...REVIEWS, ...REVIEWS];
  track.innerHTML = allReviews.map(r => `
    <div class="review-card">
      <div class="review-quote-mark">"</div>
      <div class="review-stars">
        <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
      </div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-divider"></div>
      <div class="review-author">
        <div class="review-avatar" style="background:${r.color};">${r.initials}</div>
        <div class="review-info">
          <h4>${r.name}</h4>
          <p>${r.location}</p>
        </div>
      </div>
    </div>
  `).join('');
}

// ─── Scroll Reveal ────────────────────────────────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── Chat Animation ───────────────────────────────────────────
function initChatAnimation() {
  const messages = [
    { type: 'received', text: 'Hello! 👋 Welcome to SF Jewellery. How can I help you today?', delay: 500 },
    { type: 'sent', text: 'Hi! I\'m looking for a bridal necklace set for my wedding.', delay: 1800 },
    { type: 'received', text: '✨ Beautiful choice! We have stunning bridal sets in gold and diamond. Would you like to see our collection?', delay: 3200 },
    { type: 'sent', text: 'Yes please! What are the price ranges?', delay: 5000 },
    { type: 'received', text: '💍 Our bridal sets range from ₹50,000 to ₹5,00,000+. We also do custom designs! Shall I share some photos?', delay: 6500 },
  ];

  const chatBody = document.querySelector('.chat-body');
  if (!chatBody) return;

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      observer.disconnect();
      animateChatMessages(chatBody, messages);
    }
  }, { threshold: 0.4 });

  const aiSection = document.getElementById('ai-assistant');
  if (aiSection) observer.observe(aiSection);
}

function animateChatMessages(chatBody, messages) {
  chatBody.innerHTML = '';
  const now = new Date();

  messages.forEach(({ type, text, delay }) => {
    setTimeout(() => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${type}`;
      bubble.innerHTML = `${text}<span class="bubble-time">${formatTime(new Date(now.getTime() + delay))}</span>`;
      chatBody.appendChild(bubble);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, delay);
  });
}

function formatTime(date) {
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
}

// ─── Contact Form ─────────────────────────────────────────────
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const phone = document.getElementById('form-phone').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !phone || !message) {
      showToast('Please fill in all fields.');
      return;
    }

    // Send via WhatsApp
    const waText = encodeURIComponent(`*New Enquiry from Website* 🌟\n\n*Name:* ${name}\n*Phone:* ${phone}\n\n*Message:*\n${message}`);
    window.open(`${WA_LINK}?text=${waText}`, '_blank');

    form.reset();
    showToast('Message sent via WhatsApp! ✓');
  });
}

// ─── Toast Notification ───────────────────────────────────────
function showToast(msg) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ─── Expose globals ───────────────────────────────────────────
window.enquireProduct = enquireProduct;
