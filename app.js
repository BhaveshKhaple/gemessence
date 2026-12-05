/* ============================================================
   GEM ESSENCE — app.js
   UI/UX Pro Max | motion=8 | density=2 | variance=4
   Stack: HTML + CSS + Vanilla JS
   Libs: Lenis · GSAP + ScrollTrigger · Anime.js
   ============================================================ */

/* ─── CATALOG (src/data/products.json) ─────────────────────── */
let PRODUCTS = [];

const INTENTIONS = [
  { filter:'protection', name:'Protection', sym:'◈', line:'Shield & steady ground', stone:'Black Agate' },
  { filter:'wealth',     name:'Wealth',     sym:'✦', line:'Abundance & luck',       stone:'Pyrite' },
  { filter:'calm',       name:'Calm',       sym:'☽', line:'Peace & clear thought',  stone:'Howlite' },
  { filter:'energy',     name:'Energy',     sym:'⚡', line:'Confidence & vitality',  stone:'Carnelian' },
  { filter:'healing',    name:'Healing',    sym:'♡', line:'Heart, ease & insight',  stone:'Amethyst' },
  { filter:'spiritual',  name:'Spirit',     sym:'✧', line:'Cleanse & align',        stone:'Selenite' }
];

const IG = 'https://www.instagram.com/gemessencebracelet19/';
const CARD_SIZES = '(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 340px';

function srcset(path, widths, fullWidth) {
  const dot = path.lastIndexOf('.');
  const stem = path.slice(0, dot);
  const ext = path.slice(dot + 1);
  const parts = (widths || []).map(w => `${stem}-${w}.${ext} ${w}w`);
  parts.push(`${path} ${fullWidth}w`);
  return parts.join(', ');
}

/* ─── STATE & HELPERS ──────────────────────────────────────── */
let cart = [];
const $ = id => document.getElementById(id);
const WA = '917249625559';
const waLink = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function orderMessage(items) {
  const size = (window.GE_CONFIG && GE_CONFIG.braceletSize) || 'Free size (stretchable)';
  const cod = (window.GE_CONFIG && GE_CONFIG.codCopy) || 'Cash on delivery available in Chhatrapati Sambhajinagar';
  if (items.length === 1) {
    const p = items[0];
    const aka = p.aka ? ` (${p.aka})` : '';
    return `Hello Gem Essence!\n\nI would like to order the ${p.name}${aka}.\n\n${size}. Please let me know availability. ${cod}. Thank you!`;
  }
  const list = items.map(p => `• ${p.name}${p.aka ? ` (${p.aka})` : ''}`).join('\n');
  return `Hello Gem Essence!\n\nI would like to enquire about these bracelets:\n\n${list}\n\n${size}. Please let me know availability. ${cod}. Thank you!`;
}

/* Device detection — used to scale down animations + starfield */
const isTouch   = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
const isMobile  = isTouch && matchMedia('(max-width: 768px)').matches;
const isLowEnd  = (navigator.hardwareConcurrency || 8) <= 4; /* estimate low-end CPU */


/* iOS dynamic viewport height fix.
   iOS Safari adds/removes browser bar changing innerHeight by ~75px.
   We set --vh so elements using calc(var(--vh,1vh)*100) stay correct. */
function setVH() {
  document.documentElement.style.setProperty('--vh', (innerHeight * .01) + 'px');
}

function showToast(msg, ms = 2500) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), ms);
}

