/* Enquiry list persisted on this device. Stores ids only — never a price. */
(function (w) {
  var KEY = 'ge_enquiry_v1';

  function read() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.map(function (id) { return String(id); }).filter(Boolean);
    } catch (e) {
      return [];
    }
  }

  function write(ids) {
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) { /* private mode */ }
  }

  function listParam() {
    try {
      return new URLSearchParams(location.search).get('list') || '';
    } catch (e) {
      return '';
    }
  }

  var api = {
    ids: read,
    save: function (ids) { write(ids.slice()); },
    add: function (id) {
      var ids = read();
      if (ids.indexOf(id) === -1) ids.push(id);
      write(ids);
      return ids;
    },
    remove: function (id) {
      var ids = read().filter(function (x) { return x !== id; });
      write(ids);
      return ids;
    },
    /* A shared ?list= URL replaces the saved list. */
    applyListParam: function () {
      var raw = listParam();
      if (!raw) return read();
      var ids = raw.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      write(ids);
      return ids;
    },
    shareUrl: function () {
      var ids = read();
      var url = new URL(location.origin + '/');
      if (ids.length) url.searchParams.set('list', ids.join(','));
      return url.toString();
    }
  };

  w.GEEnquiry = api;
})(window);
