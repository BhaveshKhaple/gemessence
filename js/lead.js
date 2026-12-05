/* Lead form → Google Apps Script. Content-Type text/plain avoids a CORS preflight.
   PLACEHOLDER: set GE_CONFIG.leadEndpoint in js/site-config.js */
(function (w) {
  function configured() {
    var url = (w.GE_CONFIG && w.GE_CONFIG.leadEndpoint) || '';
    return /^https:\/\/script\.google\.com\//.test(url);
  }

  function payloadFrom(form, extra) {
    var data = new FormData(form);
    var body = {
      name: String(data.get('name') || '').trim(),
      phone: String(data.get('phone') || '').trim(),
      email: String(data.get('email') || '').trim(),
      website: String(data.get('website') || '').trim(),
      consent_result: data.get('consent_result') === 'on' || data.get('consent_result') === 'yes',
      consent_marketing: data.get('consent_marketing') === 'on' || data.get('consent_marketing') === 'yes',
      notice_version: (w.GE_CONFIG && w.GE_CONFIG.noticeVersion) || '2026-11-v1',
      source: extra.source || '',
      result: extra.result || '',
      channel: extra.channel || 'email',
      page: location.pathname
    };
    return body;
  }

  function submit(form, extra) {
    extra = extra || {};
    var body = payloadFrom(form, extra);
    if (body.website) return Promise.resolve({ ok: true, honeypot: true, payload: body });
    if (!body.consent_result) return Promise.resolve({ ok: false, reason: 'consent', payload: body });
    if ((extra.channel || 'email') === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
      return Promise.resolve({ ok: false, reason: 'email', payload: body });
    }
    if (!configured()) return Promise.resolve({ ok: false, reason: 'unconfigured', payload: body });
    return fetch(w.GE_CONFIG.leadEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    }).then(function (res) {
      return res.json().catch(function () { return { ok: res.ok }; });
    }).then(function (json) {
      json.payload = body;
      return json;
    }).catch(function () {
      return { ok: false, reason: 'network', payload: body };
    });
  }

  w.GELead = { submit: submit, configured: configured, payloadFrom: payloadFrom };
})(window);