/* ─── STARFIELD (perf-optimized) ────────────────────────────
   - Uses devicePixelRatio-clamped canvas (crisp but not oversized)
   - Star count auto-adjusts to viewport area
   - Pauses when tab hidden, when hero scrolls off-screen, or reduced-motion
------------------------------------------------------------ */
function initStarfield() {
  const cv  = $('starfield');
  const ctx = cv.getContext('2d', { alpha: true });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const TAU = Math.PI * 2;
  let W, H, DPR, stars = [], rafId = null, paused = false, visible = true;

  function resize() {
    /* Mobile: cap DPR at 1.5 to halve canvas pixel count */
    DPR = Math.min(devicePixelRatio || 1, isMobile ? 1.5 : 2);
    W = innerWidth;  H = innerHeight;
    cv.width  = W * DPR;
    cv.height = H * DPR;
    cv.style.width  = W + 'px';
    cv.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  /* Star count: area-scaled, reduced on mobile + low-end devices */
  function starCount() {
    const target = Math.round((W * H) / 14000);
    const cap    = reduced ? 30 : isMobile ? 50 : isLowEnd ? 80 : 160;
    return Math.max(20, Math.min(cap, target));
  }

  class Star {
    constructor(init) {
      this.x  = Math.random() * W;
      this.y  = init ? Math.random() * H : (Math.random() > .5 ? 0 : H);
      this.r  = Math.random() * 1.4 + .3;
      this.op = Math.random() * .7 + .1;
      this.ts = Math.random() * .018 + .004;
      this.to = Math.random() * TAU;
      this.dx = (Math.random() - .5) * .035;
      this.dy = (Math.random() - .5) * .035;
    }
    draw(t) {
      const a = this.op * (.5 + .5 * Math.sin(t * this.ts + this.to));
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, TAU);
      ctx.fillStyle = `rgba(255,255,255,${a})`;
      ctx.fill();
      this.x += this.dx; this.y += this.dy;
      if (this.x < -5 || this.x > W + 5 || this.y < -5 || this.y > H + 5) {
        this.x = Math.random() * W; this.y = Math.random() * H;
      }
    }
  }

  /* Shooting star */
  let shoot = null, sT = 0;
  function maybeShoot(t) {
    if (reduced) return;
    if (!shoot && Math.random() < .0015) { shoot = { x: Math.random() * W * .6, y: Math.random() * H * .3 }; sT = t; }
    if (!shoot) return;
    const age = t - sT, op = Math.max(0, 1 - age / 55);
    const len = 100 + age * 3;
    const x2 = shoot.x + len * .707, y2 = shoot.y + len * .4;
    const g = ctx.createLinearGradient(shoot.x, shoot.y, x2, y2);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(1, `rgba(255,255,255,${op})`);
    ctx.beginPath(); ctx.moveTo(shoot.x, shoot.y); ctx.lineTo(x2, y2);
    ctx.strokeStyle = g; ctx.lineWidth = 1.5; ctx.stroke();
    if (op <= 0) shoot = null;
  }

  let t = 0;
  function loop() {
    if (paused || !visible) { rafId = requestAnimationFrame(loop); return; }
    ctx.clearRect(0, 0, W, H);
    for (let i = 0, l = stars.length; i < l; i++) stars[i].draw(t);
    maybeShoot(t);
    t++;
    rafId = requestAnimationFrame(loop);
  }

  function rebuild() { resize(); stars = Array.from({length: starCount()}, () => new Star(true)); }
  rebuild();
  loop();

  /* Debounced resize. Ignore the small height-only change mobile browsers
     fire when the toolbar shows or hides at the start of a scroll —
     resetting the canvas there blanks the starfield for a frame. */
  let rz, sizedW = innerWidth, sizedH = innerHeight;
  addEventListener('resize', () => {
    const w = innerWidth, h = innerHeight;
    const widthChanged = Math.abs(w - sizedW) > 2;
    const bigHeight = Math.abs(h - sizedH) > 140;
    if (!widthChanged && !bigHeight) return;
    sizedW = w; sizedH = h;
    clearTimeout(rz);
    rz = setTimeout(rebuild, 200);
  }, { passive: true });

  /* Pause when tab hidden */
  document.addEventListener('visibilitychange', () => { paused = document.hidden; });

  /* Pause when hero scrolls off-screen — starfield is fixed but invisible under content */
  const hero = $('hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { visible = e.isIntersecting || scrollY < innerHeight * 2; }, { threshold: 0 }).observe(hero);
    /* Track scroll to keep starfield visible in first 2 viewports (fade-out zone) */
    let st;
    addEventListener('scroll', () => {
      clearTimeout(st);
      st = setTimeout(() => { visible = scrollY < innerHeight * 2; }, 100);
    }, { passive: true });
  }
}

