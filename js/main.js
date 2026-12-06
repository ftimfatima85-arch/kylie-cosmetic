/* ==========================================================================
   FATIMA COSMETICS — Homepage Motion, Catalog Grid & Persistent Bag
   ========================================================================== */

(() => {
  const body = document.body;
  const preloader = document.getElementById('preloader');
  const preloaderProgress = document.getElementById('preloaderProgress');
  const CATALOG = window.FATIMA_CATALOG || [];
  const BAG_STORE = window.FATIMA_BAG;

  // 1. Winter Ice Small Falling Crystals Canvas
  const iceCanvas = document.getElementById('winterIceCanvas');
  if (iceCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = iceCanvas.getContext('2d');
    let width = (iceCanvas.width = window.innerWidth);
    let height = (iceCanvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = iceCanvas.width = window.innerWidth;
      height = iceCanvas.height = window.innerHeight;
    });

    const crystalCount = Math.min(82, Math.max(38, Math.floor(width / 18)));
    const crystals = Array.from({ length: crystalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.5 + 1.1,
      vy: Math.random() * 0.72 + 0.34,
      vx: Math.random() * 0.35 - 0.175,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.018 + 0.008,
      alpha: Math.random() * 0.55 + 0.4,
      isPinkTint: Math.random() > 0.65,
      isDiamond: Math.random() > 0.5,
    }));

    const renderWinterIce = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (const c of crystals) {
        c.swayPhase += c.swaySpeed;
        c.y += c.vy;
        c.x += c.vx + Math.sin(c.swayPhase) * 0.3;

        if (c.y > height + 10) {
          c.y = -10;
          c.x = Math.random() * width;
        }
        if (c.x > width + 10) c.x = -10;
        if (c.x < -10) c.x = width + 10;

        ctx.save();
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = c.isPinkTint ? '#f8bfd2' : '#ffffff';
        ctx.shadowColor = c.isPinkTint ? 'rgba(224, 124, 151, 0.45)' : 'rgba(205, 226, 255, 0.8)';
        ctx.shadowBlur = 7;

        if (c.isDiamond) {
          ctx.translate(c.x, c.y);
          ctx.beginPath();
          const s = c.r * 1.45;
          ctx.moveTo(0, -s);
          ctx.lineTo(s * 0.48, 0);
          ctx.lineTo(0, s);
          ctx.lineTo(-s * 0.48, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      requestAnimationFrame(renderWinterIce);
    };
    requestAnimationFrame(renderWinterIce);
  }

  // 2. Soft Pink Silk Preloader
  let loadPct = 0;
  const loadTimer = setInterval(() => {
    loadPct = Math.min(100, loadPct + Math.floor(Math.random() * 28) + 20);
    if (preloaderProgress) preloaderProgress.style.width = `${loadPct}%`;
    if (loadPct >= 100) {
      clearInterval(loadTimer);
      setTimeout(() => {
        preloader?.classList.add('is-done');
        body.classList.remove('is-loading');
        body.classList.add('is-ready');
      }, 200);
    }
  }, 75);

  // 3. Custom Pointer Cursor (Desktop)
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  if (window.matchMedia('(pointer: fine)').matches && cursorDot && cursorRing) {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    });

    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    document.querySelectorAll('[data-cursor]').forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (cursorLabel) cursorLabel.textContent = el.dataset.cursor || '';
        cursorRing.classList.add('is-labeled');
      });
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('is-labeled'));
    });
  }

  // 4. Sticky Header, Hamburger Menu & Scroll Ring
  const siteHeader = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const scrollRing = document.getElementById('scrollProgressRing');
  const circumference = 126;

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    siteHeader?.classList.toggle('is-scrolled', scrollY > 36);
    scrollTopBtn?.classList.toggle('is-visible', scrollY > 380);
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, scrollY / maxScroll) : 0;
    if (scrollRing) scrollRing.style.strokeDashoffset = `${circumference - progress * circumference}`;
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
  scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeMenu = () => {
    mobileDrawer?.classList.remove('is-open');
    mobileMenuBtn?.classList.remove('is-active');
    mobileMenuBtn?.setAttribute('aria-expanded', 'false');
  };

  mobileMenuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = mobileDrawer?.classList.toggle('is-open');
    mobileMenuBtn.classList.toggle('is-active', Boolean(open));
    mobileMenuBtn.setAttribute('aria-expanded', String(Boolean(open)));
  });

  document.querySelectorAll('.mobile-drawer__link, .mobile-drawer__email').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (e) => {
    if (
      mobileDrawer?.classList.contains('is-open') &&
      !mobileDrawer.contains(e.target) &&
      !mobileMenuBtn?.contains(e.target)
    ) {
      closeMenu();
    }
  });

  // 5. Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  // 6. Gift Guide Product Grid — Clicking Picture Navigates Directly Inside product.html
  const productGrid = document.getElementById('productGrid');
  const giftCount = document.getElementById('giftCount');
  const sortSelect = document.getElementById('sortSelect');
  const filterPillsBar = document.getElementById('filterPillsBar');
  const filterToggleBtn = document.getElementById('filterToggleBtn');

  let activeFilter = 'all';
  let activeSort = 'featured';

  function renderCatalog() {
    if (!productGrid) return;

    let items = CATALOG.filter(
      (p) => activeFilter === 'all' || p.categories.includes(activeFilter)
    );

    if (activeSort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
    if (activeSort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);

    if (giftCount) {
      giftCount.textContent = `${items.length} cosmetic${items.length === 1 ? '' : 's'}`;
    }

    productGrid.innerHTML = items
      .map((p) => {
        const detailHref = `product.html?id=${encodeURIComponent(p.id)}`;
        return `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-card__media-wrap">
          <button type="button" class="flip-chip-btn" data-flip="${p.id}" aria-label="Flip ${p.name} to view Fatima Cosmetics back label">back &#8635;</button>
          <span class="product-badge">${p.badge}</span>

          <div class="product-card__flip">
            <!-- Front Picture Navigates Directly Inside Dedicated Product Page -->
            <a href="${detailHref}" class="product-card__face product-card__face--front" aria-label="Open ${p.name} details and price">
              <img src="${p.image}" alt="${p.name}" class="product-card__img" />
            </a>

            <!-- Back Packaging Face Stamped FATIMA COSMETICS -->
            <a href="${detailHref}" class="product-card__face product-card__face--back" aria-label="Open ${p.name} details">
              <div>
                <div class="card-back-brand">FATIMA COSMETICS</div>
                <h4 class="card-back-title">${p.name}</h4>
                <p class="card-back-desc">${p.fullDesc}</p>
              </div>
              <div class="card-back-meta">
                <span>VEGAN &bull; CLEAN</span>
                <span>$${p.price}</span>
              </div>
            </a>
          </div>
        </div>

        <div class="product-stars" aria-label="${p.rating} out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733; <span>(${p.reviews})</span></div>
        <a href="${detailHref}" class="product-title-btn">${p.name}</a>
        <p class="product-sub">${p.shortDesc}</p>

        <div class="product-bottom-row">
          <span class="product-price">$${p.price}</span>
          <div class="swatch-row">
            ${p.shades
              .map(
                (s, i) => `
              <button type="button" class="swatch ${i === 0 ? 'is-active' : ''}"
                style="--c:${s.hex}" data-shade="${s.name}" aria-label="${s.name}"></button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="card-btn-row">
          <button type="button" class="card-add-btn" data-quick-add="${p.id}">+ add &mdash; $${p.price}</button>
          <a href="${detailHref}" class="card-info-btn">view inside</a>
        </div>
      </article>
    `;
      })
      .join('');

    productGrid.querySelectorAll('.product-card').forEach((card) => {
      card.querySelectorAll('.swatch').forEach((sw) => {
        sw.addEventListener('click', (e) => {
          e.stopPropagation();
          card.querySelectorAll('.swatch').forEach((x) => x.classList.remove('is-active'));
          sw.classList.add('is-active');
        });
      });
    });

    productGrid.querySelectorAll('[data-flip]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const card = btn.closest('.product-card');
        const flipped = card?.classList.toggle('is-flipped');
        btn.innerHTML = flipped ? 'front &#8634;' : 'back &#8635;';
      });
    });

    productGrid.querySelectorAll('[data-quick-add]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const product = CATALOG.find((item) => item.id === btn.dataset.quickAdd);
        if (!product) return;
        const card = btn.closest('.product-card');
        const shade = card?.querySelector('.swatch.is-active')?.dataset.shade || product.shades[0].name;
        addToBag({
          id: `${product.id}-${shade}`,
          name: `${product.name} (${shade})`,
          price: product.price,
          image: product.image,
        });
      });
    });
  }

  function applyFilter(filterName) {
    activeFilter = filterName;
    document.querySelectorAll('.filter-pill, .cat-thumb').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.filter === filterName);
    });
    renderCatalog();
  }

  document.querySelectorAll('.filter-pill, .cat-thumb').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'all');
      if (btn.classList.contains('cat-thumb')) {
        document.getElementById('gift-guide')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  document.querySelectorAll('[data-jump-filter]').forEach((link) => {
    link.addEventListener('click', () => applyFilter(link.dataset.jumpFilter || 'all'));
  });

  sortSelect?.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderCatalog();
  });

  filterToggleBtn?.addEventListener('click', () => {
    filterPillsBar?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  renderCatalog();

  // 7. Interactive Shade Studio
  const studioStage = document.getElementById('studioStage');
  const studioFinishPill = document.getElementById('studioFinishPill');
  const studioDesc = document.getElementById('studioDesc');
  const studioSelectedName = document.getElementById('studioSelectedName');
  const studioPrice = document.getElementById('studioPrice');
  const lipstickBullet = document.getElementById('lipstickBullet');
  const intensityRange = document.getElementById('intensityRange');
  const intensityValue = document.getElementById('intensityValue');
  const studioAddBtn = document.getElementById('studioAddBtn');

  let activeStudioShade = {
    id: 'studio-fatima-pink-rose',
    name: 'Studio Shade — Fatima Pink Rose',
    price: 35,
    image: 'images/real-rosegold-lipstick.jpg',
  };

  document.querySelectorAll('.studio-shade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.studio-shade-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const { name, color, soft, finish, desc, price } = btn.dataset;
      if (studioStage) {
        studioStage.style.setProperty('--active-shade', color || '#D96E88');
        studioStage.style.setProperty('--active-shade-soft', soft || '#FCE2EA');
      }
      if (studioFinishPill) studioFinishPill.textContent = finish || '';
      if (studioDesc) studioDesc.textContent = desc || '';
      if (studioSelectedName) studioSelectedName.textContent = name || '';
      if (studioPrice) studioPrice.textContent = price || '35';

      activeStudioShade = {
        id: `studio-${(name || 'shade').toLowerCase().replace(/\s+/g, '-')}`,
        name: `Studio Shade — ${name}`,
        price: Number(price || 35),
        image: 'images/real-rosegold-lipstick.jpg',
      };
    });
  });

  intensityRange?.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    if (intensityValue) intensityValue.textContent = `${val}%`;
    if (lipstickBullet) {
      lipstickBullet.style.filter = `saturate(${val / 100}) brightness(${1.12 - (val - 45) * 0.0022})`;
    }
  });

  studioAddBtn?.addEventListener('click', () => addToBag(activeStudioShade));

  document.querySelectorAll('.quick-add-muse').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToBag({
        id: btn.dataset.id,
        name: btn.dataset.name,
        price: Number(btn.dataset.price),
        image: btn.dataset.image,
      });
    });
  });

  // 8. Persistent Shopping Bag Drawer State
  let bag = BAG_STORE ? BAG_STORE.load() : [];
  const bagTrigger = document.getElementById('bagTrigger');
  const bagDrawer = document.getElementById('bagDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const bagClose = document.getElementById('bagClose');
  const bagItemsEl = document.getElementById('bagItems');
  const bagCountEl = document.getElementById('bagCount');
  const bagSubtotalEl = document.getElementById('bagSubtotal');
  const shippingBar = document.getElementById('shippingBar');
  const shippingMessage = document.getElementById('shippingMessage');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const toggleBag = (open) => {
    bagDrawer?.classList.toggle('is-open', open);
    drawerBackdrop?.classList.toggle('is-open', open);
  };

  bagTrigger?.addEventListener('click', () => {
    closeMenu();
    toggleBag(true);
  });
  bagClose?.addEventListener('click', () => toggleBag(false));
  drawerBackdrop?.addEventListener('click', () => toggleBag(false));
  document.getElementById('bagExploreBtn')?.addEventListener('click', () => toggleBag(false));

  function addToBag(product, qty = 1) {
    const existing = bag.find((item) => item.id === product.id);
    if (existing) existing.qty += qty;
    else bag.push({ ...product, qty });
    BAG_STORE?.save(bag);
    renderBag();
    bagCountEl?.classList.remove('is-bumped');
    void bagCountEl?.offsetWidth;
    bagCountEl?.classList.add('is-bumped');
    showToast(`Added ${product.name} to your bag`);
  }

  function renderBag() {
    if (!bagItemsEl || !bagCountEl || !bagSubtotalEl) return;

    const totalQty = bag.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

    bagCountEl.textContent = String(totalQty);
    bagSubtotalEl.textContent = `$${subtotal}`;

    const freeThreshold = 40;
    const pct = Math.min(100, (subtotal / freeThreshold) * 100);
    if (shippingBar) shippingBar.style.width = `${pct}%`;
    if (shippingMessage) {
      shippingMessage.textContent =
        subtotal >= freeThreshold
          ? 'Unlocked! Free shipping included on your order'
          : `Add $${freeThreshold - subtotal} for free shipping`;
    }

    if (bag.length === 0) {
      bagItemsEl.innerHTML = `
        <div class="bag-empty">
          <p>Your pink silk bag is currently empty.</p>
          <a href="#gift-guide" class="btn btn--ghost" id="bagExploreBtnDynamic">shop gift guide</a>
        </div>
      `;
      document.getElementById('bagExploreBtnDynamic')?.addEventListener('click', () => toggleBag(false));
      return;
    }

    bagItemsEl.innerHTML = bag
      .map(
        (item, index) => `
      <div class="bag-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <h4>${item.name}</h4>
          <small>$${item.price} each</small>
          <div class="bag-item__qty">
            <button type="button" data-action="dec" data-index="${index}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" data-action="inc" data-index="${index}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="bag-item__right">
          <strong>$${item.price * item.qty}</strong>
          <button type="button" class="bag-item__remove" data-action="remove" data-index="${index}">Remove</button>
        </div>
      </div>
    `
      )
      .join('');

    bagItemsEl.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.index);
        const action = btn.dataset.action;
        if (action === 'inc') bag[idx].qty += 1;
        if (action === 'dec') {
          bag[idx].qty -= 1;
          if (bag[idx].qty <= 0) bag.splice(idx, 1);
        }
        if (action === 'remove') bag.splice(idx, 1);
        BAG_STORE?.save(bag);
        renderBag();
      });
    });
  }

  checkoutBtn?.addEventListener('click', () => {
    if (bag.length === 0) {
      showToast('Add a cosmetic item to your bag first');
      return;
    }
    showToast('Fatima Cosmetics Order Confirmed — Thank you!');
    bag = [];
    BAG_STORE?.save(bag);
    renderBag();
    toggleBag(false);
  });

  renderBag();

  // 9. Copy Gmail Contact & Rewards Form
  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    const email = 'ftimfatima85@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard fallback ignored
    }
    showToast(`Copied ${email}`);
  });

  const vipForm = document.getElementById('vipForm');
  const vipEmail = document.getElementById('vipEmail');
  const vipFeedback = document.getElementById('vipFeedback');
  vipForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = vipEmail?.value.trim();
    if (!email) return;
    if (vipFeedback) {
      vipFeedback.textContent = `Welcome to Fatima Cosmetics, ${email}. Your 15% code is FATIMAVELVET15.`;
    }
    vipForm.reset();
    showToast('Unlocked 15% VIP Access!');
  });

  // 10. Toast Helper
  let toastTimeout;
  const toastEl = document.getElementById('toast');
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }
})();
