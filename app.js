/* ============================================================
   GEM ESSENCE — app.js
   UI/UX Pro Max | motion=8 | density=2 | variance=4
   Stack: HTML + CSS + Vanilla JS
   Libs: Lenis · GSAP + ScrollTrigger · Anime.js
   ============================================================ */

/* ─── PRODUCT DATA (25 stones) ─────────────────────────────── */
const PRODUCTS = [
  { id:'B01', name:'Amethyst Serenity',    stone:'Amethyst',        type:'Purple Quartz',      chakra:'Third Eye',       tags:['spiritual','healing','protection'], kw:'Calm · Sleep · Protection · Third Eye',        img:'https://gemessencebracelet.my.canva.site/gem-essence-bracelet/_assets/media/c013a85e49b1747db4e54045b28010ed.jpg', fb:'https://picsum.photos/seed/amethyst-gem/600/600',         desc:'Enhances spiritual awareness and intuition. Promotes calmness, improved sleep, and protection from negative energies.' },
  { id:'B02', name:'Carnelian Vitality',   stone:'Carnelian',       type:'Chalcedony',         chakra:'Sacral Chakra',   tags:['energy','healing'],                 kw:'Energy · Courage · Motivation · Fire',         img:'https://gemessencebracelet.my.canva.site/gem-essence-bracelet/_assets/media/b0d2c275e1f5827f8d1f1332ab18c784.jpg', fb:'https://picsum.photos/seed/carnelian-gem/600/600',        desc:'Bold stone igniting inner fire. Boosts energy, motivation, and connects you to your chakras.' },
  { id:'B03', name:'Rose Quartz Love',     stone:'Rose Quartz',     type:'Pink Crystal',       chakra:'Heart Chakra',    tags:['love','healing'],                   kw:'Love · Compassion · Peace · Self-Care',        img:'https://gemessencebracelet.my.canva.site/gem-essence-bracelet/_assets/media/d5e02261d0194f826815a230c05885aa.jpg', fb:'https://picsum.photos/seed/rosequartz-gem/600/600',       desc:'Promotes love, emotional healing, and self-confidence. A timeless symbol of compassion.' },
  { id:'B04', name:'Lapis Lazuli Insight', stone:'Lapis Lazuli',    type:'Metamorphic Rock',   chakra:'Third Eye',       tags:['spiritual','healing'],              kw:'Intuition · Wisdom · Creativity · Honesty',   img:'https://instagram.fbom19-5.fna.fbcdn.net/v/t51.82787-15/655316345_18132068500526556_6563945440933641172_n.jpg', fb:'https://gemessencebracelet.my.canva.site/gem-essence-bracelet/_assets/media/e6851fb0cfd98c41fb236e52170cb2cf.jpg', desc:'Third eye chakra activation. Enhances intuition, inner wisdom, and fosters creativity.' },
  { id:'B05', name:"Tiger's Eye Courage",  stone:"Tiger's Eye",     type:'Quartz',             chakra:'Solar Plexus',    tags:['energy','protection'],              kw:"Courage · Focus · Vitality · Strength",        img:'https://picsum.photos/seed/tigers-eye-gem/600/600',         fb:'https://picsum.photos/seed/tigers-eye-gem2/600/600',      desc:"A powerful stone of courage and motivation. Enhances focus, vitality, and personal power." },
  { id:'B06', name:'Obsidian Shield',      stone:'Obsidian',        type:'Volcanic Glass',     chakra:'Root Chakra',     tags:['protection','healing'],             kw:'Protection · Grounding · Stress Relief',       img:'https://picsum.photos/seed/obsidian-black-gem/600/600',    fb:'https://picsum.photos/seed/obsidian-black-gem2/600/600',  desc:'Forms a shield against negativity. Grounds your energy and draws out mental tension.' },
  { id:'B07', name:'Citrine Abundance',    stone:'Citrine',         type:'Yellow Quartz',      chakra:'Solar Plexus',    tags:['energy','spiritual'],               kw:'Wealth · Prosperity · Joy · Success',          img:'https://picsum.photos/seed/citrine-yellow-gem/600/600',    fb:'https://picsum.photos/seed/citrine-yellow-gem2/600/600',  desc:"The merchant's stone. Brings wealth, prosperity, joy, and enthusiasm." },
  { id:'B08', name:'Moonstone Intuition',  stone:'Moonstone',       type:'Feldspar',           chakra:'Crown Chakra',    tags:['spiritual','healing'],              kw:'New Beginnings · Intuition · Lunar Energy',    img:'https://picsum.photos/seed/moonstone-white-gem/600/600',   fb:'https://picsum.photos/seed/moonstone-gem2/600/600',       desc:'Stone of new beginnings. Promotes inner growth and soothes emotional instability.' },
  { id:'B09', name:'Jade Harmony',         stone:'Jade',            type:'Jadeite / Nephrite', chakra:'Heart Chakra',    tags:['love','healing'],                   kw:'Serenity · Wisdom · Luck · Love',              img:'https://picsum.photos/seed/jade-green-gem/600/600',        fb:'https://picsum.photos/seed/jade-green-gem2/600/600',      desc:'Symbol of serenity and purity. Signifies wisdom and increases love and luck.' },
  { id:'B10', name:'Clear Quartz Master',  stone:'Clear Quartz',    type:'Silicon Dioxide',    chakra:'All Chakras',     tags:['healing','spiritual'],              kw:'Amplification · Clarity · Master Healer',      img:'https://picsum.photos/seed/clearquartz-gem/600/600',       fb:'https://picsum.photos/seed/clearquartz-gem2/600/600',     desc:'The master healer. Amplifies energy and thought, absorbs and regulates all energy.' },
  { id:'B11', name:'Black Tourmaline',     stone:'Black Tourmaline',type:'Cyclosilicate',      chakra:'Root Chakra',     tags:['protection','healing'],             kw:'Grounding · EMF Shield · Calm · Stability',    img:'https://picsum.photos/seed/blacktourmaline-gem/600/600',   fb:'https://picsum.photos/seed/blacktourmaline-gem2/600/600', desc:'Strong protection against negative energy and EMF. Promotes grounding and calm.' },
  { id:'B12', name:'Amazonite Truth',      stone:'Amazonite',       type:'Feldspar Mineral',   chakra:'Heart / Throat',  tags:['love','healing'],                   kw:'Truth · Soothing · Confidence · Communication',img:'https://instagram.fbom19-5.fna.fbcdn.net/v/t51.82787-15/656087048_18115678750730871_8561607227653695335_n.jpg', fb:'https://picsum.photos/seed/amazonite-gem/600/600',        desc:'Boosts confidence and self-esteem. Stone of successful love — attracts prosperity.' },
  { id:'B13', name:'Sodalite Logic',       stone:'Sodalite',        type:'Tectosilicate',      chakra:'Third Eye',       tags:['spiritual','healing'],              kw:'Decision Making · Harmony · Intuition',        img:'https://instagram.fbom19-5.fna.fbcdn.net/v/t51.82787-15/652698858_17922123756275968_1279768044900191079_n.jpg', fb:'https://picsum.photos/seed/sodalite-gem/600/600',         desc:'Encourages rational thought and truth. Enhances decision-making and intuition.' },
  { id:'B14', name:'Malachite Transform',  stone:'Malachite',       type:'Carbonate',          chakra:'Heart Chakra',    tags:['protection','healing'],             kw:'Transformation · Protection · Growth',         img:'https://picsum.photos/seed/malachite-green-gem/600/600',   fb:'https://picsum.photos/seed/malachite-gem2/600/600',       desc:'Absorbs negative energies. A powerful transformation stone for growth.' },
  { id:'B15', name:'Garnet Passion',       stone:'Garnet',          type:'Nesosilicate',       chakra:'Root Chakra',     tags:['love','energy'],                    kw:'Passion · Vitality · Devotion · Grounding',    img:'https://picsum.photos/seed/garnet-red-gem/600/600',        fb:'https://picsum.photos/seed/garnet-red-gem2/600/600',      desc:'Revitalizes, purifies, and balances energy. Brings serenity or passion as needed.' },
  { id:'B16', name:'Labradorite Magic',    stone:'Labradorite',     type:'Feldspar',           chakra:'Crown / Third Eye',tags:['spiritual','protection'],           kw:'Magic · Transformation · Aura Protection',     img:'https://picsum.photos/seed/labradorite-gem/600/600',       fb:'https://picsum.photos/seed/labradorite-gem2/600/600',     desc:'Stone of transformation and magic. Clears, balances, and protects your aura.' },
  { id:'B17', name:'Aventurine Luck',      stone:'Aventurine',      type:'Quartz',             chakra:'Heart Chakra',    tags:['love','energy'],                    kw:'Luck · Opportunity · Creativity · Prosperity', img:'https://picsum.photos/seed/aventurine-green-gem/600/600',  fb:'https://picsum.photos/seed/aventurine-gem2/600/600',      desc:'The Stone of Opportunity — luckiest of all crystals. Attracts abundance.' },
  { id:'B18', name:'Aquamarine Serenity',  stone:'Aquamarine',      type:'Beryl',              chakra:'Throat Chakra',   tags:['healing','spiritual'],              kw:'Courage · Calm · Communication · Flow',        img:'https://picsum.photos/seed/aquamarine-blue-gem/600/600',   fb:'https://picsum.photos/seed/aquamarine-gem2/600/600',      desc:'Stone of courage with calming energies. Reduces stress and enhances communication.' },
  { id:'B19', name:'Hematite Focus',       stone:'Hematite',        type:'Iron Oxide',         chakra:'Root Chakra',     tags:['protection','energy'],              kw:'Grounding · Focus · Strength · Memory',        img:'https://picsum.photos/seed/hematite-grey-gem/600/600',     fb:'https://picsum.photos/seed/hematite-gem2/600/600',        desc:'Grounds and protects. Endows courage, strength, endurance, and clarity of thought.' },
  { id:'B20', name:'Fluorite Clarity',     stone:'Fluorite',        type:'Halide Mineral',     chakra:'Third Eye / Heart',tags:['healing','spiritual'],              kw:'Clarity · Balance · Cleansing · Harmony',      img:'https://picsum.photos/seed/fluorite-purple-gem/600/600',   fb:'https://picsum.photos/seed/fluorite-gem2/600/600',        desc:'Cleanses and stabilizes the aura. Absorbs and neutralizes negative energy.' },
  { id:'EX01',name:'Howlite Awakening',    stone:'Howlite',         type:'Borate Mineral',     chakra:'Crown Chakra',    tags:['spiritual','healing'],              kw:'Spiritual Awakening · Peace · Patience',       img:'https://instagram.fbom19-5.fna.fbcdn.net/v/t51.82787-15/656377581_18066210728653041_6031055414481888538_n.jpg', fb:'https://picsum.photos/seed/howlite-gem/600/600',          desc:'A spiritually awakening stone. Promotes deep peace, patience, and higher wisdom.' },
  { id:'EX02',name:'Selenite Purification',stone:'Selenite',        type:'Gypsum Crystal',     chakra:'Crown Chakra',    tags:['spiritual','healing'],              kw:'Purification · Clarity · Higher Self · Light', img:'https://instagram.fbom19-3.fna.fbcdn.net/v/t51.82787-15/656298983_18097044847953031_4104014521976635482_n.jpg', fb:'https://picsum.photos/seed/selenite-gem/600/600',         desc:'Aura purification and connection to the higher self. Brings divine clarity.' },
  { id:'EX03',name:'Hakik Sulemani Power', stone:'Hakik Sulemani',  type:'Banded Agate',       chakra:'Root / Sacral',   tags:['protection','energy'],              kw:'Confidence · Willpower · Creativity · Wealth', img:'https://instagram.fbom19-1.fna.fbcdn.net/v/t51.82787-15/658365068_18332636677217020_3180000303385330900_n.jpg', fb:'https://picsum.photos/seed/hakik-agate-gem/600/600',      desc:'Boosts confidence, attracts prosperity, and enhances willpower and creative mentality.' },
  { id:'EX04',name:'Yellow Calcite Joy',   stone:'Yellow Calcite',  type:'Calcium Carbonate',  chakra:'Solar Plexus',    tags:['energy','healing'],                 kw:'Joy · Manifestation · Good Energy · Balance',  img:'https://picsum.photos/seed/yellowcalcite-gem/600/600',     fb:'https://picsum.photos/seed/yellowcalcite-gem2/600/600',   desc:'Brings positive vibes and manifestation energy. Balances mind, body, and soul.' },
  { id:'EX05',name:'7 Chakra Balance',     stone:'7 Chakras',       type:'Mixed Gemstones',    chakra:'All Chakras',     tags:['spiritual','healing'],              kw:'Full Alignment · Aura Protection · Reiki',     img:'https://instagram.fbom19-6.fna.fbcdn.net/v/t51.82787-15/659489535_18246841396307006_4389394263879829017_n.jpg', fb:'https://picsum.photos/seed/7chakra-gem/600/600',          desc:'Complete chakra alignment in one bracelet — seven genuine stones from root to crown.' }
];

