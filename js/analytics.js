// Ad and visitor tracking. Runs only on the live site, after the page has loaded.
(function () {
  if (!/^(www\.)?easyren\.com\.my$/.test(location.hostname)) return;

  var META_PIXEL = '757333958546904';
  var GA4 = ''; // Google Analytics ID, like G-XXXXXXXXXX. Empty means off.

  function add(url) {
    var script = document.createElement('script');
    script.async = true;
    script.src = url;
    document.head.appendChild(script);
  }

  function start() {
    if (META_PIXEL) {
      var fbq =
        (window.fbq =
        window._fbq =
          function () {
            fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments);
          });
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = '2.0';
      fbq.queue = [];
      add('https://connect.facebook.net/en_US/fbevents.js');
      fbq('init', META_PIXEL);
      fbq('track', 'PageView');
    }
    if (GA4) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA4);
      add('https://www.googletagmanager.com/gtag/js?id=' + GA4);
    }
  }

  window.addEventListener('load', function () {
    setTimeout(start, 1500);
  });
})();
