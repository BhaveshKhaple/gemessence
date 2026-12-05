/* GA4 helpers. Never send price, value, or currency. */
(function (w) {
  var BLOCKED = { price: 1, value: 1, currency: 1 };

  function clean(params) {
    var out = {};
    if (!params) return out;
    Object.keys(params).forEach(function (key) {
      if (BLOCKED[key]) return;
      var val = params[key];
      if (val && typeof val === 'object') {
        out[key] = JSON.parse(JSON.stringify(val));
        return;
      }
      out[key] = val;
    });
    out.page_type = (document.body && document.body.dataset.pageType) || 'home';
    return out;
  }

  function track(name, params) {
    try {
      if (typeof w.gtag === 'function') w.gtag('event', name, clean(params));
    } catch (e) { /* analytics must never break the page */ }
  }

  function itemCount(items) {
    if (!items) return 0;
    return String(items).split(',').filter(Boolean).length;
  }

  function onClick(e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.href || '';
    var src = a.dataset.source || (a.closest('[data-source]') && a.closest('[data-source]').dataset.source) || 'other';
    var items = a.dataset.items || '';
    if (href.indexOf('wa.me/') !== -1) {
      if (href.indexOf('917249625559') !== -1) {
        try {
          var ref = localStorage.getItem('ge_ref');
          if (ref) {
            var url = new URL(href);
            var text = url.searchParams.get('text') || '';
            if (text.indexOf('Referred by:') === -1) {
              url.searchParams.set('text', (text ? text + '\n' : '') + 'Referred by: ' + ref);
              a.href = url.toString();
            }
          }
        } catch (err) { /* ignore */ }
      }
      track('enquiry_whatsapp', { source: src, item_ids: items, item_count: itemCount(items) });
      try { sessionStorage.setItem('ge_enquired', '1'); } catch (err) { /* ignore */ }
    } else if (a.hasAttribute('data-catalog-download')) {
      track('catalog_download', { source: src });
    } else if (/instagram\.com|ig\.me/.test(href)) {
      track('enquiry_instagram', { source: src, item_ids: items });
      try { sessionStorage.setItem('ge_enquired', '1'); } catch (err) { /* ignore */ }
    }
  }

  document.addEventListener('click', onClick, true);

  w.GE = w.GE || {};
  w.GE.track = track;
})(window);
