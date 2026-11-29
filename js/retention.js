/* Consent banner, scroll depth, exit sheet, referral memory, offer dismiss.
   Exit intent: once per session and at most once every 7 days.
   Not on /privacy. Not triggered by a mobile scroll-up. */
(function (w) {
  var EU = /^(AT|BE|BG|HR|CY|CZ|DK|EE|FI|FR|DE|GR|HU|IE|IT|LV|LT|LU|MT|NL|PL|PT|RO|SK|SI|ES|SE|IS|LI|NO|GB|CH)$/;

  function track(name, params) {
    if (w.GE && w.GE.track) w.GE.track(name, params);
  }

  function europeVisitor() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return tz.indexOf('Europe/') === 0;
    } catch (e) {
      return false;
    }
  }

  function setConsent(value) {
    try {
      if (typeof w.gtag === 'function') w.gtag('consent', 'update', { analytics_storage: value });
      localStorage.setItem('ge_consent_analytics', value);
    } catch (e) { /* ignore */ }
  }

  function consentBar(force) {
    if (document.getElementById('consent-bar')) return;
    var chosen = null;
    try { chosen = localStorage.getItem('ge_consent_analytics'); } catch (e) { /* ignore */ }
    if (!force && chosen) return;
    if (!force && !europeVisitor()) return;
    var bar = document.createElement('div');
    bar.id = 'consent-bar';
    bar.className = 'consent-bar';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Privacy choices');
    bar.innerHTML =
      '<p>We use Google Analytics to see which bracelets people like. OK / No thanks.</p>' +
      '<div class="consent-actions">' +
        '<button type="button" data-consent="granted">OK</button>' +
        '<button type="button" data-consent="denied">No thanks</button>' +
      '</div>';
    bar.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-consent]');
      if (!btn) return;
      setConsent(btn.dataset.consent);
      bar.remove();
    });
    document.body.appendChild(bar);
  }

  function rememberRef() {
    try {
      var ref = new URLSearchParams(location.search).get('ref');
      if (!ref) return;
      ref = ref.replace(/[\r\n]+/g, ' ').replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, 40);
      if (ref) localStorage.setItem('ge_ref', ref);
    } catch (e) { /* ignore */ }
  }

  function offerDismiss() {
    var strip = document.getElementById('offer-strip');
    if (!strip) return;
    try {
      var until = Number(localStorage.getItem('ge_offer_until') || 0);
      if (until > Date.now()) { strip.remove(); return; }
    } catch (e) { /* ignore */ }
    var btn = strip.querySelector('[data-dismiss-offer]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      try {
        localStorage.setItem('ge_offer_until', String(Date.now() + 14 * 24 * 60 * 60 * 1000));
      } catch (e) { /* ignore */ }
      strip.remove();
    });
  }

  var depths = [25, 50, 75, 90];
  var seen = {};
  function onScroll() {
    var total = document.documentElement.scrollHeight - innerHeight;
    var pct = total <= 0 ? 100 : (scrollY / total) * 100;
    depths.forEach(function (mark) {
      if (!seen[mark] && pct >= mark) {
        seen[mark] = true;
        track('scroll_depth', { percent: mark });
      }
    });
  }

  function exitBlocked() {
    var type = document.body.dataset.pageType || '';
    if (type === 'privacy' || type === 'quiz') return true;
    if (document.body.dataset.quizActive === '1') return true;
    try {
      if (sessionStorage.getItem('ge_enquired') === '1') return true;
      if (sessionStorage.getItem('ge_exit_shown') === '1') return true;
      if (Number(localStorage.getItem('ge_exit_until') || 0) > Date.now()) return true;
    } catch (e) { return true; }
    var cart = document.getElementById('cartSidebar');
    if (cart && cart.classList.contains('open')) return true;
    return false;
  }

  function markExit() {
    try {
      sessionStorage.setItem('ge_exit_shown', '1');
      localStorage.setItem('ge_exit_until', String(Date.now() + 7 * 24 * 60 * 60 * 1000));
    } catch (e) { /* ignore */ }
  }

  var exitEl = null;
  var lastFocus = null;
  function closeExit() {
    if (!exitEl) return;
    exitEl.remove();
    exitEl = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openExit() {
    if (exitEl || exitBlocked()) return;
    markExit();
    lastFocus = document.activeElement;
    var phone = (w.GE_CONFIG && w.GE_CONFIG.phoneWa) || '917249625559';
    var text = encodeURIComponent("Hello Gem Essence! I'm not sure which stone to choose. Could you help me pick one?");
    exitEl = document.createElement('div');
    exitEl.className = 'exit-sheet';
    exitEl.setAttribute('role', 'dialog');
    exitEl.setAttribute('aria-modal', 'true');
    exitEl.setAttribute('aria-labelledby', 'exit-title');
    exitEl.innerHTML =
      '<div class="exit-card">' +
        '<button type="button" class="exit-x" aria-label="Close">✕</button>' +
        '<h2 id="exit-title">Not sure which stone is yours?</h2>' +
        '<p>🌙 Take the 60-second quiz, or ask us on WhatsApp.</p>' +
        '<div class="exit-actions">' +
          '<a class="btn-gold" href="/find-your-crystal?entry=exit_sheet" data-exit-click>Take the quiz</a>' +
          '<a class="btn-wa-order" data-source="exit" data-exit-click href="https://wa.me/' + phone + '?text=' + text + '">Ask on WhatsApp</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(exitEl);
    track('exit_offer_view', { variant: 'quiz' });
    var x = exitEl.querySelector('.exit-x');
    x.focus();
    exitEl.addEventListener('click', function (e) {
      if (e.target === exitEl || e.target.closest('.exit-x')) closeExit();
      if (e.target.closest('[data-exit-click]')) track('exit_offer_click', { variant: 'quiz' });
    });
    exitEl.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); closeExit(); }
      if (e.key !== 'Tab') return;
      var nodes = exitEl.querySelectorAll('button, a');
      if (!nodes.length) return;
      var first = nodes[0];
      var last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  function armExit() {
    var start = Date.now();
    var coarse = matchMedia('(pointer: coarse)').matches || matchMedia('(max-width: 700px)').matches;
    function scrolledEnough() {
      var total = document.documentElement.scrollHeight - innerHeight;
      var pct = total <= 0 ? 100 : (scrollY / total) * 100;
      return pct >= (coarse ? 60 : 40);
    }
    function ready() {
      var wait = coarse ? 45000 : 20000;
      return Date.now() - start >= wait && scrolledEnough();
    }
    if (!coarse && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      document.addEventListener('mouseout', function (e) {
        if (e.clientY > 8) return;
        if (e.relatedTarget || e.toElement) return;
        if (ready()) openExit();
      });
    }
    /* Mobile: time on page and scroll depth only. Never a scroll-up gesture. */
    if (coarse) {
      var timer = setInterval(function () {
        if (ready()) { openExit(); clearInterval(timer); }
      }, 2000);
    }
  }

  function wireExtras() {
    document.addEventListener('click', function (e) {
      var guide = e.target.closest && e.target.closest('[data-guide]');
      if (guide) track('guide_download', { guide: guide.dataset.guide });
      var review = e.target.closest && e.target.closest('[data-review-link]');
      if (review) track('review_link_click', {});
      var choice = e.target.closest && e.target.closest('[data-privacy-choices]');
      if (choice) { e.preventDefault(); consentBar(true); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && exitEl) closeExit();
    });
  }

  function boot() {
    rememberRef();
    consentBar(false);
    offerDismiss();
    wireExtras();
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    var type = document.body.dataset.pageType;
    if (type !== 'privacy' && type !== 'quiz') armExit();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