/* ─── LENIS SMOOTH SCROLL ──────────────────────────────────── */
let lenis = null;
function initLenis() {
  if (typeof Lenis === 'undefined') return;

  /* Duration-based easing catches up per-frame — wheel deltas can't stack. */
  lenis = new Lenis({
    duration: isMobile ? .9 : 1.15,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    /* Lower wheelMultiplier prevents over-scroll on trackpads */
    wheelMultiplier: isMobile ? .8 : 1,
    /* Higher touchMultiplier on mobile = more natural feel */
    touchMultiplier: isMobile ? 2.2 : 1.6,
    normalizeWheel: true,
    infinite: false
  });
  window.lenis = lenis;

  /* Anchor links → route through Lenis (fixes fixed-nav offset + no native fight) */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -70, duration: 1.2 });
  });

  /* Drive Lenis via GSAP ticker if present, else own rAF */
  if (window.gsap && window.ScrollTrigger) {
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    lenis.on('scroll', ScrollTrigger.update);
  } else {
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  /* Pause Lenis when tab hidden — no wasted CPU / no queued deltas */
  document.addEventListener('visibilitychange', () => {
    document.hidden ? lenis.stop() : lenis.start();
  });
}


/* ─── RENDER PRODUCTS ──────────────────────────────────────── */
function renderProducts() {
  $('productsGrid').innerHTML = PRODUCTS.map(p => `
    <article class="product-card" id="product-${esc(p.id)}" data-id="${esc(p.id)}" data-tags="${esc(p.tags.join(','))}">
      <a class="card-img-link" href="/bracelets/${esc(p.id)}">
        <div class="card-img-wrap">
          <picture>
            <source srcset="${esc(srcset(p.image, p.srcWidths, p.imageWidth))}" sizes="${CARD_SIZES}" type="image/webp">
            <img src="${esc(p.imageJpg)}" srcset="${esc(srcset(p.imageJpg, p.srcWidths, p.imageWidth))}" sizes="${CARD_SIZES}" alt="${esc(p.alt)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" decoding="async">
          </picture>
        </div>
      </a>
      <div class="card-body">
        <h3 class="card-name"><a href="/bracelets/${esc(p.id)}">${esc(p.name)}</a></h3>
        <p class="card-intent">${esc(p.intention)}</p>
        <div class="card-footer">
          <a class="card-enquire" data-source="card" data-items="${esc(p.id)}" href="${waLink(orderMessage([p]))}" target="_blank" rel="noopener" aria-label="Enquire about ${esc(p.name)} on WhatsApp">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.122 1.523 5.853L0 24l6.335-1.523A11.953 11.953 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.013-1.376l-.36-.214-3.727.977.994-3.637-.234-.373A9.818 9.818 0 1 1 12 21.818z"/></svg>
            Enquire
          </a>
          <button class="card-cta" type="button" data-action="details">Details</button>
        </div>
      </div>
    </article>
  `).join('');
}

