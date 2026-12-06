/* ==========================================================================
   FATIMA COSMETICS — Catalog Data, Product Modal, 3D Back Flip & Winter Snow
   ========================================================================== */

(() => {
  const body = document.body;
  const preloader = document.getElementById('preloader');
  const preloaderProgress = document.getElementById('preloaderProgress');

  // --------------------------------------------------------------------------
  // 1. Verified Cosmetics Catalog (Every Cosmetic Has Full Data, Price & Back Label)
  // --------------------------------------------------------------------------
  const CATALOG = [
    {
      id: 'matte-lip-kit',
      name: 'matte lip kit',
      price: 35,
      badge: 'new',
      rating: 5,
      reviews: 38,
      categories: ['combos', '30-to-60'],
      image: 'images/lip-combo-kit.svg',
      shortDesc: 'matte liquid lipstick + precision lip liner combo.',
      fullDesc:
        'Our signature ready-to-go lip routine pairing a full-size velvety Matte Liquid Lipstick and an ultra-creamy Precision Lip Liner for sculpted, long-lasting wear without drying.',
      highlights: ['8H+ smudge-resistant', 'matching lip liner included', '100% vegan'],
      howTo: 'Outline and shape lips with the Precision Lip Liner, then fill seamlessly with one glide of Matte Liquid Lipstick.',
      ingredients: 'Jojoba Seed Oil, Vitamin E, Soft-Focus Mineral Pigments, Candelilla Wax.',
      shades: [
        { name: 'Fatima Pink Rose', hex: '#DC6D89' },
        { name: 'Posie Berry', hex: '#B84C68' },
        { name: 'Candy Pink', hex: '#E89DB0' },
        { name: 'Dolce Cocoa', hex: '#9B3D4E' },
      ],
    },
    {
      id: 'sculpt-contour-stick',
      name: 'sculpting cream contour',
      price: 29,
      badge: 'new',
      rating: 5,
      reviews: 24,
      categories: ['contour-brushes', 'under-30'],
      image: 'images/contour-stick.svg',
      shortDesc: 'blendable pink-silk cream contour wand for soft definition.',
      fullDesc:
        'An effortless, weightless cream contour stick engineered to sculpt cheekbones, jawline, and nose bridge with a velvety second-skin finish that never streaks.',
      highlights: ['buildable warm shadows', 'blends in seconds', 'shea & squalane'],
      howTo: 'Swipe beneath cheekbones, along the hairline, and jawline, then buff upward using the Fatima Angled Contour Brush.',
      ingredients: 'Plant Squalane, Shea Butter, Kaolin Velvet Clay, Vitamin E.',
      shades: [
        { name: 'Sculpt Mocha', hex: '#A67461' },
        { name: 'Soft Latte', hex: '#C69580' },
        { name: 'Deep Espresso', hex: '#7F5243' },
      ],
    },
    {
      id: 'pink-silk-brushes',
      name: 'pink silk pro brush trio',
      price: 42,
      badge: 'bestseller',
      rating: 5,
      reviews: 31,
      categories: ['contour-brushes', 'brushes', '30-to-60'],
      image: 'images/brushes-set.svg',
      shortDesc: 'kabuki, angled contour & precision lip brushes.',
      fullDesc:
        'Three cloud-soft synthetic brushes featuring custom Fatima Cosmetics pearl-pink handles and rose-gold ferrules for flawless cream contour, blush, and lip blending.',
      highlights: ['ultra-plush vegan bristles', 'zero shedding', 'contour + lip + powder'],
      howTo: 'Use the angled brush for cream contour, kabuki brush for blush/powder, and detail brush to diffuse lip edges.',
      ingredients: '100% Cruelty-Free Micro-Silk Synthetic Fibers, Rose-Gold Aluminum Ferrule.',
      shades: [
        { name: 'Pearl Pink Set', hex: '#F0B1C4' },
        { name: 'Rose Gold Edit', hex: '#D98CA3' },
      ],
    },
    {
      id: 'precision-lip-pen',
      name: 'precision pout lip pen',
      price: 19,
      badge: 'new',
      rating: 5,
      reviews: 44,
      categories: ['lip-pens', 'combos', 'under-30'],
      image: 'images/lip-pen.svg',
      shortDesc: 'creamy lip pen for crisp lip shaping & fullness.',
      fullDesc:
        'Sculpt, define, and contour effortlessly with our creamy Precision Pout Lip Pen. Delivers smooth, non-tugging color payoff that prevents lipstick feathering all day.',
      highlights: ['ultra-precise tip', '24H comfortable hold', 'pairs with all lipsticks'],
      howTo: 'Trace naturally along the lip line and slightly overdraw the Cupid’s bow before layering lipstick or gloss.',
      ingredients: 'Meadowfoam Seed Oil, Jojoba Esters, Micro-Milled Rose Pigments.',
      shades: [
        { name: 'Pink Petal Pen', hex: '#CF5778' },
        { name: 'Blush Nude Pen', hex: '#E1819B' },
        { name: 'Cocoa Rose Pen', hex: '#8F4B58' },
      ],
    },
    {
      id: 'lip-liner-butter-duo',
      name: 'lip liner & butter duo',
      price: 28,
      badge: 'new',
      rating: 5,
      reviews: 17,
      categories: ['combos', 'lipsticks', 'under-30'],
      image: 'images/product-lipbutter.jpg',
      shortDesc: 'sculpted lips & 12-hour winter butter hydration.',
      fullDesc:
        'A holiday-ready duo combining a conditioning Peptide Lip Butter enriched with jojoba oil and a silky lip liner for plump, winter-proof pink shine.',
      highlights: ['12-hour moisture', 'jojoba & tri-peptides', 'holiday gift duo'],
      howTo: 'Define lip borders with the liner, then glide Peptide Lip Butter over lips for plush hydration.',
      ingredients: 'Jojoba Oil, Tri-Peptide Complex, Shea Butter, Hyaluronic Spheres.',
      shades: [
        { name: 'Toasted Marshmallow', hex: '#E8B3BF' },
        { name: 'Velvet Rose 808', hex: '#C86D7B' },
        { name: 'Pink Sugar', hex: '#DDA0A7' },
      ],
    },
    {
      id: 'couture-velvet-lipstick',
      name: 'couture velvet lipstick',
      price: 22,
      badge: 'bestseller',
      rating: 5,
      reviews: 52,
      categories: ['lipsticks', 'under-30'],
      image: 'images/lipstick-bullet.jpg',
      shortDesc: 'creamy high-pigment velvet bullet lipstick.',
      fullDesc:
        'Rich one-swipe velvet pigment cushioned with botanical oils so lips stay plush, smooth, and luminous without cracking.',
      highlights: ['one-swipe coverage', 'soft demi-matte finish', 'non-drying'],
      howTo: 'Apply directly from the sculpted bullet onto bare or lined lips; blot once for a blurred silk stain.',
      ingredients: 'Sweet Almond Oil, Rosehip Extract, Velvet Elastomers.',
      shades: [
        { name: 'Ruby Cashmere', hex: '#B9344C' },
        { name: 'Blush Velvet', hex: '#D9738A' },
        { name: 'Plum Satin', hex: '#8E3B46' },
      ],
    },
    {
      id: 'silk-velvet-blush',
      name: 'silk velvet pressed blush',
      price: 26,
      badge: 'new',
      rating: 5,
      reviews: 33,
      categories: ['blush', 'under-30'],
      image: 'images/velvet-blush.svg',
      shortDesc: 'duo blush compact stamped fatima cosmetics.',
      fullDesc:
        'Ultra-finely milled velvety cheek color that delivers a soft-focus rosy flush with buildable coverage and zero fallout.',
      highlights: ['twin rose shades', 'velvet-matte silk', 'built-in compact mirror'],
      howTo: 'Swirl a fluffy blush brush across either pan and sweep upward over the apples of the cheeks.',
      ingredients: 'Silk Mica, Squalane, Rosehip Oil, Vitamin E.',
      shades: [
        { name: 'Pink Blossom Duo', hex: '#DF738F' },
        { name: 'Winter Rose Flush', hex: '#F1A7B8' },
        { name: 'Mauve Silk', hex: '#C65473' },
      ],
    },
    {
      id: 'lash-volume-mascara',
      name: 'lash silk volume mascara',
      price: 24,
      badge: 'new',
      rating: 5,
      reviews: 29,
      categories: ['mascara', 'under-30'],
      image: 'images/volume-mascara.svg',
      shortDesc: 'fluffy lift, curl & weightless lash volume.',
      fullDesc:
        'Clean, flake-free lengthening and volumizing mascara in a pearl-pink Fatima Cosmetics tube that separates and lifts every single lash.',
      highlights: ['12H smudge-proof', 'clean lash peptides', 'curved volume wand'],
      howTo: 'Wiggle the sculpted bristle wand from lash root to tip; layer a second coat for dramatic flutter.',
      ingredients: 'Carnauba Wax, Lash Conditioning Peptides, Panthenol (Pro-Vitamin B5).',
      shades: [
        { name: 'Obsidian Silk Black', hex: '#2F1921' },
        { name: 'Espresso Brown', hex: '#5D3542' },
      ],
    },
    {
      id: 'hybrid-blush-lip-set',
      name: 'hybrid blush & lip set',
      price: 30,
      badge: 'holiday set',
      rating: 5,
      reviews: 19,
      categories: ['combos', '30-to-60'],
      image: 'images/lipstick-pink.jpg',
      shortDesc: 'pink silk palette, velvet lip & brush gift set.',
      fullDesc:
        'Complete rosy glow kit pairing radiant cheek blush tones with a matching pink velvet lipstick in a winter gift presentation.',
      highlights: ['cheek & lip match', 'soft satin radiance', 'gift-ready set'],
      howTo: 'Sweep blush across high cheekbones with a soft brush, then tap matching lipstick onto lips.',
      ingredients: 'Squalane, Silk Mica, Botanical Rose Extract.',
      shades: [
        { name: 'Winter Kissed Pink', hex: '#DE6D85' },
        { name: 'Rose Bloom', hex: '#F0A3B5' },
      ],
    },
    {
      id: 'skin-tint-elixir',
      name: 'skin tint blurring elixir',
      price: 38,
      badge: 'second skin',
      rating: 5,
      reviews: 27,
      categories: ['skin', '30-to-60'],
      image: 'images/product-foundation.jpg',
      shortDesc: 'light-to-medium breathable satin complexion veil.',
      fullDesc:
        'Weightless blurring elixir that evens skin tone and softens pores while letting your natural luminosity shine through.',
      highlights: ['12H breathable wear', 'hydrating hyaluronic acid', 'buildable veil'],
      howTo: 'Blend 2–3 drops across the face using fingertips or a Fatima Kabuki Brush.',
      ingredients: 'Hyaluronic Acid, Niacinamide, Plant Squalane.',
      shades: [
        { name: 'Porcelain Silk', hex: '#F2D5D9' },
        { name: 'Warm Honey', hex: '#DFB09B' },
        { name: 'Golden Tan', hex: '#B37D68' },
      ],
    },
    {
      id: 'rose-quartz-serum',
      name: 'rose quartz glow serum',
      price: 42,
      badge: 'frosted glow',
      rating: 5,
      reviews: 21,
      categories: ['skin', '30-to-60'],
      image: 'images/product-serum.jpg',
      shortDesc: 'frosted glass-skin peptide dew drops.',
      fullDesc:
        'A light-reflecting peptide glow serum that protects skin against dry winter air while creating a glass-silk makeup base.',
      highlights: ['winter barrier shield', 'peptide complex', 'instant glass dew'],
      howTo: 'Press 2 drops onto clean skin before makeup or tap onto cheekbones as a dewy highlighter.',
      ingredients: 'Rose Water, Multi-Peptides, Glycerin, Botanical Squalane.',
      shades: [
        { name: 'Ice Dew Pink', hex: '#F4C8D2' },
        { name: 'Snow Pearl', hex: '#F7E1E6' },
      ],
    },
  ];

  // --------------------------------------------------------------------------
  // 2. Winter Ice Small Falling Crystals Canvas
  // --------------------------------------------------------------------------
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

  // --------------------------------------------------------------------------
  // 3. Soft Pink Silk Preloader
  // --------------------------------------------------------------------------
  let loadPct = 0;
  const loadTimer = setInterval(() => {
    loadPct = Math.min(100, loadPct + Math.floor(Math.random() * 26) + 18);
    if (preloaderProgress) preloaderProgress.style.width = `${loadPct}%`;
    if (loadPct >= 100) {
      clearInterval(loadTimer);
      setTimeout(() => {
        preloader?.classList.add('is-done');
        body.classList.remove('is-loading');
        body.classList.add('is-ready');
      }, 220);
    }
  }, 80);

  // --------------------------------------------------------------------------
  // 4. Custom Pointer Cursor (Desktop)
  // --------------------------------------------------------------------------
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
  }

  // --------------------------------------------------------------------------
  // 5. Sticky Header, Hamburger Menu & Scroll Ring
  // --------------------------------------------------------------------------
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

  // --------------------------------------------------------------------------
  // 6. Scroll Reveal Observer
  // --------------------------------------------------------------------------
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

  // --------------------------------------------------------------------------
  // 7. Gift Guide Product Grid Renderer (Filter, Sort, 3D Back Flip, Click Modal)
  // --------------------------------------------------------------------------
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
      .map(
        (p) => `
      <article class="product-card" data-product-id="${p.id}">
        <div class="product-card__media-wrap">
          <button type="button" class="flip-chip-btn" data-flip="${p.id}" aria-label="Flip ${p.name} to view Fatima Cosmetics back label">back &#8635;</button>
          <span class="product-badge">${p.badge}</span>

          <div class="product-card__flip">
            <!-- Front Product Photo -->
            <div class="product-card__face product-card__face--front" data-open-modal="${p.id}">
              <img src="${p.image}" alt="${p.name}" class="product-card__img" />
            </div>

            <!-- Back Label Stamped FATIMA COSMETICS -->
            <div class="product-card__face product-card__face--back" data-open-modal="${p.id}">
              <div>
                <div class="card-back-brand">FATIMA COSMETICS</div>
                <h4 class="card-back-title">${p.name}</h4>
                <p class="card-back-desc">${p.fullDesc}</p>
              </div>
              <div class="card-back-meta">
                <span>VEGAN &bull; CLEAN</span>
                <span>$${p.price}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="product-stars" aria-label="${p.rating} out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733; <span>(${p.reviews})</span></div>
        <button type="button" class="product-title-btn" data-open-modal="${p.id}">${p.name}</button>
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
          <button type="button" class="card-info-btn" data-open-modal="${p.id}">details</button>
        </div>
      </article>
    `
      )
      .join('');

    // Wire Swatch selection
    productGrid.querySelectorAll('.product-card').forEach((card) => {
      card.querySelectorAll('.swatch').forEach((sw) => {
        sw.addEventListener('click', (e) => {
          e.stopPropagation();
          card.querySelectorAll('.swatch').forEach((x) => x.classList.remove('is-active'));
          sw.classList.add('is-active');
        });
      });
    });

    // Wire 3D Back Flip
    productGrid.querySelectorAll('[data-flip]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = btn.closest('.product-card');
        const flipped = card?.classList.toggle('is-flipped');
        btn.innerHTML = flipped ? 'front &#8634;' : 'back &#8635;';
      });
    });

    // Wire Quick Add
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

    // Wire Click Any Picture/Title/Details -> Open Detailed Cosmetic Modal
    productGrid.querySelectorAll('[data-open-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const product = CATALOG.find((item) => item.id === el.dataset.openModal);
        if (product) openProductModal(product);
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
    link.addEventListener('click', () => {
      applyFilter(link.dataset.jumpFilter || 'all');
    });
  });

  sortSelect?.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderCatalog();
  });

  filterToggleBtn?.addEventListener('click', () => {
    filterPillsBar?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  renderCatalog();

  // --------------------------------------------------------------------------
  // 8. Interactive Product Detail Modal (Full Explaining Text, Price & Back Label)
  // --------------------------------------------------------------------------
  const productModal = document.getElementById('productModal');
  const productModalBackdrop = document.getElementById('productModalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalFlipCard = document.getElementById('modalFlipCard');
  const modalFlipBtn = document.getElementById('modalFlipBtn');
  const modalFlipBtnText = document.getElementById('modalFlipBtnText');

  const modalImage = document.getElementById('modalImage');
  const modalBadge = document.getElementById('modalBadge');
  const modalRating = document.getElementById('modalRating');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalShadeName = document.getElementById('modalShadeName');
  const modalSwatches = document.getElementById('modalSwatches');
  const modalBackTitle = document.getElementById('modalBackTitle');
  const modalBackHowTo = document.getElementById('modalBackHowTo');
  const modalBackIngredients = document.getElementById('modalBackIngredients');
  const modalQtyVal = document.getElementById('modalQtyVal');
  const modalAddPrice = document.getElementById('modalAddPrice');
  const modalAddBtn = document.getElementById('modalAddBtn');

  let modalProduct = null;
  let modalSelectedShade = '';
  let modalQty = 1;

  function openProductModal(product) {
    modalProduct = product;
    modalSelectedShade = product.shades[0].name;
    modalQty = 1;

    modalFlipCard?.classList.remove('is-flipped');
    if (modalFlipBtnText) modalFlipBtnText.textContent = 'view back packaging (fatima cosmetics)';

    if (modalImage) {
      modalImage.src = product.image;
      modalImage.alt = product.name;
    }
    if (modalBadge) modalBadge.textContent = product.badge;
    if (modalRating) modalRating.innerHTML = `&#9733;&#9733;&#9733;&#9733;&#9733; <span>(${product.reviews} reviews)</span>`;
    if (modalTitle) modalTitle.textContent = product.name;
    if (modalPrice) modalPrice.textContent = `$${product.price}`;
    if (modalDesc) modalDesc.textContent = product.fullDesc;
    if (modalHighlights) {
      modalHighlights.innerHTML = product.highlights.map((h) => `<span>${h}</span>`).join('');
    }
    if (modalBackTitle) modalBackTitle.textContent = product.name;
    if (modalBackHowTo) modalBackHowTo.textContent = product.howTo;
    if (modalBackIngredients) modalBackIngredients.textContent = product.ingredients;
    if (modalShadeName) modalShadeName.textContent = modalSelectedShade;
    if (modalQtyVal) modalQtyVal.textContent = '1';
    if (modalAddPrice) modalAddPrice.textContent = `$${product.price}`;

    if (modalSwatches) {
      modalSwatches.innerHTML = product.shades
        .map(
          (s, i) => `
        <button type="button" class="swatch ${i === 0 ? 'is-active' : ''}"
          style="--c:${s.hex}" data-shade="${s.name}" aria-label="${s.name}"></button>
      `
        )
        .join('');

      modalSwatches.querySelectorAll('.swatch').forEach((sw) => {
        sw.addEventListener('click', () => {
          modalSwatches.querySelectorAll('.swatch').forEach((x) => x.classList.remove('is-active'));
          sw.classList.add('is-active');
          modalSelectedShade = sw.dataset.shade || '';
          if (modalShadeName) modalShadeName.textContent = modalSelectedShade;
        });
      });
    }

    productModal?.classList.add('is-open');
    productModalBackdrop?.classList.add('is-open');
    body.classList.add('modal-open');
  }

  function closeProductModal() {
    productModal?.classList.remove('is-open');
    productModalBackdrop?.classList.remove('is-open');
    body.classList.remove('modal-open');
  }

  modalCloseBtn?.addEventListener('click', closeProductModal);
  productModalBackdrop?.addEventListener('click', closeProductModal);

  modalFlipBtn?.addEventListener('click', () => {
    const flipped = modalFlipCard?.classList.toggle('is-flipped');
    if (modalFlipBtnText) {
      modalFlipBtnText.textContent = flipped
        ? 'view front cosmetic photo'
        : 'view back packaging (fatima cosmetics)';
    }
  });

  document.getElementById('modalQtyDec')?.addEventListener('click', () => {
    if (!modalProduct) return;
    modalQty = Math.max(1, modalQty - 1);
    if (modalQtyVal) modalQtyVal.textContent = String(modalQty);
    if (modalAddPrice) modalAddPrice.textContent = `$${modalProduct.price * modalQty}`;
  });

  document.getElementById('modalQtyInc')?.addEventListener('click', () => {
    if (!modalProduct) return;
    modalQty += 1;
    if (modalQtyVal) modalQtyVal.textContent = String(modalQty);
    if (modalAddPrice) modalAddPrice.textContent = `$${modalProduct.price * modalQty}`;
  });

  modalAddBtn?.addEventListener('click', () => {
    if (!modalProduct) return;
    addToBag(
      {
        id: `${modalProduct.id}-${modalSelectedShade}`,
        name: `${modalProduct.name} (${modalSelectedShade})`,
        price: modalProduct.price,
        image: modalProduct.image,
      },
      modalQty
    );
    closeProductModal();
  });

  // --------------------------------------------------------------------------
  // 9. Interactive Shade Studio
  // --------------------------------------------------------------------------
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
    image: 'images/lip-combo-kit.svg',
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
        image: 'images/lip-combo-kit.svg',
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

  // Women Muses Shop Buttons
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

  // --------------------------------------------------------------------------
  // 10. Shopping Bag Drawer State
  // --------------------------------------------------------------------------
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

  bagTrigger?.addEventListener('click', () => {
    closeMenu();
    toggleBag(true);
  });
  bagClose?.addEventListener('click', () => toggleBag(false));
  drawerBackdrop?.addEventListener('click', () => toggleBag(false));
  document.getElementById('bagExploreBtn')?.addEventListener('click', () => toggleBag(false));

  function addToBag(product, qty = 1) {
    const existing = bag.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += qty;
    } else {
      bag.push({ ...product, qty });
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
    bag.length = 0;
    renderBag();
    toggleBag(false);
  });

  // --------------------------------------------------------------------------
  // 11. Copy Gmail Contact & Rewards Form
  // --------------------------------------------------------------------------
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

  // --------------------------------------------------------------------------
  // 12. Toast Helper
  // --------------------------------------------------------------------------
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
