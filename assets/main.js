/* アンニエン — 表示アニメーション、メニュー、一日のタブ、数字のカウント、申し込みフォーム */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 表示アニメーション ---------- */
  var items = $$('[data-anim]');
  function show(el) {
    if (el.classList.contains('is-in')) return;
    el.classList.add('is-in');
    if (el.querySelector('[data-count]')) countUp(el);
  }

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(show);
  } else {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        items.forEach(function (el) {
          var kind = el.getAttribute('data-anim');
          if (kind === 'nav' || kind === 'hero') show(el);
        });
      });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    items.forEach(function (el) { if (el.getAttribute('data-anim') === 'reveal') io.observe(el); });
    window.addEventListener('load', function () {
      setTimeout(function () {
        items.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) show(el);
        });
      }, 1500);
    });
  }

  /* ---------- 数字のカウントアップ ---------- */
  function countUp(scope) {
    $$('[data-count]', scope).forEach(function (el) {
      var to = parseInt(el.getAttribute('data-count'), 10);
      if (reduce || !to || to < 3) { el.textContent = to; return; }
      var start = null, dur = 1400;
      function step(t) {
        if (start === null) start = t;
        var p = Math.min((t - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(to * eased);
        if (p < 1) requestAnimationFrame(step);
      }
      el.textContent = '0';
      requestAnimationFrame(step);
    });
  }

  /* ---------- ナビ: スクロールで背景、モバイルメニュー ---------- */
  var nav = $('.nav');
  function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var toggle = $('.nav__toggle');
  var menu = $('#nav-links');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    menu.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- アンニエンの一日 (タブ) ---------- */
  var tabs = $$('.day__tab');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      panel.classList.toggle('is-active', on);
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { selectTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  /* ---------- 見学・資料請求フォーム ---------- */
  var form = $('#register-form');
  var done = $('#form-done');
  if (!form) return;

  var rules = [
    { el: $('#f-name'), err: $('#err-name'), ok: function (v) { return v.trim().length > 0; } },
    { el: $('#f-email'), err: $('#err-email'), ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } }
  ];
  var agree = $('#f-agree');
  var purposeErr = $('#err-purpose');

  function setError(el, errEl, bad) {
    errEl.hidden = !bad;
    if (el) el.setAttribute('aria-invalid', bad ? 'true' : 'false');
  }
  function validate() {
    var firstBad = null;
    rules.forEach(function (r) {
      var bad = !r.ok(r.el.value);
      setError(r.el, r.err, bad);
      if (bad && !firstBad) firstBad = r.el;
    });
    var purposes = $$('input[name="purpose"]:checked', form);
    purposeErr.hidden = purposes.length > 0;
    if (!purposes.length && !firstBad) firstBad = $('input[name="purpose"]', form);
    setError(agree, $('#err-agree'), !agree.checked);
    if (!agree.checked && !firstBad) firstBad = agree;
    return firstBad;
  }
  rules.forEach(function (r) {
    r.el.addEventListener('blur', function () { if (r.el.value) setError(r.el, r.err, !r.ok(r.el.value)); });
    r.el.addEventListener('input', function () { if (r.el.getAttribute('aria-invalid') === 'true' && r.ok(r.el.value)) setError(r.el, r.err, false); });
  });
  agree.addEventListener('change', function () { if (agree.checked) setError(agree, $('#err-agree'), false); });
  $$('input[name="purpose"]', form).forEach(function (c) {
    c.addEventListener('change', function () { if ($$('input[name="purpose"]:checked', form).length) purposeErr.hidden = true; });
  });

  // 見学希望日は今日以降のみ
  var date = $('#f-date');
  if (date) {
    var d = new Date(); d.setDate(d.getDate() + 1);
    date.min = d.toISOString().slice(0, 10);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = validate();
    if (bad) { bad.focus(); return; }

    var btn = $('button[type="submit"]', form);
    btn.disabled = true;
    btn.textContent = '送信しています…';

    // data-endpoint にフォーム受付サービスの URL を入れると、実際に送信されます (例: Formspree)。
    var endpoint = form.getAttribute('data-endpoint');
    var sending = endpoint
      ? fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
          .then(function (res) { if (!res.ok) throw new Error('send failed'); })
      : new Promise(function (resolve) { setTimeout(resolve, 700); });

    sending.then(function () {
      form.hidden = true;
      done.hidden = false;
      done.focus();
    }).catch(function () {
      alert('送信できませんでした。時間をおいて、もう一度お試しください。');
    }).then(function () {
      btn.disabled = false;
      btn.textContent = 'この内容で申し込む';
    });
  });

  $('#form-again').addEventListener('click', function () {
    form.reset();
    $$('[aria-invalid]', form).forEach(function (el) { el.setAttribute('aria-invalid', 'false'); });
    done.hidden = true;
    form.hidden = false;
    $('#f-name').focus();
  });
})();