/* ─── RENDER INTENTIONS ────────────────────────────────────── */
function renderIntentions() {
  $('zodiacGrid').innerHTML = INTENTIONS.map(z => `
    <div class="zodiac-card" role="listitem" tabindex="0"
         aria-label="${esc(z.name)} — ${esc(z.stone)}"
         data-filter-jump="${esc(z.filter)}">
      <span class="z-sym" aria-hidden="true">${z.sym}</span>
      <div class="z-sign">${esc(z.name)}</div>
      <div class="z-dates">${esc(z.line)}</div>
      <div class="z-stone">✦ ${esc(z.stone)}</div>
    </div>
  `).join('');
  document.querySelectorAll('.zodiac-card').forEach(c => {
    const go = () => applyFilter(c.dataset.filterJump);
    c.addEventListener('click', go);
    c.addEventListener('keypress', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}

/* ─── MARQUEE ──────────────────────────────────────────────── */
function buildMarquee() {
  const stones = PRODUCTS.map(p => p.stone);
  const track  = $('marqueeTrack');
  track.innerHTML = [...stones, ...stones].map(s =>
    `<div class="marquee-item"><div class="marquee-gem" aria-hidden="true"></div>${esc(s)}</div>`
  ).join('');
}

/* ─── FILTER ───────────────────────────────────────────────── */
function applyFilter(f) {
  const tab = document.querySelector(`.filter-tab[data-filter="${f}"]`);
  if (tab) tab.click();
  const catalog = $('catalog');
  if (catalog) {
    if (lenis) lenis.scrollTo(catalog, { offset: -70, duration: 1.1 });
    else catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function initFilters() {
  const tabs  = document.querySelectorAll('.filter-tab');
  const cards = () => document.querySelectorAll('.product-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const f = tab.dataset.filter;
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed','false'); });
      tab.classList.add('active'); tab.setAttribute('aria-pressed','true');

      if (isMobile) {
        tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }

      const hide = c => f !== 'all' && !c.dataset.tags.split(',').includes(f);
      const results = [...cards()].filter(c => !hide(c)).length;
      window.GE?.track?.('filter_use', { filter: f, results });
      if (isMobile || typeof anime === 'undefined') {
        cards().forEach(c => c.classList.toggle('hidden', hide(c)));
        return;
      }

      anime({ targets: '.product-card', opacity: 0, translateY: 8, duration: 150, easing: 'easeOutQuad',
        complete() {
          cards().forEach(c => c.classList.toggle('hidden', hide(c)));
          anime({ targets: '.product-card:not(.hidden)', opacity: [0,1], translateY: [14,0],
            duration: 280, delay: anime.stagger(35), easing: 'easeOutQuad' });
        }
      });
    });
  });

  document.querySelectorAll('[data-filter-jump]').forEach(el => {
    if (el.classList.contains('zodiac-card')) return;
    el.addEventListener('click', e => {
      e.preventDefault();
      applyFilter(el.dataset.filterJump);
    });
  });

  $('productsGrid').addEventListener('pointerdown', e => {
    if (e.target.closest('[data-action="details"]')) holdPageScroll();
  }, { passive: true });
  const releaseDetails = (e) => {
    if (!e.target.closest('[data-action="details"]')) return;
    setTimeout(() => {
      if (document.body.classList.contains('detail-open') || $('productDialog')?.open) return;
      scrollCapture = null;
      document.documentElement.classList.remove('lenis-stopped');
      lenis?.start();
    }, 400);
  };
  $('productsGrid').addEventListener('pointerup', releaseDetails);
  $('productsGrid').addEventListener('pointercancel', releaseDetails);
  $('productsGrid').addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const card = e.target.closest('.product-card');
    if (!card) return;
    const action = e.target.closest('[data-action]')?.dataset.action;
    const id = card.dataset.id;
    if (action === 'wa') { quickWA(id); return; }
    if (action === 'add') { addToCart(id); return; }
    openDetail(id, e.target.closest('[data-action="details"]'));
  });
}

/* ─── ENQUIRY LIST ─────────────────────────────────────────── */
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  if (cart.find(x => x.id === id)) { showToast(`${p.stone} is already on your list`); return; }
  cart.push(p);
  updateCartUI();
  showToast(`✦ ${p.name} added`);
  window.GE?.track?.('add_to_wishlist', {
    items: [{ item_id: p.id, item_name: p.name, item_category: p.intention }],
    list_size: cart.length
  });
  if (typeof anime !== 'undefined')
    anime({ targets:'#cartBadge', scale:[1,1.45,1], duration:380, easing:'easeOutElastic(1,.4)' });
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
  window.GE?.track?.('remove_from_wishlist', { item_id: id });
}

function updateCartUI() {
  const badge = $('cartBadge'), items = $('cartItems'), waBtn = $('waOrderBtn');
  badge.textContent = cart.length;
  badge.classList.toggle('visible', cart.length > 0);
  if (window.GEEnquiry) GEEnquiry.save(cart.map(p => p.id));
  const saved = $('cartSaved');
  if (saved) {
    saved.textContent = cart.length
      ? `Your list (${cart.length}) is saved on this device.`
      : 'Your list is saved on this device when you add a bracelet.';
  }
  if (waBtn) {
    waBtn.dataset.source = 'list';
    waBtn.dataset.items = cart.map(p => p.id).join(',');
  }

  if (!cart.length) {
    items.innerHTML = '<div class="cart-empty"><span>✦</span>Your list is empty.<br>Add bracelets, then send one WhatsApp message.</div>';
    waBtn.href = waLink('Hello Gem Essence!\n\nI would like to enquire about a bracelet. Thank you!');
    return;
  }
  items.innerHTML = cart.map(p => `
    <div class="cart-item">
      <img class="ci-img" src="${esc(p.imageJpg)}" alt="${esc(p.alt)}" width="64" height="64">
      <div class="ci-info">
        <div class="ci-stone">${esc(p.stone)}</div>
        <div class="ci-name">${esc(p.name)}</div>
      </div>
      <button class="ci-remove" type="button" data-remove="${esc(p.id)}" aria-label="Remove ${esc(p.name)}">✕</button>
    </div>
  `).join('');

  waBtn.href = waLink(orderMessage(cart));
}