/* ─── ZODIAC DATA ──────────────────────────────────────────── */
const ZODIAC = [
  {sign:'Aries',       sym:'♈', dates:'Mar 21 – Apr 19', stone:'Carnelian',    id:'B02', glow:'rgba(224,112,64,.15)'},
  {sign:'Taurus',      sym:'♉', dates:'Apr 20 – May 20', stone:'Rose Quartz',  id:'B03', glow:'rgba(217,143,160,.15)'},
  {sign:'Gemini',      sym:'♊', dates:'May 21 – Jun 20', stone:'Citrine',      id:'B07', glow:'rgba(201,160,32,.15)'},
  {sign:'Cancer',      sym:'♋', dates:'Jun 21 – Jul 22', stone:'Moonstone',    id:'B08', glow:'rgba(176,184,216,.15)'},
  {sign:'Leo',         sym:'♌', dates:'Jul 23 – Aug 22', stone:"Tiger's Eye",  id:'B05', glow:'rgba(160,112,48,.15)'},
  {sign:'Virgo',       sym:'♍', dates:'Aug 23 – Sep 22', stone:'Amazonite',    id:'B12', glow:'rgba(74,144,144,.15)'},
  {sign:'Libra',       sym:'♎', dates:'Sep 23 – Oct 22', stone:'Lapis Lazuli', id:'B04', glow:'rgba(44,95,138,.15)'},
  {sign:'Scorpio',     sym:'♏', dates:'Oct 23 – Nov 21', stone:'Obsidian',     id:'B06', glow:'rgba(80,60,100,.15)'},
  {sign:'Sagittarius', sym:'♐', dates:'Nov 22 – Dec 21', stone:'Sodalite',     id:'B13', glow:'rgba(42,80,128,.15)'},
  {sign:'Capricorn',   sym:'♑', dates:'Dec 22 – Jan 19', stone:'Garnet',       id:'B15', glow:'rgba(138,32,32,.15)'},
  {sign:'Aquarius',    sym:'♒', dates:'Jan 20 – Feb 18', stone:'Aquamarine',   id:'B18', glow:'rgba(64,144,160,.15)'},
  {sign:'Pisces',      sym:'♓', dates:'Feb 19 – Mar 20', stone:'Amethyst',     id:'B01', glow:'rgba(123,94,167,.15)'}
];

