/* Touch-style navigation inside the scaled mockup. Existing league/tournament
   pagers keep ownership of their horizontal gestures. */
(function () {
  'use strict';
  var app = document.querySelector('.device__screen');
  if (!app) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var swallowUntil = 0;
  var swallowPoint = null;
  var pagers = [];
  var OWNED = '.live-track,.ad__track,[data-featured-viewport],[data-league-panels],[data-tournament-panels],[data-tournament-tabs],.arena-tournament-panels,.drum,.scorepad';
  var INPUT = 'input,textarea,select,[contenteditable="true"],input[type="range"]';
  function scale(node) { return node.getBoundingClientRect().width / node.offsetWidth || 1; }
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function suppress(e) { swallowUntil = performance.now() + 400; swallowPoint = { x:e.clientX, y:e.clientY }; }
  // Capture before the router, including its capture-phase match handlers.
  document.addEventListener('click', function (e) {
    if (!e.isTrusted || performance.now() >= swallowUntil || !app.contains(e.target)) return;
    if (swallowPoint && Math.hypot(e.clientX - swallowPoint.x, e.clientY - swallowPoint.y) > 10) return;
    e.preventDefault(); e.stopImmediatePropagation();
    swallowUntil = 0;
  }, true);

  function pager(buttonSelector, panelSelector, parent, gutter) {
    var buttons = Array.prototype.slice.call(app.querySelectorAll(buttonSelector));
    var panels = Array.prototype.slice.call(app.querySelectorAll(panelSelector));
    if (!parent || buttons.length < 2 || buttons.length !== panels.length) return;
    var viewport = document.createElement('div'), track = document.createElement('div');
    viewport.className = 'swipe-viewport' + (gutter ? ' swipe-viewport--gutter' : '');
    viewport.dataset.swipeViewport = 'true';
    track.className = 'swipe-track';
    parent.insertBefore(viewport, panels[0]); viewport.appendChild(track);
    panels.forEach(function (panel) {
      panel.dataset.swipePanel = 'true';
      if (gutter) panel.classList.add('swipe-panel--gutter');
      track.appendChild(panel);
    });
    var moving = null, timer = null, frame = null;
    function index() { return Math.max(0, buttons.findIndex(function (b) { return b.getAttribute('aria-selected') === 'true'; })); }
    function underline(position, animate) {
      var line = buttons[0].parentElement.querySelector('.match-tabs__indicator');
      if (!line) return;
      var at = clamp(position, 0, buttons.length - 1), lo = Math.floor(at), hi = Math.ceil(at), fraction = at - lo;
      function geometry(button) { var s = getComputedStyle(button), left = parseFloat(s.paddingLeft) || 0, right = parseFloat(s.paddingRight) || 0; return { x:button.offsetLeft + left, w:button.offsetWidth - left - right }; }
      var a = geometry(buttons[lo]), b = geometry(buttons[hi]);
      line.style.transition = animate && !reduce.matches ? 'transform .28s ease,width .28s ease' : 'none';
      line.style.transform = 'translateX(' + (a.x + (b.x - a.x) * fraction) + 'px)';
      line.style.width = (a.w + (b.w - a.w) * fraction) + 'px';
    }
    function height(at, other) {
      var h = panels[at].getBoundingClientRect().height / scale(viewport);
      if (other != null) h = Math.max(h, panels[other].getBoundingClientRect().height / scale(viewport));
      if (h > 0) viewport.style.height = Math.ceil(h) + 'px';
    }
    function render(animate) {
      var at = index();
      track.style.transition = animate && !reduce.matches ? 'transform .28s cubic-bezier(.2,.8,.3,1)' : 'none';
      track.style.transform = 'translateX(' + (-at * viewport.clientWidth) + 'px)';
      underline(at, animate);
      panels.forEach(function (panel, i) { panel.inert = i !== at; panel.setAttribute('aria-hidden', String(i !== at)); });
      var strip = buttons[at].parentElement, selected = buttons[at];
      if (strip.scrollWidth > strip.clientWidth) {
        if (selected.offsetLeft < strip.scrollLeft) strip.scrollLeft = selected.offsetLeft;
        else if (selected.offsetLeft + selected.offsetWidth > strip.scrollLeft + strip.clientWidth) strip.scrollLeft = selected.offsetLeft + selected.offsetWidth - strip.clientWidth;
      }
      height(at);
    }
    function schedule() {
      if (frame != null) return;
      frame = requestAnimationFrame(function () { frame = null; if (!moving) render(true); });
    }
    var observe = new MutationObserver(schedule);
    buttons.forEach(function (b) { observe.observe(b, { attributes: true, attributeFilter: ['aria-selected'] }); });
    if (window.ResizeObserver) {
      var sizes = new ResizeObserver(function () { if (!moving) height(index()); });
      panels.forEach(function (p) { sizes.observe(p); });
    }
    viewport.addEventListener('pointerdown', function (e) {
      if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0) || e.target.closest(INPUT + ',' + OWNED)) return;
      var nested = scroller(e.target, 'x');
      if (nested && viewport.contains(nested)) return;
      clearTimeout(timer);
      moving = { id:e.pointerId, x:e.clientX, y:e.clientY, dx:0, axis:null, at:index(), time:performance.now(), scale:scale(viewport) };
    });
    viewport.addEventListener('pointermove', function (e) {
      if (!moving || e.pointerId !== moving.id || e.defaultPrevented) return;
      var dx = (e.clientX - moving.x) / moving.scale, dy = (e.clientY - moving.y) / moving.scale;
      if (!moving.axis) {
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 7) return;
        moving.axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
        if (moving.axis === 'x') { viewport.setPointerCapture(e.pointerId); viewport.classList.add('is-swiping'); }
      }
      if (moving.axis !== 'x') return;
      e.preventDefault();
      moving.dx = dx;
      var next = clamp(moving.at + (dx < 0 ? 1 : -1), 0, panels.length - 1);
      height(moving.at, next);
      if (next === moving.at) dx *= .22;
      dx = clamp(dx, -viewport.clientWidth, viewport.clientWidth);
      track.style.transition = 'none';
      track.style.transform = 'translateX(' + (-moving.at * viewport.clientWidth + dx) + 'px)';
      underline(moving.at - dx / viewport.clientWidth, false);
    }, { passive:false });
    function end(e) {
      if (!moving || e.pointerId !== moving.id) return;
      var drag = moving; moving = null;
      viewport.classList.remove('is-swiping');
      if (viewport.hasPointerCapture(e.pointerId)) viewport.releasePointerCapture(e.pointerId);
      if (drag.axis !== 'x') return;
      suppress(e);
      var distance = Math.abs(drag.dx), elapsed = performance.now() - drag.time;
      var commit = e.type !== 'pointercancel' && (distance > viewport.clientWidth * .18 || (distance > 24 && distance / elapsed > .45));
      var to = commit ? clamp(drag.at + (drag.dx < 0 ? 1 : -1), 0, panels.length - 1) : drag.at;
      if (to !== drag.at) buttons[to].click();
      render(true);
      timer = setTimeout(function () { height(index()); }, reduce.matches ? 0 : 300);
    }
    viewport.addEventListener('pointerup', end);
    viewport.addEventListener('pointercancel', end);
    pagers.push({ render:render, cancel:function () { if (moving && viewport.hasPointerCapture(moving.id)) viewport.releasePointerCapture(moving.id); moving = null; clearTimeout(timer); viewport.classList.remove('is-swiping'); render(false); } });
    render(false);
  }

  pager('[data-leagues-tab]', '[data-leagues-panel]', app.querySelector('.theleagues-content'), true);
  pager('[data-match-tab]', '[data-match-panel]', app.querySelector('[data-match-panels]'), false);

  // Horizontal filters change through their existing click handlers.
  function filterSwipe(host, selector) {
    if (!host) return;
    host.dataset.swipeFilters = selector;
  }
  filterSwipe(app.querySelector('.thearena-content'), '[data-arena-filter]');
  filterSwipe(app.querySelector('[data-screen="support-requests"]'), '[data-support-filter]');

  // Mouse drag scrolls the nearest scrollable ancestor, just as a finger does.
  // Touch keeps native vertical panning. A nested horizontal rail owns X.
  var drag = null;
  function scroller(target, axis) {
    for (var n = target; n && n !== app.parentElement; n = n.parentElement) {
      var s = getComputedStyle(n), overflow = axis === 'x' ? s.overflowX : s.overflowY;
      if (/auto|scroll/.test(overflow) && (axis === 'x' ? n.scrollWidth > n.clientWidth + 2 : n.scrollHeight > n.clientHeight + 2)) return n;
    }
    return null;
  }
  app.addEventListener('pointerdown', function (e) {
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0) || e.target.closest(INPUT + ',.drum,.scorepad')) return;
    var owned = e.target.closest(OWNED);
    var filter = !owned && e.target.closest('[data-swipe-filters]');
    var x = !owned && scroller(e.target, 'x'), y = scroller(e.target, 'y');
    if (e.pointerType !== 'mouse' && !filter && (!x || !x.matches('.picks-track,.daterow,.league-tabs,.match-tabs'))) return;
    if (!x && !y && !filter) return;
    drag = { id:e.pointerId, pointer:e.pointerType, x:e.clientX, y:e.clientY, axis:null, sx:x, sy:y, left:x ? x.scrollLeft : 0, top:y ? y.scrollTop : 0, scale:scale(app), filter:filter, moved:false, owner:null, snap:'' };
  }, true);
  document.addEventListener('pointermove', function (e) {
    if (!drag || e.pointerId !== drag.id) return;
    var dx = (e.clientX - drag.x) / drag.scale, dy = (e.clientY - drag.y) / drag.scale;
    if (!drag.axis) {
      if (Math.max(Math.abs(dx),Math.abs(dy)) < 7) return;
      drag.axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
      drag.owner = drag.axis === 'x' ? drag.sx : drag.sy;
      if (drag.pointer !== 'mouse' && drag.axis === 'y') { drag = null; return; }
      if (!drag.owner && !(drag.axis === 'x' && drag.filter)) return;
      if (drag.owner) { drag.owner.setPointerCapture(e.pointerId); drag.snap = drag.owner.style.scrollSnapType; drag.owner.style.scrollSnapType = 'none'; }
      app.classList.add('is-pointer-dragging');
    }
    if (!drag.owner && !(drag.axis === 'x' && drag.filter)) return;
    drag.moved = true;
    if (e.cancelable) e.preventDefault();
    if (drag.owner) {
      if (drag.axis === 'x') drag.owner.scrollLeft = drag.left - dx;
      else drag.owner.scrollTop = drag.top - dy;
    }
  }, {capture:true, passive:false});
  function finish(e) {
    if (!drag || e.pointerId !== drag.id) return;
    var d = drag; drag = null; app.classList.remove('is-pointer-dragging');
    if (d.owner) {
      d.owner.style.scrollSnapType = d.snap;
      if (d.owner.hasPointerCapture(e.pointerId)) d.owner.releasePointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    // Let programmatic tab clicks run before suppressing the physical click.
    if (d.axis === 'x' && d.filter && !d.sx && e.type !== 'pointercancel') {
      var dx = (e.clientX - d.x) / d.scale;
      if (Math.abs(dx) > 40) {
        var tabs = Array.prototype.slice.call(d.filter.querySelectorAll(d.filter.dataset.swipeFilters));
        var at = tabs.findIndex(function (t) { return t.getAttribute('aria-selected') === 'true' || t.classList.contains('is-active'); });
        var next = clamp(at + (dx < 0 ? 1 : -1), 0, tabs.length - 1);
        if (next !== at && tabs[next]) tabs[next].click();
      }
    }
    suppress(e);
  }
  document.addEventListener('pointerup', finish, true);
  document.addEventListener('pointercancel', finish, true);
  function reset() {
    if (drag && drag.owner) { drag.owner.style.scrollSnapType = drag.snap; if (drag.owner.hasPointerCapture(drag.id)) drag.owner.releasePointerCapture(drag.id); }
    drag = null; app.classList.remove('is-pointer-dragging'); pagers.forEach(function (p) { p.cancel(); });
  }
  window.addEventListener('the90:screen', reset);
  window.addEventListener('resize', reset);
  window.addEventListener('blur', reset);
  app.addEventListener('dragstart', function (e) { if (e.target.closest('img,a')) e.preventDefault(); });
})();
