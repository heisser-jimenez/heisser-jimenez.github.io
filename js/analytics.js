/* Google Analytics 4. Paste your measurement ID (G-XXXXXXXXXX) below to turn it on. */
(function () {
  var GA_ID = 'G-RPH2DQV96H';

  var host = location.hostname;
  var isLocal = location.protocol === 'file:' || !host ||
    host === 'localhost' || host === '127.0.0.1' || /\.local$/.test(host);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  // Never count local previews; just log events so they can be checked in the console.
  if (!GA_ID || isLocal) {
    window.hjTrack = function (name, params) {
      if (isLocal && window.console) console.debug('[analytics]', name, params || {});
    };
    return;
  }

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);

  window.hjTrack = function (name, params) { gtag('event', name, params || {}); };
})();

/* Event wiring: runs after the page is parsed. */
document.addEventListener('DOMContentLoaded', function () {
  var track = function (name, params) { if (window.hjTrack) window.hjTrack(name, params); };

  // Contact links (email, GitHub, LinkedIn) and the scroll hint.
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-track]') : null;
    if (!el) return;
    track(el.getAttribute('data-track'), {
      channel: el.getAttribute('data-channel') || undefined,
      placement: el.getAttribute('data-placement') || undefined,
      page_language: document.documentElement.lang
    });
  });

  // How far visitors read: one event per CV section, the first time it's seen.
  if (!('IntersectionObserver' in window)) return;
  var seen = {};
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var id = entry.target.getAttribute('data-section');
      if (seen[id]) return;
      seen[id] = true;
      io.unobserve(entry.target);
      track('section_view', { section: id, page_language: document.documentElement.lang });
    });
  }, { threshold: 0.35 });
  document.querySelectorAll('[data-section]').forEach(function (el) { io.observe(el); });
});