/* ─── STATE & HELPERS ──────────────────────────────────────── */
let cart = [];
const $ = id => document.getElementById(id);
const WA = '917249625559';
const waLink = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;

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

  /* Debounced resize */
  let rz;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(rebuild, 200); }, { passive: true });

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
    <article class="product-card" data-id="${p.id}" data-tags="${p.tags.join(',')}" role="listitem">
      <div class="card-img-wrap">
        <img src="${p.img}" alt="${p.name} — ${p.stone} gemstone bracelet" loading="lazy" onerror="this.onerror=null;this.src='${p.fb}'">
        <div class="card-overlay" aria-hidden="true"></div>
        <span class="card-chakra">${p.chakra}</span>
        <button class="card-wa-btn" onclick="quickWA('${p.id}')" aria-label="Order ${p.name} via WhatsApp">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" style="fill:#fff;flex-shrink:0"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.554 4.122 1.523 5.853L0 24l6.335-1.523A11.953 11.953 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.013-1.376l-.36-.214-3.727.977.994-3.637-.234-.373A9.818 9.818 0 1 1 12 21.818z"/></svg>
          Order via WhatsApp
        </button>
      </div>
      <div class="card-body">
        <div class="card-stone-lbl">${p.stone} · ${p.type}</div>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-kw">${p.kw}</p>
        <div class="card-footer">
          <span class="card-price-info">DM for Price</span>
          <button class="card-cta" onclick="addToCart('${p.id}')" aria-label="Add ${p.name} to selection">Add to Cart</button>
        </div>
      </div>
    </article>
  `).join('');
}

/* ─── RENDER ZODIAC ────────────────────────────────────────── */
function renderZodiac() {
  $('zodiacGrid').innerHTML = ZODIAC.map(z => `
    <div class="zodiac-card" role="listitem" style="--stone-glow:${z.glow}"
         tabindex="0" aria-label="${z.sign} — recommended stone: ${z.stone}"
         onclick="scrollToStone('${z.id}')">
      <span class="z-sym" aria-hidden="true">${z.sym}</span>
      <div class="z-sign">${z.sign}</div>
      <div class="z-dates">${z.dates}</div>
      <div class="z-stone">✦ ${z.stone}</div>
    </div>
  `).join('');
  document.querySelectorAll('.zodiac-card').forEach(c => {
    c.addEventListener('keypress', e => { if (e.key==='Enter'||e.key===' ') c.click(); });
  });
}

/* ─── MARQUEE ──────────────────────────────────────────────── */
function buildMarquee() {
  const stones = PRODUCTS.map(p => p.stone);
  const track  = $('marqueeTrack');
  track.innerHTML = [...stones, ...stones].map(s =>
    `<div class="marquee-item"><div class="marquee-gem" aria-hidden="true"></div>${s}</div>`
  ).join('');
}

/* ─── FILTER ───────────────────────────────────────────────── */
function initFilters() {
  const tabs  = document.querySelectorAll('.filter-tab');
  const cards = () => document.querySelectorAll('.product-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const f = tab.dataset.filter;
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed','false'); });
      tab.classList.add('active'); tab.setAttribute('aria-pressed','true');

      /* Scroll active tab into view on mobile (tabs are horizontally scrollable) */
      if (isMobile) {
        tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }

      /* On mobile skip Anime.js transition — instant switch is faster on low-end */
      if (isMobile || typeof anime === 'undefined') {
        cards().forEach(c => c.classList.toggle('hidden', f !== 'all' && !c.dataset.tags.includes(f)));
        return;
      }

      anime({ targets: '.product-card', opacity: 0, translateY: 8, duration: 150, easing: 'easeOutQuad',
        complete() {
          cards().forEach(c => c.classList.toggle('hidden', f !== 'all' && !c.dataset.tags.includes(f)));
          anime({ targets: '.product-card:not(.hidden)', opacity: [0,1], translateY: [14,0],
            duration: 280, delay: anime.stagger(35), easing: 'easeOutQuad' });
        }
      });
    });
  });
}

/* ─── CART ─────────────────────────────────────────────────── */
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  if (cart.find(x => x.id === id)) { showToast(`${p.stone} already in selection`); return; }
  cart.push(p);
  updateCartUI();
  showToast(`✦ ${p.name} added`);
  if (typeof anime !== 'undefined')
    anime({ targets:'#cartBadge', scale:[1,1.45,1], duration:380, easing:'easeOutElastic(1,.4)' });
}

function removeFromCart(id) {
  cart = cart.filter(x => x.id !== id);
  updateCartUI();
}

function updateCartUI() {
  const badge = $('cartBadge'), items = $('cartItems'), waBtn = $('waOrderBtn');
  badge.textContent = cart.length;
  badge.classList.toggle('visible', cart.length > 0);

  if (!cart.length) {
    items.innerHTML = '<div class="cart-empty"><span>💎</span>Your selection is empty.<br>Browse our collection and add your stones.</div>';
    waBtn.href = '#';
    return;
  }
  items.innerHTML = cart.map(p => `
    <div class="cart-item">
      <img class="ci-img" src="${p.img}" alt="${p.name}" onerror="this.src='${p.fb}'">
      <div class="ci-info">
        <div class="ci-stone">${p.stone}</div>
        <div class="ci-name">${p.name}</div>
      </div>
      <button class="ci-remove" onclick="removeFromCart('${p.id}')" aria-label="Remove ${p.name}">✕</button>
    </div>
  `).join('');

  const list = cart.map(p => `• ${p.name} (${p.stone})`).join('\n');
  waBtn.href = waLink(`Hello Gem Essence! 🙏\n\nI'd like to order:\n\n${list}\n\nPlease share price and availability. Interested in COD. Thank you!`);
}

