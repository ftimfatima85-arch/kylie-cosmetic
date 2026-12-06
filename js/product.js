/* ==========================================================================
   FATIMA COSMETICS — Dedicated Product Detail Page Controller
   ========================================================================== */

(() => {
  const CATALOG = window.FATIMA_CATALOG || [];
  const BAG_STORE = window.FATIMA_BAG;

  // Winter Ice Snowfall
  const iceCanvas = document.getElementById('winterIceCanvas');
  if (iceCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = iceCanvas.getContext('2d');
    let w = (iceCanvas.width = window.innerWidth);
    let h = (iceCanvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = iceCanvas.width = window.innerWidth;
      h = iceCanvas.height = window.innerHeight;
    });
    const flakes = Array.from({ length: 54 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.2 + 1,
      vy: Math.random() * 0.65 + 0.3,
      phase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.5 + 0.38,
      pink: Math.random() > 0.65,
    }));
    const tick = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += 0.015;
        f.y += f.vy;
        f.x += Math.sin(f.phase) * 0.25;
        if (f.y > h + 8) {
          f.y = -8;
          f.x = Math.random() * w;
        }
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.pink ? '#f8bfd2' : '#ffffff';
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // Hamburger Drawer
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
  document.addEventListener('click', (e) => {
    if (mobileDrawer?.classList.contains('is-open') && !mobileDrawer.contains(e.target) && !mobileMenuBtn?.contains(e.target)) {
      closeMenu();
    }
  });

  // Resolve Product by ?id=
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = CATALOG.find((item) => item.id === id) || CATALOG[0];

  if (product) {
    document.title = `${product.name.toUpperCase()} ($${product.price}) — FATIMA COSMETICS`;
    const setText = (elId, text) => {
      const el = document.getElementById(elId);
      if (el) el.textContent = text;
    };

    setText('pdpBreadcrumb', product.name);
    setText('pdpBadge', product.badge);
    setText('pdpTitle', product.name);
    setText('pdpPrice', `$${product.price}`);
    setText('pdpDesc', product.fullDesc);
    setText('pdpBackTitle', product.name);
    setText('pdpBackHowTo', product.howTo);
    setText('pdpBackIngredients', product.ingredients);
    setText('pdpHowToText', product.howTo);
    setText('pdpIngredientsText', product.ingredients);
    setText('pdpAddPrice', `$${product.price}`);

    const pdpRating = document.getElementById('pdpRating');
    if (pdpRating) pdpRating.innerHTML = `&#9733;&#9733;&#9733;&#9733;&#9733; <span>(${product.reviews} reviews)</span>`;

    const pdpImage = document.getElementById('pdpImage');
    if (pdpImage) {
      pdpImage.src = product.image;
      pdpImage.alt = product.name;
    }

    const pdpHighlights = document.getElementById('pdpHighlights');
    if (pdpHighlights) {
      pdpHighlights.innerHTML = product.highlights.map((h) => `<span>${h}</span>`).join('');
    }

    let selectedShade = product.shades[0].name;
    setText('pdpShadeName', selectedShade);
    const pdpSwatches = document.getElementById('pdpSwatches');
    if (pdpSwatches) {
      pdpSwatches.innerHTML = product.shades
        .map(
          (s, i) => `
        <button type="button" class="swatch ${i === 0 ? 'is-active' : ''}"
          style="--c:${s.hex}" data-shade="${s.name}" aria-label="${s.name}"></button>
      `
        )
        .join('');
      pdpSwatches.querySelectorAll('.swatch').forEach((sw) => {
        sw.addEventListener('click', () => {
          pdpSwatches.querySelectorAll('.swatch').forEach((x) => x.classList.remove('is-active'));
          sw.classList.add('is-active');
          selectedShade = sw.dataset.shade || '';
          setText('pdpShadeName', selectedShade);
        });
      });
    }

    // 3D Back Flip
    const pdpFlipCard = document.getElementById('pdpFlipCard');
    const pdpFlipBtn = document.getElementById('pdpFlipBtn');
    const pdpFlipText = document.getElementById('pdpFlipText');
    pdpFlipBtn?.addEventListener('click', () => {
      const flipped = pdpFlipCard?.classList.toggle('is-flipped');
      if (pdpFlipText) {
        pdpFlipText.textContent = flipped
          ? 'view front cosmetic photo'
          : 'view back packaging (fatima cosmetics)';
      }
    });

    // Quantity & Add
    let qty = 1;
    document.getElementById('pdpQtyDec')?.addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      setText('pdpQtyVal', String(qty));
      setText('pdpAddPrice', `$${product.price * qty}`);
    });
    document.getElementById('pdpQtyInc')?.addEventListener('click', () => {
      qty += 1;
      setText('pdpQtyVal', String(qty));
      setText('pdpAddPrice', `$${product.price * qty}`);
    });
    document.getElementById('pdpAddBtn')?.addEventListener('click', () => {
      addToBag(
        {
          id: `${product.id}-${selectedShade}`,
          name: `${product.name} (${selectedShade})`,
          price: product.price,
          image: product.image,
        },
        qty
      );
    });

    // Related Products
    const relatedGrid = document.getElementById('pdpRelatedGrid');
    if (relatedGrid) {
      const others = CATALOG.filter((item) => item.id !== product.id).slice(0, 3);
      relatedGrid.innerHTML = others
        .map(
          (p) => `
        <article class="product-card">
          <div class="product-card__media-wrap">
            <span class="product-badge">${p.badge}</span>
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-card__face product-card__face--front product-card__link-fill">
              <img src="${p.image}" alt="${p.name}" class="product-card__img" />
            </a>
          </div>
          <div class="product-stars">&#9733;&#9733;&#9733;&#9733;&#9733; <span>(${p.reviews})</span></div>
          <a href="product.html?id=${encodeURIComponent(p.id)}" class="product-title-btn">${p.name}</a>
          <p class="product-sub">${p.shortDesc}</p>
          <div class="product-bottom-row">
            <span class="product-price">$${p.price}</span>
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="card-info-btn">open product &rarr;</a>
          </div>
        </article>
      `
        )
        .join('');
    }
  }

  // Persistent Bag Drawer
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

  function addToBag(item, qty = 1) {
    const existing = bag.find((x) => x.id === item.id);
    if (existing) existing.qty += qty;
    else bag.push({ ...item, qty });
    BAG_STORE?.save(bag);
    renderBag();
    showToast(`Added ${item.name} to your bag`);
  }

  function renderBag() {
    if (!bagItemsEl || !bagCountEl || !bagSubtotalEl) return;
    const totalQty = bag.reduce((s, i) => s + i.qty, 0);
    const subtotal = bag.reduce((s, i) => s + i.price * i.qty, 0);
    bagCountEl.textContent = String(totalQty);
    bagSubtotalEl.textContent = `$${subtotal}`;

    const pct = Math.min(100, (subtotal / 40) * 100);
    if (shippingBar) shippingBar.style.width = `${pct}%`;
    if (shippingMessage) {
      shippingMessage.textContent =
        subtotal >= 40
          ? 'Unlocked! Free shipping included on your order'
          : `Add $${40 - subtotal} for free shipping`;
    }

    if (bag.length === 0) {
      bagItemsEl.innerHTML = `
        <div class="bag-empty">
          <p>Your pink silk bag is currently empty.</p>
          <a href="index.html#gift-guide" class="btn btn--ghost">shop gift guide</a>
        </div>
      `;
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
            <button type="button" data-action="dec" data-index="${index}">-</button>
            <span>${item.qty}</span>
            <button type="button" data-action="inc" data-index="${index}">+</button>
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

  let toastTimer;
  const toastEl = document.getElementById('toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }
})();
