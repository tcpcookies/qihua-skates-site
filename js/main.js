/* QIHUA site behaviour: mobile nav, inquiry form -> WhatsApp deep link, footer year */
(function () {
  'use strict';

  /* ---- single source of truth for the sales contact ---- */
  var WHATSAPP_NUMBER = '8613632687970';   // +86 136 3268 7970
  var SALES_EMAIL = 'sales@qihuaskates.com'; // placeholder — confirm with client

  /* ---- mobile nav ---- */
  var menuBtn = document.querySelector('.menu-btn');
  var header = document.querySelector('.topbar');
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      header.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', header.classList.contains('nav-open') ? 'true' : 'false');
    });
    document.addEventListener('click', function (e) {
      if (!header.contains(e.target)) header.classList.remove('nav-open');
    });
  }

  /* ---- active nav item ---- */
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  /* ---- footer year ---- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---- inquiry form ---- */
  var form = document.querySelector('form.inquiry');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = new FormData(form);
      var get = function (k) { return (f.get(k) || '').toString().trim(); };
      var lines = [
        'New inquiry from qihuaskates.com',
        '',
        'Name: ' + (get('name') || '-'),
        'Company: ' + (get('company') || '-'),
        'Country: ' + (get('country') || '-'),
        'Email: ' + (get('email') || '-'),
        'Product: ' + (get('product') || '-'),
        'Quantity: ' + (get('qty') || '-'),
        '',
        'Message: ' + (get('message') || '-')
      ];
      var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
      var note = document.querySelector('.form-note--after');
      if (note) note.textContent = 'WhatsApp is opening with your inquiry — press send there and we will reply within one business day.';
    });
  }

  /* ---- header shadow on scroll ---- */
  var onScroll = function () {
    if (!header) return;
    header.style.boxShadow = window.scrollY > 8 ? '0 6px 24px -18px rgba(20,22,31,.45)' : 'none';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- prefill product from ?product=QH-IL01 style links ---- */
  var wanted = new URLSearchParams(location.search).get('product');
  if (wanted && form) {
    var sel = form.querySelector('select[name="product"]');
    if (sel) {
      Array.prototype.forEach.call(sel.options, function (o) {
        if (o.value.indexOf(wanted) > -1) sel.value = o.value;
      });
    }
    var msg = form.querySelector('textarea[name="message"]');
    if (msg && !msg.value) msg.value = 'Interested in ' + wanted + '.';
  }
})();