let detailOpener = null;
let scrollLockGen = 0;
let scrollCapture = null;

/* Read the page position before lenis.stop(). stop() adds .lenis-stopped
   (overflow:hidden) and then reset() copies scrollTop, which can already be 0. */
function captureScroll() {
  if (document.body.classList.contains('detail-open') || scrollCapture != null) return;
  scrollCapture = window.scrollY || document.documentElement.scrollTop || 0;
}
function holdPageScroll() {
  captureScroll();
  const y = scrollCapture ?? (window.scrollY || document.documentElement.scrollTop || 0);
  lenis?.stop();
  document.documentElement.classList.remove('lenis-stopped');
  if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
  lenis?.scrollTo(y, { immediate: true, force: true });
}
function lockScroll() {
  scrollLockGen += 1;
  if (document.body.classList.contains('detail-open')) return;
  captureScroll();
  const y = scrollCapture ?? 0;
  document.body.dataset.scrollY = String(y);
  document.body.classList.add('detail-open');
  holdPageScroll();
}
function pinScroll(y) {
  if (Math.abs(window.scrollY - y) > 1) window.scrollTo(0, y);
  /* force is required: scrollTo is ignored while Lenis is stopped. */
  lenis?.scrollTo(y, { immediate: true, force: true });
}
function unlockScroll() {
  if (!document.body.classList.contains('detail-open')) return;
  const y = Number(document.body.dataset.scrollY || 0);
  const gen = scrollLockGen;
  document.body.classList.remove('detail-open');
  const pin = () => {
    if (gen !== scrollLockGen) return;
    pinScroll(y);
  };
  /* Lenis stays stopped until the position has survived focus restoration. */
  pin();
  requestAnimationFrame(() => {
    pin();
    requestAnimationFrame(() => {
      pin();
      setTimeout(() => {
        pin();
        if (gen === scrollLockGen) {
          scrollCapture = null;
          lenis?.start();
        }
      }, 50);
    });
  });
}
function openCart()  {
  $('cartSidebar').classList.add('open');
  $('cartOverlay').classList.add('open');
  lockScroll();
}
function closeCart() {
  $('cartSidebar').classList.remove('open');
  $('cartOverlay').classList.remove('open');
  if (!$('productDialog')?.open && !$('mobileMenu').classList.contains('open')) unlockScroll();
}

/* ─── WHATSAPP ORDER ───────────────────────────────────────── */
function quickWA(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  window.open(waLink(orderMessage([p])), '_blank', 'noopener');
}

