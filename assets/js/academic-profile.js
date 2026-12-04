/* Discourage casual saving of the portrait without changing browser navigation. */
(function () {
  'use strict';
  var portrait = document.querySelector('.profile-photo img');
  if (!portrait) return;
  ['contextmenu', 'dragstart'].forEach(function (eventName) {
    portrait.addEventListener(eventName, function (event) { event.preventDefault(); });
  });
}());

/* Show the fade only when there are more entries below the visible area. */
(function () {
  'use strict';
  document.querySelectorAll('.scroll-panel').forEach(function (panel) {
    var box = panel.querySelector('.scroll-panel-viewport > div');
    var hint = panel.querySelector('.scroll-panel-hint');

    function updateFade() {
      var remaining = box.scrollHeight - box.clientHeight - box.scrollTop;
      panel.classList.toggle('has-more-below', remaining > 1);
    }

    function updateOverflow() {
      var canScroll = box.scrollHeight > box.clientHeight;
      hint.hidden = !canScroll;
      if (canScroll) {
        box.setAttribute('aria-describedby', hint.id);
      } else {
        box.removeAttribute('aria-describedby');
      }
      updateFade();
    }

    box.addEventListener('scroll', updateFade, { passive: true });
    if ('ResizeObserver' in window) {
      var observer = new ResizeObserver(updateOverflow);
      observer.observe(box);
      observer.observe(box.firstElementChild);
    } else {
      window.addEventListener('resize', updateOverflow);
    }
    updateOverflow();
  });
}());
