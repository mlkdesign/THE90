/* =========================================================
   THE90 — the match page

   A design prototype, not a football app. Every number, name
   and minute below was written by hand to show the layout; the
   page computes nothing, fetches nothing and keeps no state
   beyond which example is on screen.

   What it does do:
     · dresses the header for one of the prepared match states
     · switches the five tabs
     · lets a demo switcher show each tab's loading, empty and
       error treatment
     · runs the staged prediction window on the live example
   ========================================================= */

(function () {
  'use strict';

  var T = window.THE90;
  var screen = document.querySelector('[data-screen="live-match"]');
  if (!T || !screen) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function crest(slug) { return T.logo(slug); }
  function clubName(slug) { return T.club(slug) ? T.club(slug).name : slug; }
  function clubShort(slug) { return T.club(slug) ? T.club(slug).short : String(slug).slice(0, 3).toUpperCase(); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function html(markup) {
    var box = document.createElement('div');
    box.innerHTML = markup.trim();
    var fragment = document.createDocumentFragment();
    while (box.firstChild) fragment.appendChild(box.firstChild);
    return fragment;
  }


  /* =======================================================
     The match this page is about, in each of its states

     One fixture — Arsenal against Chelsea — shown nine ways.
     A tenth example drops the stadium, to show the header with
     a line missing rather than a line left empty.
     ======================================================= */

  var HOME = 'arsenal';
  var AWAY = 'chelsea';

  var BASE = {
    competition: 'Premier League',
    short: 'APL',
    round: 'Matchday 14',
    venue: 'Emirates Stadium',
    home: HOME,
    away: AWAY,
    date: 'Sat 12 December',
    kickoff: '18:30'
  };

  function base(extra) {
    var out = {};
    Object.keys(BASE).forEach(function (key) { out[key] = BASE[key]; });
    Object.keys(extra || {}).forEach(function (key) { out[key] = extra[key]; });
    return out;
  }

  var VARIANTS = {
    upcoming: base({
      label: 'Not started',
      state: 'Upcoming',
      kind: 'idle',
      showKickoff: true,
      note: 'Line-ups are announced about an hour before kick-off.'
    }),
    live: base({
      label: 'Live',
      state: 'Live',
      kind: 'live',
      minute: '67’',
      score: [2, 1],
      breakdown: [['Half-time', '1 – 0']],
      live: true
    }),
    'added-time': base({
      label: 'Added time',
      state: 'Live',
      kind: 'live',
      minute: '45+2’',
      score: [1, 0],
      live: true
    }),
    'half-time': base({
      label: 'Half-time',
      state: 'Half-time',
      kind: 'idle',
      score: [1, 0],
      breakdown: [['Half-time', '1 – 0']]
    }),
    'full-time': base({
      label: 'Full-time',
      state: 'Full-time',
      kind: 'idle',
      score: [3, 1],
      breakdown: [['Half-time', '1 – 0'], ['Second half', '2 – 1']]
    }),
    'extra-time': base({
      label: 'Extra time / penalties',
      state: 'Full-time',
      kind: 'idle',
      score: [4, 3],
      breakdown: [
        ['90 minutes', '2 – 2'],
        ['Extra time', '3 – 3'],
        ['Penalties', '4 – 3']
      ],
      note: 'Arsenal win on penalties.'
    }),
    postponed: base({
      label: 'Postponed',
      state: 'Postponed',
      kind: 'off',
      showKickoff: true,
      note: 'A new date has not been confirmed yet.'
    }),
    cancelled: base({
      label: 'Cancelled',
      state: 'Cancelled',
      kind: 'off',
      showKickoff: true,
      note: 'This fixture will not be played.'
    }),
    interrupted: base({
      label: 'Interrupted',
      state: 'Interrupted',
      kind: 'off',
      score: [1, 1],
      minute: '58’',
      note: 'Stopped at 58’. The score stands at 1 – 1.'
    }),
    'no-venue': base({
      label: 'Without a stadium',
      state: 'Upcoming',
      kind: 'idle',
      showKickoff: true,
      venue: '',
      note: 'The venue line is simply absent — it leaves no gap behind it.'
    })
  };

  var VARIANT_ORDER = ['upcoming', 'live', 'added-time', 'half-time', 'full-time',
    'extra-time', 'postponed', 'cancelled', 'interrupted', 'no-venue'];

  /* Which example a match somewhere else in the prototype lands on. */
  var BY_STATUS = { upcoming: 'upcoming', live: 'live', finished: 'full-time' };


  /* =======================================================
     Header
     ======================================================= */

  var head = $('[data-match-head]', screen);
  var liveBlock = $('[data-match-live]', screen);
  var variant = 'live';

  function renderHead() {
    var m = VARIANTS[variant];
    head.replaceChildren();

    var meta = el('div', 'match-meta');
    meta.appendChild(el('span', 'match-meta__logo', m.short));
    var copy = el('div', 'match-meta__copy');
    copy.appendChild(el('b', 'match-meta__name', m.competition));
    var line = el('span', 'match-meta__line');
    line.appendChild(el('span', null, m.round));
    // a fixture with no venue loses the line rather than keeping an empty one
    if (m.venue) {
      line.appendChild(el('i'));
      line.appendChild(el('span', null, m.venue));
    }
    copy.appendChild(line);
    meta.appendChild(copy);
    head.appendChild(meta);

    var teams = el('div', 'match-teams');
    teams.appendChild(teamBlock(m.home));

    var centre = el('div', 'match-centre');
    if (m.showKickoff) {
      var when = el('div', 'match-centre__kickoff');
      when.appendChild(el('b', null, m.kickoff));
      when.appendChild(el('small', null, m.date));
      centre.appendChild(when);
    } else {
      var score = el('div', 'match-centre__score');
      score.appendChild(el('span', null, String(m.score[0])));
      score.appendChild(el('i', null, '–'));
      score.appendChild(el('span', null, String(m.score[1])));
      centre.appendChild(score);
    }

    var chip = el('span', 'match-state match-state--' + m.kind);
    if (m.kind === 'live') chip.appendChild(el('i'));
    chip.appendChild(document.createTextNode(m.state + (m.minute ? ' · ' + m.minute : '')));
    centre.appendChild(chip);
    teams.appendChild(centre);

    teams.appendChild(teamBlock(m.away));
    head.appendChild(teams);

    if (m.breakdown && m.breakdown.length) {
      var breakdown = el('div', 'match-breakdown');
      m.breakdown.forEach(function (pair) {
        var cell = el('span');
        cell.appendChild(document.createTextNode(pair[0] + ' '));
        cell.appendChild(el('b', null, pair[1]));
        breakdown.appendChild(cell);
      });
      head.appendChild(breakdown);
    }
    if (m.note) head.appendChild(el('p', 'match-note', m.note));

    screen.dataset.matchVariant = variant;
    // the demo switcher follows the page, however the page was opened
    $$('[data-match-variant-button]').forEach(function (button) {
      button.classList.toggle('is-on', button.dataset.matchVariantButton === variant);
    });
    liveBlock.hidden = !m.live;
    if (m.live) startWindow();
    else stopWindow();
  }

  function teamBlock(slug) {
    var box = el('div', 'match-team');
    var logo = document.createElement('img');
    logo.src = crest(slug);
    logo.alt = '';
    box.appendChild(logo);
    box.appendChild(el('b', null, clubName(slug)));
    return box;
  }


  /* =======================================================
     The prediction window — staged, nothing is being played
     ======================================================= */

  var optionsHost = $('[data-window-options]', screen);
  var lockedNote = $('[data-window-locked]', screen);
  var secondsCell = $('[data-window-seconds]', screen);
  var ring = $('[data-window-ring]', screen);
  var RING = 2 * Math.PI * 24;
  var WINDOW_SECONDS = 15;
  var countdown = null;
  var answered = null;
  var windowOpen = false;

  var WINDOW_OPTIONS = [
    { id: 'home', label: clubName(HOME), share: 38 },
    { id: 'none', label: 'No goal', share: 31 },
    { id: 'away', label: clubName(AWAY), share: 31 }
  ];

  function paintRing(fraction) {
    if (!ring) return;
    ring.style.strokeDasharray = RING;
    ring.style.strokeDashoffset = RING * (1 - fraction);
  }

  function renderWindow() {
    if (!optionsHost) return;
    optionsHost.replaceChildren();
    WINDOW_OPTIONS.forEach(function (option) {
      var button = el('button', 'live-option' + (answered === option.id ? ' is-on' : ''));
      button.type = 'button';
      /* An answer is not a commitment while the clock is still running —
         the window stays open and the pick can be moved to another option
         as many times as you like. It settles when the timer does. */
      button.disabled = !windowOpen;
      button.appendChild(el('span', null, option.label));
      button.appendChild(el('b', null, option.share + '%'));
      button.addEventListener('click', function () {
        if (!windowOpen) return;
        answered = option.id;
        renderWindow();
      });
      optionsHost.appendChild(button);
    });

    if (!lockedNote) return;
    var chosen = WINDOW_OPTIONS.filter(function (o) { return o.id === answered; })[0];
    if (chosen && windowOpen) {
      lockedNote.textContent = chosen.label + ' · change it until the timer ends';
    } else if (chosen) {
      lockedNote.textContent = 'Pick locked — ' + chosen.label + ' · +20 points';
    } else if (!windowOpen) {
      lockedNote.textContent = 'Window closed — no pick made';
    }
    lockedNote.hidden = !chosen && windowOpen;
  }

  function stopWindow() {
    window.clearInterval(countdown);
    countdown = null;
    windowOpen = false;
    screen.classList.remove('is-window-open');
  }

  function startWindow() {
    window.clearInterval(countdown);
    var left = WINDOW_SECONDS;
    windowOpen = true;
    screen.classList.add('is-window-open');
    if (secondsCell) secondsCell.textContent = left;
    paintRing(1);
    renderWindow();
    countdown = window.setInterval(function () {
      left -= 1;
      if (secondsCell) secondsCell.textContent = Math.max(0, left);
      paintRing(Math.max(0, left) / WINDOW_SECONDS);
      if (left > 0) return;
      // the clock runs out and whatever is selected is what stands
      stopWindow();
      renderWindow();
    }, 1000);
  }


  /* =======================================================
     Tab content — hand-written examples, one per tab
     ======================================================= */

  var ICONS = {
    goal: 'M12 2a10 10 0 100 20 10 10 0 000-20zm0 2.2l3.1 2.2-1.2 3.6h-3.8L8.9 6.4zM5.4 9.3l1.2 3.7-3 .3A8 8 0 015.4 9.3zm13.2 0a8 8 0 011.8 4l-3-.3 1.2-3.7zM9 19.2a8 8 0 01-3.2-3.4l2.6-1.5 2.7 2zm6 0l-2.1-2.9 2.7-2 2.6 1.5A8 8 0 0115 19.2z',
    card: 'M8 2h6a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2z',
    sub: 'M7 4l4 4H8v6H6V8H3zm10 16l-4-4h3v-6h2v6h3z',
    penalty: 'M12 2a10 10 0 100 20 10 10 0 000-20zm0 3.4a1.6 1.6 0 110 3.2 1.6 1.6 0 010-3.2zM6 11h12v2H6zm1.6 4h8.8v4H7.6z',
    var: 'M3 5h18a1 1 0 011 1v9a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm2 2v7h14V7zm3 12h8v2H8z'
  };

  function icon(name) {
    return '<span class="mev__icon"><svg viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="' + ICONS[name] + '" fill="currentColor"/></svg></span>';
  }

  /* ---------- Events ---------- */

  var EVENTS = [
    { minute: '64’', type: 'goal', team: AWAY, who: 'Cole Palmer', sub: 'Assist · Enzo Fernández', score: '2 – 1' },
    { minute: '58’', type: 'var', team: HOME, who: 'VAR · Goal checked', sub: 'Offside review — goal awarded' },
    { minute: '54’', type: 'sub', team: HOME, who: 'Leandro Trossard', sub: 'Off · Gabriel Martinelli' },
    { minute: '49’', type: 'red', team: AWAY, who: 'Moisés Caicedo', sub: 'Second yellow — last-man challenge' },
    { minute: 'HT', type: 'break' },
    { minute: '41’', type: 'penalty', team: HOME, who: 'Penalty awarded', sub: 'Foul on Bukayo Saka' },
    { minute: '42’', type: 'goal', team: HOME, who: 'Bukayo Saka', sub: 'Penalty, low to the right', score: '2 – 0' },
    { minute: '27’', type: 'yellow', team: AWAY, who: 'Levi Colwill', sub: 'Pulling back a counter' },
    { minute: '12’', type: 'goal', team: HOME, who: 'Kai Havertz', sub: 'Assist · Martin Ødegaard', score: '1 – 0' }
  ];

  function eventsTab() {
    var card = el('div', 'match-card');
    EVENTS.forEach(function (item) {
      if (item.type === 'break') {
        card.appendChild(html('<p class="mev-break">Half-time</p>'));
        return;
      }
      var kind = item.type === 'yellow' || item.type === 'red' ? 'card' :
        item.type === 'penalty' ? 'penalty' : item.type === 'var' ? 'var' :
        item.type === 'sub' ? 'sub' : 'goal';
      card.appendChild(html(
        '<div class="mev mev--' + item.type + '">' +
          '<span class="mev__minute">' + item.minute + '</span>' +
          icon(kind) +
          '<span class="mev__copy"><strong>' + item.who + '</strong><small>' + item.sub + '</small></span>' +
          (item.score
            ? '<span class="mev__score">' + item.score + '</span>'
            : '<img class="mev__crest" src="' + crest(item.team) + '" alt="' + clubName(item.team) + '">') +
        '</div>'
      ));
    });
    return [card];
  }

  /* ---------- Line-ups ---------- */

  var LINEUPS = {};
  LINEUPS[HOME] = {
    formation: '4-3-3',
    coach: 'Mikel Arteta',
    lines: [
      [['1', 'Raya']],
      [['4', 'White'], ['6', 'Gabriel'], ['2', 'Saliba'], ['35', 'Zinchenko']],
      [['5', 'Partey'], ['8', 'Ødegaard'], ['20', 'Jorginho']],
      [['7', 'Saka'], ['29', 'Havertz'], ['11', 'Martinelli']]
    ],
    subs: [['30', 'Ramsdale', 'GK'], ['18', 'Tomiyasu', 'DF'], ['12', 'Kiwior', 'DF'],
      ['21', 'Rice', 'MF'], ['19', 'Trossard', 'FW'], ['24', 'Nketiah', 'FW']]
  };
  LINEUPS[AWAY] = {
    formation: '4-3-3',
    coach: 'Enzo Maresca',
    lines: [
      [['1', 'Sánchez']],
      [['27', 'Gusto'], ['6', 'Silva'], ['26', 'Colwill'], ['3', 'Cucurella']],
      [['25', 'Caicedo'], ['8', 'Fernández'], ['14', 'Lavia']],
      [['20', 'Palmer'], ['15', 'Jackson'], ['11', 'Mudryk']]
    ],
    subs: [['13', 'Jörgensen', 'GK'], ['2', 'Disasi', 'DF'], ['21', 'Chalobah', 'DF'],
      ['10', 'Nkunku', 'MF'], ['7', 'Sterling', 'FW'], ['38', 'Madueke', 'FW']]
  };

  var lineupTeam = HOME;

  function lineupsTab() {
    var side = LINEUPS[lineupTeam];
    var out = [];

    var tabs = el('div', 'mlu-switch');
    [HOME, AWAY].forEach(function (slug) {
      var button = el('button', lineupTeam === slug ? 'is-on' : '');
      button.type = 'button';
      button.setAttribute('aria-pressed', String(lineupTeam === slug));
      var logo = document.createElement('img');
      logo.src = crest(slug);
      logo.alt = '';
      button.appendChild(logo);
      button.appendChild(document.createTextNode(clubName(slug)));
      button.addEventListener('click', function () {
        lineupTeam = slug;
        paintPanel('lineups');
      });
      tabs.appendChild(button);
    });
    out.push(tabs);

    out.push(html(
      '<div class="mlu-meta"><b>' + side.formation + '</b>' +
      '<span class="mlu-confirmed"><img src="assets/icons/check.svg" alt="">Confirmed line-up</span></div>'
    ));

    // the eleven, stood in the shape the formation names
    var pitch = el('div', 'mlu-pitch');
    side.lines.forEach(function (row) {
      var line = el('div', 'mlu-line');
      row.forEach(function (man) {
        var box = el('div', 'mlu-man');
        box.appendChild(el('span', 'mlu-man__shirt', man[0]));
        box.appendChild(el('span', 'mlu-man__name', man[1]));
        line.appendChild(box);
      });
      pitch.appendChild(line);
    });
    out.push(pitch);

    out.push(html('<div class="match-subhead"><b>Substitutes</b><small>' + side.subs.length + '</small></div>'));
    var subs = el('div', 'match-card');
    var list = el('div', 'mlu-list');
    side.subs.forEach(function (man) {
      list.appendChild(html(
        '<div class="mlu-row"><span class="mlu-row__no">' + man[0] + '</span>' +
        '<span class="mlu-row__name">' + man[1] + '</span>' +
        '<span class="mlu-row__pos">' + man[2] + '</span></div>'
      ));
    });
    subs.appendChild(list);
    out.push(subs);

    out.push(html(
      '<div class="match-card mlu-coach"><small>Coach</small><b>' + side.coach + '</b></div>'
    ));
    return out;
  }

  /* ---------- Stats ---------- */

  var STATS = [
    ['Possession', '58%', '42%', 58],
    ['Shots', '14', '9', 61],
    ['Shots on target', '6', '3', 67],
    ['Corners', '7', '4', 64],
    ['Fouls', '9', '13', 41],
    ['Offsides', '2', '4', 33],
    ['Yellow cards', '1', '2', 33],
    ['Red cards', '0', '1', 0]
  ];

  function statsTab() {
    var out = [];
    out.push(html(
      '<div class="mstat-legend">' +
        '<span><img src="' + crest(HOME) + '" alt="">' + clubShort(HOME) + '</span>' +
        '<span>' + clubShort(AWAY) + '<img src="' + crest(AWAY) + '" alt=""></span>' +
      '</div>'
    ));
    var card = el('div', 'match-card');
    STATS.forEach(function (row) {
      card.appendChild(html(
        '<div class="mstat"><div class="mstat__row">' +
          '<span class="mstat__value">' + row[1] + '</span>' +
          '<span class="mstat__label">' + row[0] + '</span>' +
          '<span class="mstat__value mstat__value--away">' + row[2] + '</span>' +
          '<span class="mstat__bar"><i style="width:' + row[3] + '%"></i><i style="width:' + (100 - row[3]) + '%"></i></span>' +
        '</div></div>'
      ));
    });
    out.push(card);
    return out;
  }

  /* ---------- H2H ---------- */

  var H2H = [
    ['21 Apr 2026', 'Chelsea 1 – 2 Arsenal', 'w'],
    ['03 Dec 2025', 'Arsenal 2 – 2 Chelsea', 'd'],
    ['14 Mar 2025', 'Arsenal 1 – 0 Chelsea', 'w'],
    ['27 Oct 2024', 'Chelsea 3 – 1 Arsenal', 'l'],
    ['09 Feb 2024', 'Arsenal 2 – 1 Chelsea', 'w']
  ];
  var FORM = {};
  FORM[HOME] = [
    ['28 Nov', 'Arsenal 3 – 0 Brighton', 'w'],
    ['23 Nov', 'Everton 1 – 1 Arsenal', 'd'],
    ['09 Nov', 'Arsenal 2 – 1 Newcastle', 'w'],
    ['02 Nov', 'Aston Villa 2 – 0 Arsenal', 'l'],
    ['26 Oct', 'Arsenal 4 – 1 Fulham', 'w']
  ];
  FORM[AWAY] = [
    ['29 Nov', 'Chelsea 2 – 2 Tottenham', 'd'],
    ['24 Nov', 'Leeds 0 – 3 Chelsea', 'w'],
    ['10 Nov', 'Chelsea 1 – 2 Man City', 'l'],
    ['03 Nov', 'Brentford 1 – 1 Chelsea', 'd'],
    ['27 Oct', 'Chelsea 3 – 0 Wolves', 'w']
  ];

  function h2hList(rows) {
    var card = el('div', 'match-card');
    rows.forEach(function (row) {
      card.appendChild(html(
        '<div class="mh2h"><span class="mh2h__date">' + row[0] + '</span>' +
        '<span class="mh2h__teams">' + row[1].replace(/\s\d+\s–\s\d+\s/, ' ') + '</span>' +
        '<span class="mh2h__score">' + (row[1].match(/\d+\s–\s\d+/) || [''])[0] + '</span>' +
        '<span class="mh2h__badge mh2h__badge--' + row[2] + '">' + row[2].toUpperCase() + '</span></div>'
      ));
    });
    return card;
  }

  function h2hTab() {
    var out = [];
    out.push(html('<div class="match-subhead"><b>Head to head</b><small>Last 5</small></div>'));
    out.push(h2hList(H2H));
    out.push(html('<div class="match-subhead"><b>' + clubName(HOME) + ' · recent form</b><small>Last 5</small></div>'));
    out.push(h2hList(FORM[HOME]));
    out.push(html('<div class="match-subhead"><b>' + clubName(AWAY) + ' · recent form</b><small>Last 5</small></div>'));
    out.push(h2hList(FORM[AWAY]));
    return out;
  }

  /* ---------- Table ---------- */

  var TABLE = [
    [1, 'liverpool', 'Liverpool', 14, '+19', 32],
    [2, HOME, 'Arsenal', 14, '+16', 30],
    [3, 'man-united', 'Manchester United', 14, '+9', 26],
    [4, AWAY, 'Chelsea', 14, '+8', 25],
    [5, 'bayern', 'Brighton', 14, '+4', 22],
    [6, 'dortmund', 'Aston Villa', 14, '+2', 21],
    [7, 'barcelona', 'Newcastle', 14, '-1', 18],
    [8, 'real-madrid', 'Fulham', 14, '-6', 15]
  ];

  function tableTab() {
    var out = [];
    out.push(html('<div class="match-subhead"><b>Premier League</b><small>After matchday 14</small></div>'));
    var rows = TABLE.map(function (row) {
      var here = row[1] === HOME || row[1] === AWAY;
      return '<tr' + (here ? ' class="is-here"' : '') + '>' +
        '<td>' + row[0] + '</td>' +
        '<td><span class="mtable__club"><img src="' + crest(row[1]) + '" alt=""><span>' + row[2] + '</span></span></td>' +
        '<td>' + row[3] + '</td><td>' + row[4] + '</td><td>' + row[5] + '</td></tr>';
    }).join('');
    out.push(html(
      '<div class="match-card"><table class="mtable">' +
        '<thead><tr><th>#</th><th>Club</th><th>P</th><th>GD</th><th>Pts</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div>'
    ));
    return out;
  }

  var BUILDERS = {
    events: eventsTab,
    lineups: lineupsTab,
    stats: statsTab,
    h2h: h2hTab,
    table: tableTab
  };

  var EMPTY = {
    events: ['No events yet', 'Nothing has happened in this match so far.'],
    lineups: ['Line-ups not announced yet', 'Both teams usually confirm about an hour before kick-off.'],
    stats: ['No stats yet', 'Numbers appear once the match is under way.'],
    h2h: ['No meetings on record', 'These two have not played each other before.'],
    table: ['No table for this competition', 'A cup tie does not carry a league table.']
  };


  /* =======================================================
     Tabs, and the state each one is shown in
     ======================================================= */

  var tabsStrip = $('[data-match-tabs]', screen);
  var tabButtons = $$('[data-match-tab]', screen);
  var panels = $$('[data-match-panel]', screen);
  var indicator = $('[data-match-tab-indicator]', screen);
  var activeTab = 'events';
  var panelState = 'content';     // content | loading | empty | error

  function panelFor(name) {
    return panels.filter(function (panel) { return panel.dataset.matchPanel === name; })[0];
  }

  function paintPanel(name) {
    var panel = panelFor(name);
    if (!panel) return;
    panel.replaceChildren();

    if (panelState === 'loading') {
      panel.appendChild(html(
        '<div class="msk"><i class="msk--block"></i><i></i><i></i><i class="msk--block"></i><i></i><i></i></div>'
      ));
      return;
    }
    if (panelState === 'empty') {
      var copy = EMPTY[name];
      panel.appendChild(html(
        '<div class="mstate"><strong>' + copy[0] + '</strong><p>' + copy[1] + '</p></div>'
      ));
      return;
    }
    if (panelState === 'error') {
      var box = html(
        '<div class="mstate mstate--error"><strong>Could not load this tab</strong>' +
        '<p>Something went wrong on the way. Try again.</p>' +
        '<button type="button" data-match-retry>Retry</button></div>'
      );
      panel.appendChild(box);
      // Retry only puts the filled example back — there is nothing to fetch
      $('[data-match-retry]', panel).addEventListener('click', function () {
        setState('content');
      });
      return;
    }

    BUILDERS[name]().forEach(function (node) { panel.appendChild(node); });
    panel.appendChild(el('p', 'match-updated', 'Updated 2 minutes ago'));
  }

  function moveIndicator() {
    if (!indicator) return;
    var button = tabButtons.filter(function (b) { return b.dataset.matchTab === activeTab; })[0];
    if (!button) return;
    var styles = window.getComputedStyle(button);
    var left = button.offsetLeft + (parseFloat(styles.paddingLeft) || 0);
    var width = button.offsetWidth - (parseFloat(styles.paddingLeft) || 0) - (parseFloat(styles.paddingRight) || 0);
    indicator.style.width = Math.max(0, width) + 'px';
    indicator.style.transform = 'translate3d(' + left + 'px, 0, 0)';
  }

  function setTab(name) {
    activeTab = name;
    tabButtons.forEach(function (button) {
      var on = button.dataset.matchTab === name;
      button.classList.toggle('is-active', on);
      button.setAttribute('aria-selected', String(on));
    });
    panels.forEach(function (panel) { panel.hidden = panel.dataset.matchPanel !== name; });
    paintPanel(name);
    moveIndicator();
  }

  function setState(next) {
    panelState = next;
    // Prepare adjacent pages as well, so they are visible while swiping.
    panels.forEach(function (panel) { paintPanel(panel.dataset.matchPanel); });
    $$('[data-match-state]').forEach(function (button) {
      button.classList.toggle('is-on', button.dataset.matchState === next);
    });
  }

  tabButtons.forEach(function (button) {
    button.addEventListener('click', function () { setTab(button.dataset.matchTab); });
  });
  // left and right walk the strip, the way a tablist should
  if (tabsStrip) {
    tabsStrip.addEventListener('keydown', function (event) {
      var step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      var index = tabButtons.map(function (b) { return b.dataset.matchTab; }).indexOf(activeTab);
      var next = tabButtons[(index + step + tabButtons.length) % tabButtons.length];
      next.focus();
      setTab(next.dataset.matchTab);
    });
  }


  /* =======================================================
     Opening the page from the rest of the prototype
     ======================================================= */

  var cameFrom = 'main';

  function open(name, from) {
    variant = VARIANTS[name] ? name : 'live';
    if (from) cameFrom = from;
    lineupTeam = HOME;
    answered = null;
    setState('content');
    renderHead();
    setTab('events');
    var scroller = $('[data-match-scroll]', screen);
    if (scroller) scroller.scrollTop = 0;
    if (T.go) T.go('live-match');
    window.requestAnimationFrame(moveIndicator);
  }

  T.openMatch = function (status, from) {
    open(BY_STATUS[status] || status || 'live', from);
  };

  /* Calendar rows and the Details chip on a pick card both carry the state
     they want the page dressed in. */
  document.addEventListener('click', function (event) {
    var trigger = event.target.closest('[data-open-match]');
    if (!trigger) return;
    event.preventDefault();
    open(BY_STATUS[trigger.getAttribute('data-open-match')] || 'upcoming', 'main');
  });

  var backButton = $('[data-match-back]', screen);
  if (backButton) {
    backButton.addEventListener('click', function () {
      if (T.go) T.go(cameFrom || 'main');
    });
  }

  // remember where the page was opened from, so Back has somewhere to go
  window.addEventListener('the90:screen', function (event) {
    if (event.detail === 'live-match') {
      renderHead();
      window.requestAnimationFrame(moveIndicator);
      return;
    }
    stopWindow();
    if (event.detail) cameFrom = event.detail;
  });
  window.addEventListener('resize', moveIndicator);


  /* =======================================================
     The demo switcher — a design control, not part of the app
     ======================================================= */

  var stage = document.querySelector('.stage');
  if (stage) {
    var demo = el('div', 'match-demo');
    demo.setAttribute('data-match-demo', '');

    var variantRow = el('div', 'match-demo__row');
    variantRow.appendChild(el('span', 'match-demo__label', 'Match header'));
    VARIANT_ORDER.forEach(function (name) {
      var button = el('button', variant === name ? 'is-on' : '', VARIANTS[name].label);
      button.type = 'button';
      button.dataset.matchVariantButton = name;
      button.addEventListener('click', function () {
        variant = name;
        answered = null;
        renderHead();
        $$('[data-match-variant-button]').forEach(function (other) {
          other.classList.toggle('is-on', other.dataset.matchVariantButton === name);
        });
      });
      variantRow.appendChild(button);
    });
    demo.appendChild(variantRow);

    var stateRow = el('div', 'match-demo__row');
    stateRow.appendChild(el('span', 'match-demo__label', 'Tab state'));
    [['content', 'With content'], ['loading', 'Loading'], ['empty', 'No data'], ['error', 'Error']]
      .forEach(function (pair) {
        var button = el('button', pair[0] === 'content' ? 'is-on' : '', pair[1]);
        button.type = 'button';
        button.dataset.matchState = pair[0];
        button.addEventListener('click', function () { setState(pair[0]); });
        stateRow.appendChild(button);
      });
    demo.appendChild(stateRow);

    demo.appendChild(el('p', 'match-demo__note',
      'Design examples only — the switcher is not part of the app. “No data” on Line-ups is the “not announced yet” case.'));
    stage.appendChild(demo);

    // it belongs to this page and nothing else
    window.addEventListener('the90:screen', function (event) {
      demo.classList.toggle('is-on', event.detail === 'live-match');
    });
  }

  renderHead();
  setTab('events');
})();