/* ─── PRODUCT DETAIL ───────────────────────────────────────── */
function openDetail(id, opener) {
  const p = PRODUCTS.find(x => x.id === id);
  const dlg = $('productDialog');
  if (!p || !dlg) return;
  detailOpener = opener || null;
  const aka = p.aka ? `<p class="pd-aka">Also known as ${esc(p.aka)}</p>` : '';
  const shots = (p.gallery && p.gallery.length) ? p.gallery : [p];
  const shotHTML = s => `
    <figure class="pd-slide">
      <picture>
        <source srcset="${esc(srcset(s.image, s.srcWidths, s.imageWidth))}" sizes="(max-width: 700px) 92vw, 420px" type="image/webp">
        <img src="${esc(s.imageJpg)}" srcset="${esc(srcset(s.imageJpg, s.srcWidths, s.imageWidth))}" sizes="(max-width: 700px) 92vw, 420px" alt="${esc(s.alt)}" width="${s.imageWidth}" height="${s.imageHeight}" draggable="false">
      </picture>
    </figure>`;
  const gallery = shots.length < 2
    ? `<div class="pd-photo">${shotHTML(shots[0])}</div>`
    : `<div class="pd-gallery" data-lenis-prevent data-lenis-prevent-touch data-lenis-prevent-wheel tabindex="0" aria-roledescription="carousel" aria-label="Photos of ${esc(p.name)}">
        <div class="pd-track">${shots.map(shotHTML).join('')}</div>
      </div>
      <div class="pd-dots" role="tablist" aria-label="Photo list">
        ${shots.map((s, i) => `<button type="button" class="pd-dot${i===0?' on':''}" data-dot="${i}" role="tab" aria-label="Photo ${i+1} of ${shots.length}"></button>`).join('')}
      </div>`;
  dlg.innerHTML = `
    <button class="pd-close" type="button" data-close-detail aria-label="Close details">✕</button>
    <div class="pd-scroll" data-lenis-prevent data-lenis-prevent-touch data-lenis-prevent-wheel>
    <div class="pd-grid">
      <div class="pd-photos">${gallery}</div>
      <div class="pd-copy">
        <p class="pd-intent">${esc(p.intention)}</p>
        <h3 class="pd-name">${esc(p.name)}</h3>
        ${aka}
        <p class="pd-desc">${esc(p.meaning || p.description)}</p>
        <p class="pd-details"><strong>How to wear it.</strong> ${esc(p.wear || '')}</p>
        ${p.pairsWith ? `<p class="pd-details"><strong>Pairs with.</strong> ${esc(p.pairsWith)}</p>` : ''}
        ${p.gift ? `<p class="pd-details"><strong>Gift idea.</strong> ${esc(p.gift)}</p>` : ''}
        <p class="pd-care">Crystal meanings reflect traditional symbolism and personal intentions.</p>
        <p class="pd-details">${esc(p.details)}</p>
        <p class="pd-care">${esc(p.care || 'Care: moonlight, incense smoke, or a selenite plate. Keep selenite and pyrite out of water.')}</p>
        <p class="pd-care"><a href="/bracelets/${esc(p.id)}">Open the ${esc(p.stone)} page</a></p>
        <div class="pd-actions">
          <a class="btn-wa-order" data-source="modal" data-items="${esc(p.id)}" href="${waLink(orderMessage([p]))}" target="_blank" rel="noopener">Order on WhatsApp</a>
          <a class="order-btn order-btn-ig" data-source="modal" data-items="${esc(p.id)}" href="${IG}" target="_blank" rel="noopener">DM on Instagram</a>
          <button class="card-cta" type="button" data-detail-add="${esc(p.id)}">Add to enquiry list</button>
        </div>
      </div>
    </div>
    </div>
  `;
  const scroller = dlg.querySelector('.pd-gallery');
  const dots = [...dlg.querySelectorAll('.pd-dot')];
  if (scroller && dots.length) {
    const mark = () => {
      const i = Math.round(scroller.scrollLeft / scroller.clientWidth);
      dots.forEach((d, n) => d.classList.toggle('on', n === i));
    };
    scroller.addEventListener('scroll', mark, { passive: true });
    dots.forEach(d => d.addEventListener('click', () => {
      scroller.scrollTo({ left: Number(d.dataset.dot) * scroller.clientWidth, behavior: 'smooth' });
    }));
  }
  lockScroll();
  if (!dlg.open) dlg.showModal();
  const item = { item_id: p.id, item_name: p.name, item_category: p.intention };
  window.GE?.track?.('view_item', { items: [item] });
  window.GE?.track?.('product_view', item);
}

function closeDetail() {
  const dlg = $('productDialog');
  if (dlg?.open) dlg.close();
}
function onDetailClosed() {
  const opener = detailOpener;
  detailOpener = null;
  if (opener && typeof opener.focus === 'function') opener.focus({ preventScroll: true });
  if (!$('cartSidebar').classList.contains('open') && !$('mobileMenu').classList.contains('open')) unlockScroll();
}


/* ─── MOBILE MENU ──────────────────────────────────────────── */
function closeMobileMenu() {
  $('mobileMenu').classList.remove('open');
  $('hamburger').classList.remove('open');
  $('hamburger').setAttribute('aria-expanded','false');
  if (!$('productDialog')?.open && !$('cartSidebar').classList.contains('open')) unlockScroll();
}
function initMobileMenu() {
  $('hamburger').addEventListener('click', () => {
    const open = $('mobileMenu').classList.toggle('open');
    $('hamburger').classList.toggle('open', open);
    $('hamburger').setAttribute('aria-expanded', open);
    if (open) lockScroll();
    else if (!$('productDialog')?.open && !$('cartSidebar').classList.contains('open')) unlockScroll();
  });
}