function openCart()  {
  $('cartSidebar').classList.add('open');
  $('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
  lenis?.stop();
}
function closeCart() {
  $('cartSidebar').classList.remove('open');
  $('cartOverlay').classList.remove('open');
  document.body.style.overflow = '';
  lenis?.start();
}

/* ─── QUICK WA ORDER ───────────────────────────────────────── */
function quickWA(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  window.open(waLink(`Hello Gem Essence! 🙏\n\nI'm interested in the *${p.name}* (${p.stone}).\n\nPlease share price and availability. Thank you!`), '_blank', 'noopener');
}

/* ─── ZODIAC SCROLL ────────────────────────────────────────── */
function scrollToStone(id) {
  document.querySelector('[data-filter="all"]')?.click();
  setTimeout(() => {
    const card = document.querySelector(`[data-id="${id}"]`);
    card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 420);
}

/* ─── MOBILE MENU ──────────────────────────────────────────── */
function closeMobileMenu() {
  $('mobileMenu').classList.remove('open');
  $('hamburger').classList.remove('open');
  $('hamburger').setAttribute('aria-expanded','false');
  document.body.style.overflow = '';
  lenis?.start();
}
function initMobileMenu() {
  $('hamburger').addEventListener('click', () => {
    const open = $('mobileMenu').classList.toggle('open');
    $('hamburger').classList.toggle('open', open);
    $('hamburger').setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
    open ? lenis?.stop() : lenis?.start();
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

  /* Parallax on hero image — disable on mobile (causes jitter + wasted GPU) */
  if (!isMobile) {
    gsap.to('.hero-img-inner img', { yPercent:10, ease:'none',
      scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:1.5 }
    });
  }

  /* Gold divider gem spin */
  gsap.to('.gd-gem', { rotate:360, duration: isMobile ? 8 : 5, repeat:-1, ease:'none' });
}

/* ─── ANIME.JS ──────────────────────────────────────────────── */
function initAnime() {
  if (typeof anime === 'undefined') return;

  /* Counter for "25+" stat */
  const counterEl = document.querySelector('[data-count]');
  if (counterEl) {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; obs.disconnect();
      anime({ targets:{v:0}, v:parseInt(counterEl.dataset.count), round:1,
        duration:1800, easing:'easeOutExpo',
        update(a) { counterEl.textContent = Math.round(a.animations[0].currentValue) + '+'; }
      });
    }, { threshold:.5 });
    obs.observe(counterEl);
  }
}

/* ─── LOADER ────────────────────────────────────────────────── */
function hideLoader() {
  const loader = $('loader');
  const go = () => { setTimeout(() => { loader.classList.add('hidden'); initGSAP(); initAnime(); }, 550); };
  document.readyState === 'complete' ? go() : addEventListener('load', go);
}

/* ─── CART EVENT LISTENERS ─────────────────────────────────── */
function initCart() {
  $('cartBtn').addEventListener('click', openCart);
  $('cartClose').addEventListener('click', closeCart);
  $('cartOverlay').addEventListener('click', closeCart);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCart(); closeMobileMenu(); } });
  updateCartUI();
}

/* ─── INIT ──────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  /* VH fix must run before anything measures viewport */
  setVH();
  addEventListener('resize', setVH, { passive: true });

  initStarfield();
  initLenis();
  renderProducts();
  renderZodiac();
  buildMarquee();
  initFilters();
  initMobileMenu();
  initNavScroll();
  initCart();
  hideLoader();
});
