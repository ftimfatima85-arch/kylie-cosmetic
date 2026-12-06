/* ==========================================================================
   KYLIE COSMETIC — Interactive Motion & Storefront Engine
   ========================================================================== */

(() => {
  const body = document.body;
  const preloader = document.getElementById('preloader');
  const preloaderProgress = document.getElementById('preloaderProgress');

  // 1. Luxury Silk Curtain Preloader
  let loadPct = 0;
  const loadTimer = setInterval(() => {
    loadPct = Math.min(100, loadPct + Math.floor(Math.random() * 24) + 14);
    if (preloaderProgress) preloaderProgress.style.width = `${loadPct}%`;
    if (loadPct >= 100) {
      clearInterval(loadTimer);
      setTimeout(() => {
        preloader?.classList.add('is-done');
        body.classList.remove('is-loading');
        body.classList.add('is-ready');
        animateCounters();
      }, 240);
    }
  }, 90);

  // 2. Magnetic Custom Cursor (Desktop Pointer Only)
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
      el.addEventListener('mouseleave', () => {
        cursorRing.classList.remove('is-labeled');
      });
    });

    document.querySelectorAll('.quick-add-btn, .wishlist-btn').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        cursorRing.classList.remove('is-labeled');
      });
      btn.addEventListener('mouseleave', () => {
        const media = btn.closest('[data-cursor]');
        if (media && cursorLabel) {
          cursorLabel.textContent = media.dataset.cursor || '';
          cursorRing.classList.add('is-labeled');
        }
      });
    });
  }

  // 3. Magnetic Button Micro-Pull
  document.querySelectorAll('.magnetic-btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // 4. Hero 3D Perspective Tilt
  const heroCard = document.getElementById('heroTiltCard');
  if (heroCard && window.matchMedia('(pointer: fine)').matches) {
    heroCard.addEventListener('mousemove', (e) => {
      const rect = heroCard.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      heroCard.style.transform = `rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`;
    });
    heroCard.addEventListener('mouseleave', () => {
      heroCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }

  // 5. Sticky Header & Circular Scroll Progress Ring
  const siteHeader = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const scrollRing = document.getElementById('scrollProgressRing');
  const circumference = 126;

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    siteHeader?.classList.toggle('is-scrolled', scrollY > 36);
    scrollTopBtn?.classList.toggle('is-visible', scrollY > 420);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, scrollY / maxScroll) : 0;
    if (scrollRing) {
      scrollRing.style.strokeDashoffset = `${circumference - progress * circumference}`;
    }
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 6. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileMenuBtn?.addEventListener('click', () => {
    const open = mobileDrawer?.classList.toggle('is-open');
    mobileMenuBtn.setAttribute('aria-expanded', String(Boolean(open)));
  });
  document.querySelectorAll('.mobile-drawer__link').forEach((link) => {
    link.addEventListener('click', () => mobileDrawer?.classList.remove('is-open'));
  });

  // 7. Scroll-Triggered Intersection Reveals
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = Number(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('is-revealed');
        }, delay);
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  // 8. Animated Hero Metric Counters
  function animateCounters() {
    document.querySelectorAll('.counter').forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      const duration = 1200;
      const start = performance.now();
      const tick = (now) => {
        const ratio = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - ratio, 3);
        counter.textContent = String(Math.round(target * eased));
        if (ratio < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // 9. Product Category Filter & Shade Swatch Morphing
  const filterPills = document.querySelectorAll('.filter-pill');
  const productCards = document.querySelectorAll('.product-card');

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      const filter = pill.dataset.filter;

      productCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  document.querySelectorAll('.product-card').forEach((card) => {
    const shadeText = card.querySelector('.product-shade-name strong');
    const glow = card.querySelector('.product-card__glow');
    card.querySelectorAll('.swatch').forEach((swatch) => {
      swatch.addEventListener('click', () => {
        card.querySelectorAll('.swatch').forEach((s) => s.classList.remove('is-active'));
        swatch.classList.add('is-active');
        if (shadeText) shadeText.textContent = swatch.dataset.shade || '';
        const color = getComputedStyle(swatch).getPropertyValue('--c').trim();
        if (glow && color) glow.style.setProperty('--card-glow', color);
      });
    });

    const wishlistBtn = card.querySelector('.wishlist-btn');
    wishlistBtn?.addEventListener('click', () => {
      const liked = wishlistBtn.classList.toggle('is-liked');
      wishlistBtn.innerHTML = liked ? '&#9829;' : '&#9825;';
      showToast(liked ? 'Saved to your Velvet Wishlist' : 'Removed from Wishlist');
    });
  });

  // 10. Interactive Shade Studio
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
    id: 'studio-velvet-rose-808',
    name: 'Velvet Rose 808',
    price: 32,
    image: 'images/product-lipbutter.jpg',
  };

  document.querySelectorAll('.studio-shade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.studio-shade-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const { name, color, soft, finish, desc, price } = btn.dataset;
      if (studioStage) {
        studioStage.style.setProperty('--active-shade', color || '#C86D7B');
        studioStage.style.setProperty('--active-shade-soft', soft || '#F6D5DC');
      }
      if (studioFinishPill) studioFinishPill.textContent = finish || '';
      if (studioDesc) studioDesc.textContent = desc || '';
      if (studioSelectedName) studioSelectedName.textContent = name || '';
      if (studioPrice) studioPrice.textContent = price || '32';

      activeStudioShade = {
        id: `studio-${(name || 'shade').toLowerCase().replace(/\s+/g, '-')}`,
        name: `Studio Shade — ${name}`,
        price: Number(price || 32),
        image: 'images/product-lipbutter.jpg',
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

  studioAddBtn?.addEventListener('click', () => {
    addToBag(activeStudioShade);
  });

  // 11. Glow Ritual Accordion
  document.querySelectorAll('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const wasOpen = item?.classList.contains('is-open');
      document.querySelectorAll('.accordion-item').forEach((el) => {
        el.classList.remove('is-open');
        el.querySelector('.accordion-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen && item) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 12. Velvet Shopping Bag Drawer State
  const bag = [];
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

  bagTrigger?.addEventListener('click', () => toggleBag(true));
  bagClose?.addEventListener('click', () => toggleBag(false));
  drawerBackdrop?.addEventListener('click', () => toggleBag(false));

  document.getElementById('bagExploreBtn')?.addEventListener('click', () => toggleBag(false));

  document.querySelectorAll('.quick-add-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const activeShade = card?.querySelector('.swatch.is-active')?.dataset.shade || 'Signature';
      addToBag({
        id: `${btn.dataset.id}-${activeShade}`,
        name: `${btn.dataset.name} (${activeShade})`,
        price: Number(btn.dataset.price),
        image: btn.dataset.image,
      });
    });
  });

  function addToBag(product) {
    const existing = bag.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      bag.push({ ...product, qty: 1 });
    }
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

    const freeThreshold = 75;
    const pct = Math.min(100, (subtotal / freeThreshold) * 100);
    if (shippingBar) shippingBar.style.width = `${pct}%`;
    if (shippingMessage) {
      shippingMessage.textContent =
        subtotal >= freeThreshold
          ? 'Unlocked! Complimentary luxury shipping & gift included'
          : `Add $${freeThreshold - subtotal} for complimentary luxury shipping`;
    }

    if (bag.length === 0) {
      bagItemsEl.innerHTML = `
        <div class="bag-empty">
          <p>Your velvet bag is currently empty.</p>
          <a href="#bestsellers" class="btn btn--ghost" id="bagExploreBtnDynamic">Explore Icons</a>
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
        renderBag();
      });
    });
  }

  checkoutBtn?.addEventListener('click', () => {
    if (bag.length === 0) {
      showToast('Add a shade to your bag first');
      return;
    }
    showToast('Velvet Order Confirmed — Thank you for glowing with us!');
    bag.length = 0;
    renderBag();
    toggleBag(false);
  });

  // 13. VIP Newsletter Drop Club
  const vipForm = document.getElementById('vipForm');
  const vipEmail = document.getElementById('vipEmail');
  const vipFeedback = document.getElementById('vipFeedback');

  vipForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = vipEmail?.value.trim();
    if (!email) return;
    if (vipFeedback) {
      vipFeedback.textContent = `Welcome to the Atelier, ${email}. Your 15% code is KYLIEVELVET15.`;
    }
    vipForm.reset();
    showToast('Unlocked 15% VIP Drop Access!');
  });

  // 14. Toast Helper
  let toastTimeout;
  const toastEl = document.getElementById('toast');
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }
})();