/* ─── NAV + SCROLL PROGRESS (rAF-batched) ──────────────────── */
function initNavScroll() {
  const nav = $('nav'), top = $('scrollTopBtn'), bar = $('progress-bar');
  let ticking = false, lastScrolled = false, lastTop = false;

  const update = () => {
    const sy = scrollY;
    const total = document.body.scrollHeight - innerHeight;

    /* Only touch DOM when class actually changes — fewer style recalcs */
    const scrolled = sy > 60;
    if (scrolled !== lastScrolled) { nav.classList.toggle('scrolled', scrolled); lastScrolled = scrolled; }
    const topVis = sy > 400;
    if (topVis !== lastTop) { top.classList.toggle('visible', topVis); lastTop = topVis; }

    bar.style.width = (total > 0 ? sy / total * 100 : 0) + '%';
    ticking = false;
  };

  addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });

  top.addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── GSAP ANIMATIONS ──────────────────────────────────────── */
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  /* On mobile: collapse hero animation to a single fast fade-up
     (individual stagger on 6 elements is janky on low-end phones) */
  if (isMobile) {
    gsap.from(['.hero-eyebrow','.hero-title','.hero-sub','.hero-ctas','.hero-stats'],
      { opacity:0, y:20, duration:.7, stagger:.08, ease:'power2.out', delay:.1 });
  } else {
    gsap.set(['.hero-eyebrow','.hero-title','.hero-sub','.hero-ctas','.hero-stats','.hero-right'], { opacity:0, y:32 });
    gsap.timeline({ delay:.05 })
      .to('.hero-eyebrow',{ opacity:1, y:0, duration:.7,  ease:'power2.out' })
      .to('.hero-title',  { opacity:1, y:0, duration:1,   ease:'power2.out' }, '-=.3')
      .to('.hero-sub',    { opacity:1, y:0, duration:.7,  ease:'power2.out' }, '-=.5')
      .to('.hero-ctas',   { opacity:1, y:0, duration:.6,  ease:'power2.out' }, '-=.4')
      .to('.hero-stats',  { opacity:1, y:0, duration:.5,  ease:'power2.out' }, '-=.3')
      .to('.hero-right',  { opacity:1, y:0, duration:.85, ease:'power2.out' }, '-=.55');

    gsap.set(['.hf-1','.hf-2'], { opacity:0, x:-24 });
    gsap.to('.hf-1', { opacity:1, x:0, duration:.8, delay:1.5, ease:'power2.out' });
    gsap.to('.hf-2', { opacity:1, x:0, duration:.8, delay:1.8, ease:'power2.out' });
  }

  /* Section headers — lighter on mobile */
  gsap.utils.toArray('.section-header').forEach(el =>
    gsap.from(el, {
      opacity:0, y: isMobile ? 20 : 36,
      duration: isMobile ? .6 : .9, ease:'power2.out',
      scrollTrigger:{ trigger:el, start:'top 88%' }
    })
  );

  /* Product cards — reduce stagger depth on mobile (cards load faster) */
  ScrollTrigger.create({ trigger:'#productsGrid', start:'top 88%', once:true,
    onEnter() {
      gsap.from('.product-card', {
        opacity:0, y: isMobile ? 20 : 44, scale: isMobile ? 1 : .97,
        duration: isMobile ? .45 : .7,
        stagger: isMobile ? .03 : .055,
        ease:'power2.out'
      });
    }
  });

  /* Zodiac */
  ScrollTrigger.create({ trigger:'#zodiacGrid', start:'top 88%', once:true,
    onEnter() {
      gsap.from('.zodiac-card', {
        opacity:0, y: isMobile ? 14 : 28,
        duration: isMobile ? .4 : .6,
        stagger: isMobile ? .02 : .04,
        ease:'power2.out'
      });
    }
  });

  /* Pillars */
  ScrollTrigger.create({ trigger:'.pillars-section', start:'top 88%', once:true,
    onEnter() {
      gsap.from('.pillar', {
        opacity:0, y: isMobile ? 14 : 28,
        duration: isMobile ? .45 : .7,
        stagger: isMobile ? .08 : .12,
        ease:'power2.out'
      });
    }
  });

  /* About — no horizontal slide on mobile (causes layout jank) */
  ScrollTrigger.create({ trigger:'.about-section', start:'top 85%', once:true,
    onEnter() {
      if (isMobile) {
        gsap.from(['.about-text', '.about-img-wrap'], { opacity:0, y:24, duration:.7, stagger:.12, ease:'power2.out' });
      } else {
        gsap.from('.about-text',     { opacity:0, x:-40, duration:.9, ease:'power2.out' });
        gsap.from('.about-img-wrap', { opacity:0, x: 40, duration:.9, ease:'power2.out', delay:.15 });
      }
    }
  });

  /* Order CTA */
  ScrollTrigger.create({ trigger:'.order-section', start:'top 88%', once:true,
    onEnter() {
      gsap.from('.order-section .section-title,.order-sub,.order-options,.cod-badge',
        { opacity:0, y: isMobile ? 14 : 22, duration: isMobile ? .5 : .7, stagger:.1, ease:'power2.out' });
    }
  });

  /* Parallax moves the frame, not the photo. The photo keeps its own
     hover scale; putting both on the same element makes the CSS transform
     transition fight the scroll tween and the picture stutters. */
  if (!isMobile) {
    gsap.to('.hero-img-inner', { yPercent:8, ease:'none',
      scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub: true }
    });
  }

  /* Gold divider gem spin */
  gsap.to('.gd-gem', { rotate:360, duration: isMobile ? 8 : 5, repeat:-1, ease:'none' });
}

