/* Small behaviour for generated pages: enquiry list, product view, print, chips.
   No GSAP, Lenis, or starfield. */
(function (w) {
  function track(name, params) {
    if (w.GE && w.GE.track) w.GE.track(name, params);
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2500);
  }

  function boot() {
    var id = document.body.dataset.productId;
    if (id) {
      var item = {
        item_id: id,
        item_name: document.body.dataset.productName || id,
        item_category: document.body.dataset.productCategory || ''
      };
      track('view_item', { items: [item] });
      track('product_view', { item_id: item.item_id, item_name: item.item_name, item_category: item.item_category });
    }

    document.addEventListener('click', function (e) {
      var add = e.target.closest && e.target.closest('[data-add-enquiry]');
      if (add && w.GEEnquiry) {
        var pid = add.dataset.addEnquiry;
        var ids = w.GEEnquiry.add(pid);
        toast('Saved on this device. Your list (' + ids.length + ') is on the home page.');
        track('add_to_wishlist', {
          items: [{ item_id: pid, item_name: add.dataset.itemName || pid, item_category: add.dataset.itemCategory || '' }],
          list_size: ids.length
        });
        var note = document.getElementById('list-note');
        if (note) note.textContent = 'Your list (' + ids.length + ') is saved on this device.';
      }
      var chip = e.target.closest && e.target.closest('[data-chip]');
      if (chip) {
        var f = chip.dataset.chip;
        document.querySelectorAll('[data-chip]').forEach(function (c) {
          c.classList.toggle('active', c === chip);
          c.setAttribute('aria-pressed', c === chip ? 'true' : 'false');
        });
        var shown = 0;
        document.querySelectorAll('[data-tags]').forEach(function (card) {
          var on = f === 'all' || card.dataset.tags.split(',').indexOf(f) !== -1;
          card.hidden = !on;
          if (on) shown += 1;
        });
        track('filter_use', { filter: f, results: shown });
      }
    });

    var printBtn = document.querySelector('[data-print]');
    if (printBtn) printBtn.addEventListener('click', function () { w.print(); });

    var burger = document.getElementById('menuBtn');
    var siteNav = document.getElementById('siteNav');
    if (burger && siteNav) {
      burger.addEventListener('click', function () {
        var open = siteNav.classList.toggle('open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      siteNav.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
          siteNav.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    if (w.GEEnquiry) {
      var ids = w.GEEnquiry.ids();
      var note = document.getElementById('list-note');
      if (note && ids.length) note.textContent = 'Your list (' + ids.length + ') is saved on this device.';
    }

    document.querySelectorAll('[data-wa-optin]').forEach(function (box) {
      var link = document.querySelector(box.dataset.waOptin);
      if (!link) return;
      var base = link.dataset.text || '';
      var extra = link.dataset.textOpt || '';
      function apply() {
        var phone = (w.GE_CONFIG && w.GE_CONFIG.phoneWa) || '917249625559';
        var text = base + (box.checked && extra ? '\n' + extra : '');
        link.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
      }
      box.addEventListener('change', apply);
      apply();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
