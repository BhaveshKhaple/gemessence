/* Find Your Crystal — 5 questions. Result is shown before any contact ask.
   Weights: ties break on question 1. No prices. */
(function (w) {
  var QUESTIONS = [
    {
      id: 'q1',
      text: 'What do you want more of right now?',
      options: [
        { id: 'calm', label: 'Calm & peace of mind', points: { chrysocolla: 3, amethyst: 2, howlite: 2, sodalite: 1 } },
        { id: 'confidence', label: 'Confidence & energy', points: { carnelian: 2, 'tigers-eye': 2, 'yellow-calcite': 1 } },
        { id: 'growth', label: 'Growth, money & luck', points: { 'green-aventurine': 3, pyrite: 2, amazonite: 2, 'tigers-eye': 1 } },
        { id: 'protection', label: 'Protection from negativity', points: { 'black-agate': 2, 'tigers-eye': 1, selenite: 1 } },
        { id: 'clarity', label: 'Spiritual clarity', points: { 'clear-quartz': 3, selenite: 2, amethyst: 1, 'lapis-lazuli': 1 } },
        { id: 'balance', label: 'Overall balance', points: { 'seven-chakra': 3, 'rainbow-moonstone': 3, moonstone: 2 } }
      ]
    },
    {
      id: 'q2',
      text: 'Most days, you feel…',
      options: [
        { id: 'restless', label: 'Overthinking / restless', points: { amethyst: 2, howlite: 2, chrysocolla: 1 } },
        { id: 'low', label: 'Low on motivation', points: { carnelian: 2, 'yellow-calcite': 2 } },
        { id: 'scattered', label: 'Scattered, hard to focus', points: { sodalite: 2, 'tigers-eye': 2 } },
        { id: 'drained', label: 'Drained by people around me', points: { 'black-agate': 2, selenite: 2 } },
        { id: 'levelup', label: 'Pretty good, want to level up', points: { pyrite: 1, 'green-aventurine': 1, 'lapis-lazuli': 1 } }
      ]
    },
    {
      id: 'q3',
      text: 'Which part of life needs it most?',
      options: [
        { id: 'work', label: 'Work / business', points: { pyrite: 2, 'green-aventurine': 1, 'tigers-eye': 1 } },
        { id: 'studies', label: 'Studies / exams', points: { sodalite: 2, 'lapis-lazuli': 1, 'yellow-calcite': 1 } },
        { id: 'relationships', label: 'Relationships & expressing myself', points: { 'rose-quartz': 2, rhodonite: 2, 'lapis-lazuli': 2, turquoise: 1, amazonite: 1 } },
        { id: 'rest', label: 'Rest & sleep routine', points: { amethyst: 2, howlite: 1 } },
        { id: 'inner', label: 'Inner balance & meditation', points: { moonstone: 3, 'seven-chakra': 2, 'rainbow-moonstone': 1, 'clear-quartz': 1, selenite: 1 } }
      ]
    },
    {
      id: 'q4',
      text: 'Which colour are you drawn to?',
      options: [
        { id: 'gold', label: 'Gold', points: { pyrite: 1, 'tigers-eye': 1, 'yellow-calcite': 1 } },
        { id: 'purple', label: 'Purple', points: { amethyst: 1 } },
        { id: 'blue', label: 'Deep blue', points: { 'lapis-lazuli': 1, sodalite: 1, turquoise: 1 } },
        { id: 'white', label: 'White', points: { howlite: 1, selenite: 1, 'clear-quartz': 1, moonstone: 1, 'rainbow-moonstone': 1 } },
        { id: 'green', label: 'Sea green', points: { amazonite: 1, turquoise: 1, chrysocolla: 1, 'green-aventurine': 1 } },
        { id: 'orange', label: 'Orange-red', points: { carnelian: 1 } },
        { id: 'blush', label: 'Blush pink', points: { 'rose-quartz': 2, rhodonite: 1 } },
        { id: 'black', label: 'Black', points: { 'black-agate': 1 } },
        { id: 'all', label: 'All the colours', points: { 'seven-chakra': 1, 'rainbow-moonstone': 1 } }
      ]
    },
    {
      id: 'q5',
      text: 'Who is this for?',
      options: [
        { id: 'me', label: 'Me', points: {} },
        { id: 'gift', label: 'A gift', points: {} }
      ]
    }
  ];

  var LINES = {
    amethyst: 'Amethyst is associated with quiet reflection and intuition. Wear it as a reminder to make time for yourself.',
    howlite: 'Howlite is associated with patience and a peaceful mindset.',
    sodalite: 'Sodalite is associated with openness and honest conversation.',
    carnelian: 'Carnelian is associated with creativity, motivation and courage.',
    'tigers-eye': 'Tiger Eye is associated with confidence, courage and leadership.',
    'yellow-calcite': 'This Calcite design can serve as a personal reminder to look for the good in everyday moments.',
    pyrite: 'Pyrite is traditionally associated with abundance and drive.',
    amazonite: 'Amazonite is traditionally associated with luck, abundance and calm.',
    'black-agate': 'Sulemani Hakik is worn as a symbol of grounding, strength and protection.',
    selenite: 'Selenite is traditionally associated with spiritual cleansing and clarity.',
    'lapis-lazuli': 'Lapis Lazuli is associated with truth and self-expression.',
    'seven-chakra': 'The 7 chakra bracelet brings seven colours together as symbols of balance and alignment.',
    'rose-quartz': 'Rose Quartz symbolizes affection and self-kindness.',
    'clear-quartz': 'Clear Quartz is associated with clarity and a positive outlook.',
    rhodonite: 'Rhodonite is associated with compassion and understanding.',
    turquoise: 'Turquoise represents trust and harmony in the couple collection.',
    'green-aventurine': 'Green Aventurine is associated with growth and new opportunities.',
    moonstone: 'Moonstone is associated with new beginnings and balance.',
    'rainbow-moonstone': 'Rainbow Moonstone represents connection and mutual understanding.',
    chrysocolla: 'Chrysocolla represents calm communication and mutual understanding.'
  };

  var NAMES = {
    amethyst: 'Amethyst',
    howlite: 'Howlite',
    sodalite: 'Sodalite',
    carnelian: 'Carnelian',
    'tigers-eye': "Tiger's Eye",
    'yellow-calcite': 'Yellow Calcite',
    pyrite: 'Pyrite',
    amazonite: 'Amazonite',
    'black-agate': 'Black Agate',
    selenite: 'Selenite',
    'lapis-lazuli': 'Lapis Lazuli',
    'seven-chakra': '7 Chakra',
    'rose-quartz': 'Rose Quartz',
    'clear-quartz': 'Clear Quartz',
    rhodonite: 'Rhodonite',
    turquoise: 'Turquoise',
    'green-aventurine': 'Green Aventurine',
    moonstone: 'Moonstone',
    'rainbow-moonstone': 'Rainbow Moonstone',
    chrysocolla: 'Chrysocolla'
  };

  var availableProducts = [];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function entryOf(mount) {
    try {
      var q = new URLSearchParams(location.search).get('entry');
      if (q) return q;
    } catch (e) { /* ignore */ }
    return (mount && mount.dataset.quizEntry) || 'page';
  }

  function rank(scores, q1) {
    return availableProducts.map(function (p) { return p.id; }).sort(function (a, b) {
      var d = (scores[b] || 0) - (scores[a] || 0);
      if (d) return d;
      return (q1[b] || 0) - (q1[a] || 0);
    });
  }

  function mountQuiz(mount) {
    if (!mount || mount.dataset.ready) return;
    mount.dataset.ready = '1';
    var entry = entryOf(mount);
    var step = -1;
    var answers = [];
    var scores = {};
    var q1scores = {};
    var started = false;

    function addPoints(points, intoQ1) {
      Object.keys(points).forEach(function (id) {
        scores[id] = (scores[id] || 0) + points[id];
        if (intoQ1) q1scores[id] = (q1scores[id] || 0) + points[id];
      });
    }

    function renderStart() {
      mount.innerHTML =
        '<div class="quiz-card">' +
          '<button type="button" class="btn-gold quiz-start">Start the quiz →</button>' +
        '</div>';
      mount.querySelector('.quiz-start').addEventListener('click', function () {
        step = 0;
        renderStep();
      });
    }

    function renderStep() {
      var q = QUESTIONS[step];
      var dots = QUESTIONS.map(function (_, i) {
        return '<span class="quiz-dot' + (i === step ? ' on' : i < step ? ' done' : '') + '"></span>';
      }).join('');
      mount.innerHTML =
        '<div class="quiz-card">' +
          '<div class="quiz-dots" aria-hidden="true">' + dots + '</div>' +
          '<p class="quiz-progress">Question ' + (step + 1) + ' of ' + QUESTIONS.length + '</p>' +
          '<h3 class="quiz-q" id="quiz-q" tabindex="-1">' + esc(q.text) + '</h3>' +
          '<div class="quiz-options" role="group" aria-labelledby="quiz-q">' +
            q.options.map(function (o) {
              return '<button type="button" class="quiz-option" data-answer="' + esc(o.id) + '">' + esc(o.label) + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
      var heading = mount.querySelector('#quiz-q');
      if (heading) heading.focus();
      mount.querySelectorAll('.quiz-option').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var opt = q.options.filter(function (o) { return o.id === btn.dataset.answer; })[0];
          answers[step] = opt;
          addPoints(opt.points, step === 0);
          if (!started) {
            started = true;
            document.body.dataset.quizActive = '1';
            if (w.GE) w.GE.track('quiz_start', { entry: entry });
          }
          if (w.GE) w.GE.track('quiz_step', { step: step + 1, answer_id: q.id + '_' + opt.id });
          step += 1;
          if (step >= QUESTIONS.length) renderResult();
          else renderStep();
        });
      });
    }

    function waText(top, alts, gift) {
      var cfg = w.GE_CONFIG || {};
      var perk = cfg.firstOrderPerk || 'Gift wrapping available';
      var code = cfg.firstOrderCode || 'FIRST CRYSTAL';
      var who = gift ? 'Their crystal is' : 'My Find-Your-Crystal result is';
      var q1 = answers[0] ? answers[0].label : '';
      var lines = [
        'Hi Gem Essence! ' + who + ' ✨ ' + NAMES[top] + ' ✨ (also: ' + alts.map(function (id) { return NAMES[id]; }).join(', ') + ').',
        'My intention: ' + q1 + '.',
        'Can you tell me about availability?',
        perk + '. ' + code + '.'
      ];
      var box = mount.querySelector('[name="consent_marketing_wa"]');
      if (box && box.checked) {
        lines.push("I'm happy to receive occasional Gem Essence updates here. I can reply STOP anytime.");
      }
      return lines.join('\n');
    }

    function renderResult() {
      var intention = answers[0] && answers[0].id;
      var eligible = availableProducts.filter(function (p) {
        return Array.isArray(p.quizIntentions) && p.quizIntentions.indexOf(intention) !== -1;
      }).map(function (p) { return p.id; });
      var ordered = rank(scores, q1scores).filter(function (id) { return eligible.indexOf(id) !== -1; });
      if (!ordered.length) {
        mount.innerHTML = '<div class="quiz-card quiz-result"><h3>No bracelet matches this intention right now</h3><p>Explore the available collection or ask us on WhatsApp for help.</p><a class="btn-gold" href="/bracelets">Browse bracelets →</a><button type="button" class="btn-outline" data-retake>Retake</button></div>';
        mount.querySelector('[data-retake]').addEventListener('click', function () { step = -1; answers = []; scores = {}; q1scores = {}; started = false; renderStart(); });
        if (w.GE) w.GE.track('quiz_complete', { result_stone: 'none', alt_stones: '' });
        return;
      }
      var top = ordered[0];
      var alts = ordered.slice(1, 3);
      var gift = answers[4] && answers[4].id === 'gift';
      var q1 = answers[0] ? answers[0].label : '';
      var q2 = answers[1] ? answers[1].label : '';
      var heading = gift ? 'Their crystal is ' + NAMES[top] : 'Your crystal: ' + NAMES[top];
      var cfg = w.GE_CONFIG || {};
      var phone = cfg.phoneWa || '917249625559';
      if (w.GE) w.GE.track('quiz_complete', { result_stone: top, alt_stones: alts.join(',') });

      mount.innerHTML =
        '<div class="quiz-card quiz-result">' +
          '<p class="section-label">Your match</p>' +
          '<h3 class="quiz-result-title">' + esc(heading) + ' ✨</h3>' +
          '<p>' + esc(LINES[top] || '') + '</p>' +
          '<p><strong>Why it matched you:</strong> you\'re looking for ' + esc(q1) + ', and you often feel ' + esc(q2) + '.</p>' +
          (alts.length ? '<p>Also aligned with you: ' + alts.map(function (id) { return '<a href="/bracelets/' + esc(id) + '">' + esc(NAMES[id]) + '</a>'; }).join(' · ') + '</p>' : '') +
          '<p class="quiz-perk">' + esc(cfg.firstOrderPerk || 'Gift wrapping available') + '. Mention ' + esc(cfg.firstOrderCode || 'FIRST CRYSTAL') + ' on WhatsApp.</p>' +
          '<label class="check"><input type="checkbox" name="consent_marketing_wa"> I\'m happy to receive occasional Gem Essence updates on WhatsApp. I can reply STOP anytime.</label>' +
          '<div class="quiz-actions">' +
            '<a class="btn-wa-order" data-source="quiz_result" data-items="' + esc(top) + '" target="_blank" rel="noopener" href="https://wa.me/' + phone + '">Send my result on WhatsApp</a>' +
            '<a class="btn-gold" href="/bracelets/' + top + '">View the ' + esc(NAMES[top]) + ' bracelet →</a>' +
            '<button type="button" class="btn-outline" data-email>Email it to me</button>' +
            '<button type="button" class="btn-outline" data-retake>Retake</button>' +
            '<button type="button" class="btn-outline" data-share>Share quiz with a friend</button>' +
          '</div>' +
          '<form class="lead-form" hidden novalidate>' +
            '<p class="lead-prompt">Want your result and a care note for ' + esc(NAMES[top]) + ' in your inbox?</p>' +
            '<label>Name <input name="name" type="text" autocomplete="name"></label>' +
            '<label>Email <input name="email" type="email" autocomplete="email" inputmode="email" required></label>' +
            '<label>WhatsApp number <input name="phone" type="tel" inputmode="tel" autocomplete="tel"></label>' +
            '<div class="notice">' +
              '<p><strong>What we collect:</strong> your name, WhatsApp number and/or email, and your quiz answers.</p>' +
              '<p><strong>Why:</strong> to send you your crystal result or guide. With your separate OK below, we\'ll also send occasional Gem Essence updates (new stones, full-moon recharge reminders, offers).</p>' +
              '<p><strong>Your control:</strong> reply <strong>STOP</strong> on WhatsApp or tap "unsubscribe" in any email to stop updates anytime. To see, correct or delete your data, email gemessencebracelet@gmail.com. More in our <a href="/privacy">Privacy notice</a>. You can also complain to the Data Protection Board of India.</p>' +
            '</div>' +
            '<label class="check"><input type="checkbox" name="consent_result"> Send me my result / guide on WhatsApp or email.</label>' +
            '<label class="check"><input type="checkbox" name="consent_marketing"> Yes, I\'d like occasional updates from Gem Essence on WhatsApp/email.</label>' +
            '<input type="hidden" name="notice_version" value="' + esc((cfg.noticeVersion || '2026-11-v1')) + '">' +
            '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
            '<button type="submit" class="btn-gold">Email my result</button>' +
            '<p class="form-status" role="status"></p>' +
          '</form>' +
          '<p class="quiz-note">Crystal meanings reflect traditional symbolism and personal intentions.</p>' +
          '<label class="share-name">Your first name, for the referral link <input name="refname" type="text" maxlength="40" autocomplete="given-name"></label>' +
        '</div>';

      var wa = mount.querySelector('.btn-wa-order');
      function refreshWa() {
        var text = waText(top, alts, gift);
        wa.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
      }
      refreshWa();
      mount.querySelector('[name="consent_marketing_wa"]').addEventListener('change', refreshWa);
      wa.addEventListener('click', function () {
        if (w.GE) w.GE.track('generate_lead', { lead_source: 'quiz', channel: 'whatsapp' });
      });

      mount.querySelector('[data-retake]').addEventListener('click', function () {
        step = -1;
        answers = [];
        scores = {};
        q1scores = {};
        started = false;
        delete document.body.dataset.quizActive;
        renderStart();
      });

      mount.querySelector('[data-email]').addEventListener('click', function () {
        var form = mount.querySelector('.lead-form');
        form.hidden = false;
        var first = form.querySelector('input[name="name"]');
        if (first) first.focus();
      });

      mount.querySelector('[data-share]').addEventListener('click', function () {
        var name = (mount.querySelector('[name="refname"]').value || '').trim().slice(0, 40);
        var ref = encodeURIComponent(name);
        var link = 'https://gemessence.online/find-your-crystal' + (ref ? '?ref=' + ref : '');
        var text = 'I found my crystal at Gem Essence. Take the 60-sec quiz: ' + link;
        w.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank', 'noopener');
        if (w.GE) w.GE.track('share_click', { method: 'whatsapp', item_id: top });
      });

      var form = mount.querySelector('.lead-form');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var status = form.querySelector('.form-status');
        if (!w.GELead) return;
        w.GELead.submit(form, { source: 'quiz', result: top, channel: 'email' }).then(function (res) {
          if (res.reason === 'consent') {
            status.textContent = 'Tick “Send me my result” to receive it. The updates box is optional.';
            return;
          }
          if (res.reason === 'email') {
            status.textContent = 'Enter a valid email address, or send the result on WhatsApp.';
            return;
          }
          if (res.honeypot) { status.textContent = 'Sent.'; return; }
          if (res.reason === 'unconfigured') {
            status.textContent = "Email isn't available yet. Tap Send my result on WhatsApp and we'll reply there.";
            return;
          }
          if (!res.ok) {
            status.textContent = 'That did not send. Please use WhatsApp and we will reply there.';
            return;
          }
          status.textContent = 'Sent! Check your inbox (and Promotions). Want to talk it through? We\'re on WhatsApp.';
          if (w.GE) {
            w.GE.track('generate_lead', { lead_source: 'quiz', channel: 'email' });
            w.GE.track('lead_submit', { lead_source: 'quiz', channel: 'email' });
          }
        });
      });
    }

    renderStart();
  }

  function boot() {
    var mounts = document.querySelectorAll('[data-quiz]');
    if (!mounts.length) return;
    fetch('/src/data/products.json', {cache: 'no-store'}).then(function (response) {
      if (!response.ok) throw new Error('Catalog unavailable');
      return response.json();
    }).then(function (products) {
      availableProducts = products.filter(function (p) { return p && p.id && p.name; });
      availableProducts.forEach(function (p) {
        NAMES[p.id] = p.name.replace(/ Bracelet$/i, '');
        LINES[p.id] = p.meaning || p.description || LINES[p.id] || '';
      });
      mounts.forEach(mountQuiz);
    }).catch(function () {
      mounts.forEach(function (mount) { mount.innerHTML = '<p>The quiz is temporarily unavailable. <a href="/bracelets">Browse bracelets</a> or try again shortly.</p>'; });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
