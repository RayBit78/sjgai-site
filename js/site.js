/* SJG AI website rebuild · SJGWEB · menu, copy link and simulator preview frame */
(function () {
  'use strict';

  /* Menu: disclosure button that opens the site menu on every screen size. */
  var btn = document.getElementById('menu-button');
  var menu = document.getElementById('site-menu');
  if (btn && menu) {
    var label = btn.querySelector('.menu-text');
    var setOpen = function (open, returnFocus) {
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (label) label.textContent = open ? 'Close' : 'Menu';
      menu.hidden = !open;
      if (open) {
        var first = menu.querySelector('a');
        if (first) first.focus();
      } else if (returnFocus) {
        btn.focus();
      }
    };
    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true', false);
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && !menu.hidden) {
        e.preventDefault();
        setOpen(false, true);
      }
    });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) setOpen(false, false);
    });
    menu.addEventListener('focusout', function (e) {
      if (!menu.hidden && e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== btn) setOpen(false, false);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) setOpen(false, false);
    });
  }

  /* Training page: copy the motor preview link for use on a desktop computer. */
  var copyBtn = document.getElementById('copy-link-btn');
  if (copyBtn) {
    var copyText = document.getElementById('copy-link-text');
    var fallback = document.getElementById('copy-fallback');
    var input = document.getElementById('copy-fallback-input');
    var status = document.getElementById('copy-status');
    var url = new URL(copyBtn.getAttribute('data-href') || 'ac-motors.html', window.location.href).href;
    var showFallback = function () {
      input.value = url;
      fallback.hidden = false;
      input.focus();
      input.select();
      status.textContent = 'Copy the link from the box.';
    };
    copyBtn.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(url).then(function () {
          copyText.textContent = 'Link copied';
          status.textContent = 'Preview link copied.';
          window.setTimeout(function () { copyText.textContent = 'Copy preview link'; }, 2500);
        }, showFallback);
      } else {
        showFallback();
      }
    });
  }

  /* AC Motors page: start the embedded simulator when the frame is near the viewport or the poster is pressed.
     Behaviour kept from the reference ac-motors.html. */
  var frame = document.getElementById('previewFrame');
  var poster = document.getElementById('previewPoster');
  if (frame && poster) {
    var iframe = frame.querySelector('iframe');
    var started = false;
    var start = function () {
      if (started) return;
      started = true;
      iframe.addEventListener('load', function () { frame.classList.add('is-live'); });
      iframe.src = iframe.getAttribute('data-src');
    };
    poster.addEventListener('click', start);
    var arm = function () {
      if (!('IntersectionObserver' in window)) { start(); return; }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { start(); io.disconnect(); } });
      }, { rootMargin: '160px' });
      io.observe(frame);
    };
    requestAnimationFrame(function () { requestAnimationFrame(arm); });
  }
})();
