/* Enhance the navigation on narrow screens while leaving the links usable without JavaScript. */
(function () {
  'use strict';
  var toggle = document.getElementById('nav-menu-toggle');
  var links = document.getElementById('site-nav-links');
  if (!toggle || !links) return;

  var nav = toggle.closest('nav');
  var mobile = window.matchMedia('(max-width: 700px)');

  function isOpen() {
    return mobile.matches && toggle.getAttribute('aria-expanded') === 'true';
  }

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    links.hidden = mobile.matches && !open;
  }

  function syncViewport() {
    var focusInLinks = links.contains(document.activeElement);
    toggle.hidden = !mobile.matches;
    setOpen(false);
    if (mobile.matches && focusInLinks) toggle.focus();
  }

  toggle.addEventListener('click', function () {
    setOpen(!isOpen());
  });

  document.addEventListener('click', function (event) {
    if (!isOpen() || nav.contains(event.target)) return;
    if (links.contains(document.activeElement)) toggle.focus({ preventScroll: true });
    setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape' || !isOpen()) return;
    event.preventDefault();
    toggle.focus();
    setOpen(false);
  });

  links.addEventListener('click', function (event) {
    var link = event.target.closest('a');
    if (!link || !isOpen() || event.defaultPrevented ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    // Keep keyboard focus near the destination of a same-page section link.
    var target = link.origin === window.location.origin &&
      link.pathname === window.location.pathname &&
      link.search === window.location.search &&
      document.getElementById(link.hash.slice(1));
    if (target) {
      if (!target.hasAttribute('tabindex')) {
        target.setAttribute('tabindex', '-1');
        target.addEventListener('blur', function () {
          target.removeAttribute('tabindex');
        }, { once: true });
      }
      target.focus({ preventScroll: true });
    } else {
      toggle.focus({ preventScroll: true });
    }
    setOpen(false);
  });

  mobile.addEventListener('change', syncViewport);
  nav.classList.add('nav-enhanced');
  syncViewport();
}());
