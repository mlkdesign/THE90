/* =========================================================
   THE90 — live matches

   The carousel on the main screen and the match screen behind
   it. Everything reads from THE90.LIVE_MATCHES, so a fourth
   fixture only needs a fourth entry there.
   ========================================================= */

(function () {
  'use strict';

  var T = window.THE90;
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var MATCHES = (T && T.LIVE_MATCHES) || [];
  if (!MATCHES.length) return;

  var WINDOW_SECONDS = 15;
  var WINDOW_OPENS_AFTER = 5000;   // in the prototype the window opens on its own

  // Minutes tick per fixture, never off one shared clock.
  var minutes = {};
  MATCHES.forEach(function (m) { minutes[m.id] = m.minute; });

  var picked = {};    // matchId -> option id, one answer per window


  /* =======================================================
     Carousel on the main screen
     ======================================================= */

  // Swipe is the only way through the carousel — no dots to tap. There is one
  // on Main and one in My Zone's pick history, and they behave identically.
  var tracks = $$('[data-live-track]');

  function buildSlides(track) {
    MATCHES.forEach(function (m) {
      var slide = document.createElement('button');
      slide.className = 'live';
      slide.type = 'button';
      slide.dataset.liveId = m.id;
      slide.setAttribute('aria-label',
        T.club(m.home).name + ' versus ' + T.club(m.away).name + ', live. Open the match');

      slide.innerHTML =
        '<span class="badge">' +
          '<span class="badge__dot"></span>' +
          '<span class="badge__label">LIVE</span>' +
          '<span class="badge__minute" data-slide-minute="' + m.id + '">' + m.minute + '’</span>' +
        '</span>' +
        '<span class="live__row">' +
          '<span class="live__team">' +
            '<img class="live__logo" src="' + T.logo(m.home) + '" alt="">' +
            '<span class="live__short">' + T.club(m.home).short + '</span>' +
          '</span>' +
          '<span class="live__score">' +
            '<span>' + m.scoreHome + '</span><i>–</i><span>' + m.scoreAway + '</span>' +
          '</span>' +
          '<span class="live__team">' +
            '<img class="live__logo" src="' + T.logo(m.away) + '" alt="">' +
            '<span class="live__short">' + T.club(m.away).short + '</span>' +
          '</span>' +
        '</span>';

      track.appendChild(slide);
    });
  }

  // The slides no longer fill the track, so the scroll step has to be measured
  // rather than assumed to be the container width.
  function slideStep(track) {
    var first = track && track.firstElementChild;
    if (!first) return 1;
    var second = first.nextElementSibling;
    return Math.max(1, second ? second.offsetLeft - first.offsetLeft : first.offsetWidth);
  }

  tracks.forEach(function (track) {
    buildSlides(track);
    // Mouse drag, for the desktop mockup — touch already scrolls natively.
    var dragX = 0, dragFrom = 0, dragging = false, moved = false;
    track.addEventListener('pointerdown', function (event) {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      dragging = true;
      moved = false;
      dragX = event.clientX;
      dragFrom = track.scrollLeft;
    });
    track.addEventListener('pointermove', function (event) {
      if (!dragging || event.defaultPrevented) return;
      var scale = track.getBoundingClientRect().width / track.clientWidth || 1;
      var delta = (event.clientX - dragX) / scale;
      if (Math.abs(delta) > 4) { moved = true; if (!track.hasPointerCapture(event.pointerId)) track.setPointerCapture(event.pointerId); }
      if (!moved) return;
      track.scrollLeft = dragFrom - delta;
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      var step = slideStep(track);
      track.scrollTo({ left: Math.round(track.scrollLeft / step) * step, behavior: 'smooth' });
    }
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    document.addEventListener('pointerup', endDrag);
    document.addEventListener('pointercancel', endDrag);
    // a drag that ended on a slide must not also count as opening it
    track.addEventListener('click', function (event) {
      if (!moved) return;
      moved = false;
      event.preventDefault();
      event.stopPropagation();
    }, true);
  });

  window.setInterval(function () {
    MATCHES.forEach(function (m) {
      minutes[m.id] = minutes[m.id] >= 90 ? 46 : minutes[m.id] + 1;
      $$('[data-slide-minute="' + m.id + '"]').forEach(function (cell) {
        cell.textContent = minutes[m.id] + '’';
      });
    });
  }, 10000);

  /* The match page belongs to js/match.js; a slide only says which state to
     open it in. Routing straight at the screen would leave it dressed for
     whatever was shown there last. */
  document.addEventListener('click', function (event) {
    if (!event.target.closest('[data-live-id]')) return;
    if (T.openMatch) T.openMatch('live', 'main');
  });
})();
