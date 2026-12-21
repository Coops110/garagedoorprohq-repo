// Lead events for GA4 (2026-12-21). Uses window.gtag from the inline GA
// block in SEO.astro, so Consent Mode and GPC still decide what is stored.
//
// contact_click: a visitor tapped a contractor's phone number or website
// button. tel: links are picked up anywhere; the website button carries
// data-track="website". Links to our own address and licence "verify"
// links are left out: they are not leads.
//
// listing_request: sent on /get-listed/thanks/, where Web3Forms lands the
// contractor only after the form went through.
(function () {
  if (typeof window.gtag !== 'function') return;
  var parts = location.pathname.split('/').filter(Boolean);
  var listing = parts.length === 4 && parts[0] === 'garage-door-repair' ? parts[3] : '';

  addEventListener('click', function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var type = href.indexOf('tel:') === 0 ? 'phone'
      : href.indexOf('mailto:') === 0 && href.indexOf('garagedoorprohq.com') < 0 ? 'email'
      : a.getAttribute('data-track') || '';
    if (!type) return;
    window.gtag('event', 'contact_click', { link_type: type, listing: listing });
  }, { capture: true, passive: true });

  if (parts[0] === 'get-listed' && parts[1] === 'thanks') {
    window.gtag('event', 'listing_request');
  }
})();