/* ─── ANIME.JS ──────────────────────────────────────────────── */
function initAnime() {
  if (typeof anime === 'undefined') return;
  const counterEl = document.querySelector('[data-count]');
  if (!counterEl) return;
  const obs = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return; obs.disconnect();
    const suffix = counterEl.dataset.suffix ?? '';
    anime({ targets:{v:0}, v:parseInt(counterEl.dataset.count, 10), round:1,
      duration:1400, easing:'easeOutExpo',
      update(a) { counterEl.textContent = Math.round(a.animations[0].currentValue) + suffix; }
    });
  }, { threshold:.5 });
  obs.observe(counterEl);
}

/* ─── LOADER ────────────────────────────────────────────────── */
function hideLoader() {
  const loader = $('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    initGSAP();
    initAnime();
  }, 400);
}

/* ─── CART EVENT LISTENERS ─────────────────────────────────── */
function initCart() {
  $('cartBtn').addEventListener('click', openCart);
  $('cartClose').addEventListener('click', closeCart);
  $('cartOverlay').addEventListener('click', closeCart);
  $('cartItems').addEventListener('click', e => {
    const id = e.target.closest('[data-remove]')?.dataset.remove;
    if (id) removeFromCart(id);
  });
  $('shareList')?.addEventListener('click', async () => {
    const url = window.GEEnquiry ? GEEnquiry.shareUrl() : location.origin + '/';
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link copied');
    } catch (err) {
      showToast(url);
    }
    window.GE?.track?.('share_click', { method: 'copy', item_id: cart.map(p => p.id).join(',') });
  });
  const dlg = $('productDialog');
  dlg?.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-close-detail]')) closeDetail();
    const add = e.target.closest('[data-detail-add]');
    if (add) { addToCart(add.dataset.detailAdd); closeDetail(); openCart(); }
  });
  dlg?.addEventListener('close', onDetailClosed);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDetail(); closeCart(); closeMobileMenu(); }
  });
}

/* ─── INIT ──────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', async () => {
  setVH();
  addEventListener('resize', setVH, { passive: true });

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reducedMotion && !isLowEnd) {
    const startStars = () => initStarfield();
    if ('requestIdleCallback' in window) requestIdleCallback(startStars, { timeout: 1500 });
    else setTimeout(startStars, 400);
  }
  initLenis();
  initMobileMenu();
  initNavScroll();
  initCart();

  try {
    const res = await fetch('src/data/products.json');
    if (!res.ok) throw new Error('catalog');
    PRODUCTS = await res.json();
  } catch (err) {
    PRODUCTS = [];
  }

  renderProducts();
  if (!PRODUCTS.length) {
    $('productsGrid').innerHTML = '<p class="section-sub">The collection could not be loaded. Please order on WhatsApp.</p>';
  }
  restoreEnquiry();
  renderIntentions();
  buildMarquee();
  initFilters();
  hideLoader();
});

function restoreEnquiry() {
  if (!PRODUCTS.length) return;
  const ids = window.GEEnquiry ? GEEnquiry.applyListParam() : [];
  cart = ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  updateCartUI();
  const params = new URLSearchParams(location.search);
  if (params.get('openList') === '1' && cart.length) openCart();
}
