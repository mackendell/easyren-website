// Header: floats as a small glass bar once the page has scrolled a little.
(function () {
  var head = document.querySelector('.site-head'),
    menu = head.querySelector('.menu');
  new IntersectionObserver(function (seen) {
    head.classList.toggle('floats', !seen[0].isIntersecting);
  }).observe(document.querySelector('.sentinel'));
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menu.open = false;
  });
})();

// Photo viewer on property pages. Without it, each photo link opens the picture.
(function () {
  var viewer = document.querySelector('.viewer');
  if (!viewer || !viewer.showModal) return;
  var links = [].slice.call(document.querySelectorAll('.gallery a')),
    big = viewer.querySelector('img'),
    count = viewer.querySelector('p'),
    at = 0,
    from = 0;
  function show(i) {
    at = (i + links.length) % links.length;
    big.src = links[at].href;
    big.alt = links[at].firstElementChild.alt;
    count.textContent = at + 1 + ' of ' + links.length;
  }
  links.forEach(function (a, i) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      show(i);
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', function (e) {
    if (e.target.dataset.step) show(at + Number(e.target.dataset.step));
    if (e.target === viewer) viewer.close();
  });
  big.addEventListener(
    'touchstart',
    function (e) {
      from = e.touches[0].clientX;
    },
    { passive: true },
  );
  big.addEventListener('touchend', function (e) {
    var moved = e.changedTouches[0].clientX - from;
    if (Math.abs(moved) > 45) show(at + (moved < 0 ? 1 : -1));
  });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
})();

// Rent estimate form. Checks the answers, then opens them as a WhatsApp message.
(function () {
  var form = document.getElementById('estimate-form');
  if (!form) return;
  var building = form.building,
    error = document.getElementById('e-building-error');
  var status = document.getElementById('estimate-status');
  form.noValidate = true;

  // The home page has a short version of the form at the top. Carry its answer down.
  var quick = document.getElementById('quick-form');
  if (quick)
    quick.addEventListener('submit', function (e) {
      e.preventDefault();
      building.value = quick.building.value;
      form.scrollIntoView();
      (building.value ? form.area : building).focus({ preventScroll: true });
    });

  building.addEventListener('input', function () {
    error.hidden = true;
    building.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!building.value.trim()) {
      error.hidden = false;
      building.setAttribute('aria-invalid', 'true');
      building.setAttribute('aria-describedby', error.id);
      building.focus();
      return;
    }
    var text =
      'Hi Easyren, I would like a rent estimate.\nProperty: ' +
      building.value.trim() +
      (form.area.value.trim() ? '\nArea: ' + form.area.value.trim() : '') +
      '\nSize: ' +
      form.size.value +
      '\nEmpty now: ' +
      form.empty.value;
    var url = form.action + '?text=' + encodeURIComponent(text);
    window.open(url, '_blank', 'noopener');
    status.textContent = 'Your message is ready in WhatsApp. Press send there. ';
    var link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = 'Open it again';
    status.appendChild(link);
    if (window.fbq) window.fbq('track', 'Lead');
    if (window.gtag) window.gtag('event', 'generate_lead');
  });
})();

// Investor guide: marks the section being read in the list beside the text.
(function () {
  var links = [].slice.call(document.querySelectorAll('.toc a'));
  if (!links.length) return;
  var heads = links.map(function (a) {
      return document.getElementById(a.hash.slice(1));
    }),
    box = document.querySelector('.toc > div'),
    now = null,
    waiting = false;
  function mark() {
    waiting = false;
    var next = null;
    heads.forEach(function (h, i) {
      // 140px: just below the header, where a clicked heading lands
      if (h.getBoundingClientRect().top <= 140) next = links[i];
    });
    if (next === now) return;
    if (now) now.removeAttribute('aria-current');
    if (next) {
      next.setAttribute('aria-current', 'true');
      // On short screens the list itself scrolls: keep the marked link in view
      var a = next.getBoundingClientRect(),
        b = box.getBoundingClientRect();
      if (a.top < b.top) box.scrollTop -= b.top - a.top;
      if (a.bottom > b.bottom) box.scrollTop += a.bottom - b.bottom;
    }
    now = next;
  }
  function queue() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(mark);
  }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  mark();
})();

// Footer year: the visitor's current year, never older than the year written in the page.
(function () {
  var el = document.getElementById('year'),
    now = new Date().getFullYear();
  if (el && now > Number(el.textContent)) el.textContent = now;
})();
