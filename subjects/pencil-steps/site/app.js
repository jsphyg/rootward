/* Pencil Steps: the lessons, the eye games and the daily sketch. Scores and progress stay in this browser. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', main = document.getElementById('main'), uid = 0;
  function el(tag, a, kids) {
    var n = document.createElement(tag), k;
    for (k in a || {}) { if (k === 'text') n.textContent = a[k]; else if (k.slice(0, 2) === 'on') n[k] = a[k]; else n.setAttribute(k, a[k]); }
    (kids || []).forEach(function (c) { if (c) n.append(c); });
    return n;
  }
  function svg(tag, a, kids) { var n = document.createElementNS(NS, tag), k; for (k in a || {}) n.setAttribute(k, a[k]); (kids || []).forEach(function (c) { n.appendChild(c); }); return n; }
  function p(text, cls) { return el('p', { class: cls || '', text: text }); }
  function why(text) { return el('p', { class: 'why' }, [el('b', { text: 'Why: ' }), text]); }
  function button(text, fn, go) { return el('button', { type: 'button', class: go ? 'go' : '', text: text, onclick: fn }); }
  function row(kids) { return el('div', { class: 'row' }, kids); }
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function rand(a, b) { return a + Math.random() * (b - a); }

  /* ---------- the front page ---------- */
  function home() {
    var at = load('ps.at', {});
    function link(href, name, about) { return el('a', { href: href }, [el('strong', { text: name }), el('span', { text: about })]); }
    main.append(el('h1', { text: 'Pencil Steps' }), p('Draw on real paper, one line at a time, and know why you draw each one. Get a pencil, an eraser and any sheet of paper.', 'muted'),
      el('h2', { text: 'Lessons' }), el('nav', { class: 'list' }, LESSONS.map(function (l) {
        var n = at[l.id] | 0;
        return link('#lesson-' + l.id, l.name, l.about + (n >= l.steps.length - 1 ? ' Finished.' : n ? ' You are on step ' + (n + 1) + '.' : ''));
      })),
      el('h2', { text: 'Train your eye' }), el('nav', { class: 'list' }, [link('#drills', 'Eye games', 'Angles, proportions and shading, scored out of 100.'), link('#daily', 'Today’s sketch', 'One small thing to draw, with one tip.')]));
  }

  /* ---------- a lesson ---------- */
  function toneNode(t, fresh) {
    var id = 'c' + (++uid), g = svg('g', {}), defs = svg('defs', {}), clip = svg('clipPath', { id: id }, [svg('path', { d: t.d })]), lines = svg('g', { class: 'tone' + (fresh ? ' fade' : ''), 'stroke-width': 1.6, opacity: t.o, 'clip-path': 'url(#' + id + ')' }), i;
    defs.appendChild(clip);
    var turned = svg('g', { transform: 'rotate(' + t.a + ' 200 200)' });
    for (i = -100; i < 500; i += t.gap) turned.appendChild(svg('path', { d: 'M-100 ' + i + 'H500' }));
    lines.appendChild(turned);
    if (t.hole) {
      var m = 'm' + uid;
      defs.appendChild(svg('mask', { id: m, maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: 400, height: 400 }, [svg('rect', { width: 400, height: 400, fill: '#fff' }), svg('circle', { cx: t.hole[0], cy: t.hole[1], r: t.hole[2], fill: '#000' })]));
      g.setAttribute('mask', 'url(#' + m + ')');
    }
    if (t.clip) {
      var c2 = 'k' + uid;
      defs.appendChild(svg('clipPath', { id: c2 }, [svg('path', { d: t.clip })]));
      g.setAttribute('clip-path', 'url(#' + c2 + ')');
    }
    g.appendChild(defs); g.appendChild(lines);
    return g;
  }
  function sheet(lesson, upto) {
    var s = svg('svg', { viewBox: '0 0 400 400', class: 'paper', role: 'img', 'aria-label': lesson.name + ', the drawing after step ' + (upto + 1) });
    var under = svg('g', {}), tones = svg('g', {}), guides = svg('g', {}), lines = svg('g', {}), erased = -1;
    lesson.steps.forEach(function (st, i) { if (st.erase && i <= upto) erased = i; });
    lesson.steps.slice(0, upto + 1).forEach(function (st, i) {
      var fresh = i === upto;
      (st.tone || []).forEach(function (t) { (t.under ? under : tones).appendChild(toneNode(t, fresh)); });
      if (i >= erased) (st.guide || []).forEach(function (d) { guides.appendChild(svg('path', { d: d, class: 'guide' + (fresh ? ' draw' : ''), pathLength: 1 })); });
      (st.line || []).forEach(function (d) { lines.appendChild(svg('path', { d: d, class: 'lead' + (fresh ? ' new draw' : ''), pathLength: 1 })); });
    });
    [under, tones, guides, lines].forEach(function (g) { s.appendChild(g); });
    return s;
  }
  function lesson(l) {
    var at = load('ps.at', {}), i = Math.min(l.steps.length - 1, at[l.id] | 0), box = el('div');
    function paint() {
      var st = l.steps[i], last = i === l.steps.length - 1;
      at[l.id] = i; save('ps.at', at);
      var back = button('Back', function () { i--; paint(); }); back.disabled = i === 0;
      box.replaceChildren(p(l.name + ': step ' + (i + 1) + ' of ' + l.steps.length, 'muted'), sheet(l, i), el('h2', { text: st.t }), p(st.do), why(st.why),
        row([back, button('Show me again', paint), last ? button('Start over', function () { i = 0; paint(); }, true) : button('Next', function () { i++; paint(); }, true)]),
        p(st.guide && !st.line ? 'Draw these lines faintly. They get rubbed out later.' : last ? 'Compare yours with this one. Pick one thing to watch next time.' : 'The blue lines are the new ones.', 'muted'));
    }
    main.append(el('h1', { text: l.name }), box); paint();
  }

  /* ---------- eye games ---------- */
  var ROUNDS = 8;
  var GAMES = {
    angle: ['Angles', 'Copy the lean of a line.', 'Many drawings go wrong because a slant is a little off. A small tilt at the start becomes a big gap at the end of a long line.'],
    size: ['Proportions', 'Make a shape with the same balance of height and width.', 'Your drawing can be any size. It looks right when the parts keep the same balance, like a photo shrunk evenly.'],
    shade: ['Shading', 'Match a gray, and find the lit side of a ball.', 'Shading works by getting grays in the right order. A gray looks lighter or darker depending on what is around it.']
  };
  function drills() {
    var scores = load('ps.scores', {}), stage = el('div'), run = null;
    function menu() {
      stage.replaceChildren(p('Three short games, ' + ROUNDS + ' goes each.', 'muted'));
      Object.keys(GAMES).forEach(function (k) {
        var s = scores[k], b = button('Play ' + GAMES[k][0], function () { run = { k: k, n: 0, total: 0 }; next(); }, true);
        stage.append(el('h2', { text: GAMES[k][0] }), p(GAMES[k][1]), why(GAMES[k][2]), s ? p('Last: ' + s.last + '. Best: ' + s.best + '.', 'muted') : '', row([b]));
      });
    }
    function next() {
      if (run.n === ROUNDS) return end();
      stage.replaceChildren(p(GAMES[run.k][0] + ': ' + (run.n + 1) + ' of ' + ROUNDS, 'muted'));
      ({ angle: angle, size: size, shade: run.n % 2 ? light : gray })[run.k]();
    }
    function answer(score, say) {
      run.n++; run.total += score;
      var b = button(run.n === ROUNDS ? 'See my score' : 'Next', next, true);
      stage.append(el('p', { class: 'say', role: 'status', text: say + ' ' + Math.round(score) + ' points.' }), row([b])); b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest' });
    }
    function end() {
      var avg = Math.round(run.total / ROUNDS), k = run.k, s = scores[k] || { best: 0 };
      s.last = avg; s.best = Math.max(s.best, avg); scores[k] = s; save('ps.scores', scores);
      stage.replaceChildren(el('p', { class: 'big', text: avg + ' out of 100' }), p(avg >= 85 ? 'Sharp eye.' : avg >= 65 ? 'Good. Try to beat it.' : 'This gets better fast. Try again tomorrow.'), p('Best so far: ' + s.best + '.', 'muted'),
        row([button('Play again', function () { run = { k: k, n: 0, total: 0 }; next(); }, true), button('Other games', menu)]));
    }
    function pad(label) { return svg('svg', { viewBox: '0 0 200 200', class: 'paper', role: 'img', 'aria-label': label }); }
    function dragOn(s, fn) {
      var down = false;
      function at(e) { var r = s.getBoundingClientRect(); fn((e.clientX - r.left) / r.width * 200, (e.clientY - r.top) / r.height * 200); }
      s.addEventListener('pointerdown', function (e) { down = true; try { s.setPointerCapture(e.pointerId); } catch (x) {} at(e); });
      s.addEventListener('pointermove', function (e) { if (down) at(e); });
      s.addEventListener('pointerup', function () { down = false; }); s.addEventListener('pointercancel', function () { down = false; });
    }
    function stroke(color, extra) { return Object.assign({ stroke: 'var(' + color + ')', 'stroke-width': 4, 'stroke-linecap': 'round', fill: 'none' }, extra || {}); }
    function ends(line, deg) { var a = deg * Math.PI / 180, x = Math.cos(a) * 75, y = Math.sin(a) * 75; line.setAttribute('x1', 100 - x); line.setAttribute('y1', 100 + y); line.setAttribute('x2', 100 + x); line.setAttribute('y2', 100 - y); }
    function angle() {
      var want = rand(4, 176), got = null, locked = false, a = pad('The line to copy'), b = pad('Your line. Drag to turn it.'), la = svg('line', stroke('--lead')), lb = svg('line', stroke('--you'));
      ends(la, want); a.appendChild(la); b.appendChild(lb);
      var slide = el('input', { type: 'range', min: 0, max: 179, value: 0, 'aria-label': 'Turn your line', oninput: function () { turn(+slide.value); } });
      var done = button('Check', function () {
        locked = true; done.disabled = slide.disabled = true;
        var t = svg('line', stroke('--true', { 'stroke-dasharray': '7 6' })); ends(t, want); b.appendChild(t);
        var d = Math.abs(got - want); d = Math.min(d, 180 - d);
        answer(Math.max(0, 100 - d * 5), 'You were ' + Math.round(d) + ' degrees off. The dashed line is the true one.');
      }, true);
      function turn(deg) { if (locked) return; got = (deg + 360) % 180; ends(lb, got); slide.value = Math.round(got); done.disabled = false; }
      dragOn(b, function (x, y) { turn(Math.atan2(100 - y, x - 100) * 180 / Math.PI); });
      done.disabled = true;
      stage.append(p('Drag on the right square until your line leans like the left one.'), el('div', { class: 'pair' }, [a, b]), slide, row([done]));
    }
    function size() {
      var w = rand(60, 160), h = rand(40, 160), ratio = h / w, bw = Math.min(rand(50, 110), 180 / ratio), got = null, locked = false;
      var a = pad('The shape to copy'), b = pad('Your shape. Drag up or down to set its height.'), you = svg('rect', stroke('--you', { x: 100 - bw / 2, width: bw, y: 190, height: 0 }));
      a.appendChild(svg('rect', stroke('--lead', { x: 100 - w / 2, y: 190 - h, width: w, height: h }))); b.appendChild(you);
      var slide = el('input', { type: 'range', min: 4, max: 186, value: 4, 'aria-label': 'Height of your shape', oninput: function () { set(+slide.value); } });
      var done = button('Check', function () {
        locked = true; done.disabled = slide.disabled = true;
        b.appendChild(svg('rect', stroke('--true', { 'stroke-dasharray': '7 6', x: 100 - bw / 2, width: bw, y: 190 - bw * ratio, height: bw * ratio })));
        var off = (got / bw - ratio) / ratio * 100;
        answer(Math.max(0, 100 - Math.abs(off) * 4), Math.abs(off) < 2 ? 'Spot on.' : 'Yours was ' + Math.round(Math.abs(off)) + '% too ' + (off > 0 ? 'tall' : 'short') + '. The dashed box is right.');
      }, true);
      function set(v) { if (locked) return; got = Math.max(4, Math.min(186, v)); you.setAttribute('y', 190 - got); you.setAttribute('height', got); slide.value = Math.round(got); done.disabled = false; }
      dragOn(b, function (x, y) { set(190 - y); });
      done.disabled = true;
      stage.append(p('The right shape has a different width. Drag to set its height so it has the same balance as the left one.'), el('div', { class: 'pair' }, [a, b]), slide, row([done]));
    }
    function tone(i) { var v = Math.round(242 - (i - 1) * 27); return 'rgb(' + v + ',' + v + ',' + v + ')'; }
    function gray() {
      var want = 1 + Math.floor(Math.random() * 9), around = 1 + (want + 1 + Math.floor(Math.random() * 6)) % 9, locked = false;
      var a = pad('A gray square to match'); a.append(svg('rect', { width: 200, height: 200, fill: tone(around) }), svg('rect', { x: 65, y: 65, width: 70, height: 70, fill: tone(want) }));
      var steps = el('div', { class: 'steps9' });
      for (var i = 1; i <= 9; i++) (function (i) {
        var b = button(String(i), function () {
          if (locked) return; locked = true; b.classList.add('mine'); steps.children[want - 1].classList.add('right');
          answer(Math.max(0, 100 - Math.abs(i - want) * 35), i === want ? 'Right, it is ' + want + '.' : 'It is ' + want + '. You picked ' + i + '.');
        });
        b.style.background = tone(i); b.style.color = i > 5 ? '#fff' : '#111'; steps.append(b);
      })(i);
      stage.append(p('Which number is the middle square? 1 is lightest, 9 is darkest. Squint to help.'), el('div', { class: 'pair one' }, [a]), steps);
    }
    function light() {
      var dirs = [['upper left', 0.28, 0.28], ['upper right', 0.72, 0.28], ['lower left', 0.28, 0.72], ['lower right', 0.72, 0.72]], want = Math.floor(Math.random() * 4), locked = false, balls = [];
      dirs.forEach(function (d, i) {
        var id = 'g' + (++uid), s = svg('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, [svg('defs', {}, [svg('radialGradient', { id: id, cx: d[1], cy: d[2], r: 0.75 }, [svg('stop', { offset: '0', 'stop-color': '#f4f4f4' }), svg('stop', { offset: '.55', 'stop-color': '#8d8d8d' }), svg('stop', { offset: '1', 'stop-color': '#2c2c2c' })])]), svg('circle', { cx: 50, cy: 50, r: 46, fill: 'url(#' + id + ')' })]);
        var b = el('button', { type: 'button', 'aria-label': 'Ball lit from the ' + d[0], onclick: function () {
          if (locked) return; locked = true; b.classList.add('mine'); balls[want].classList.add('right');
          answer(i === want ? 100 : 0, i === want ? 'Right.' : 'The one with the green ring is lit from the ' + dirs[want][0] + '. The bright spot faces the light.');
        } }, [s]);
        balls.push(b);
      });
      stage.append(p('The light comes from the ' + dirs[want][0] + '. Tap the ball that shows it.'), el('div', { class: 'balls' }, balls.slice().sort(function () { return Math.random() - 0.5; })));
    }
    main.append(el('h1', { text: 'Eye games' }), stage); menu();
  }

  /* ---------- the daily sketch ---------- */
  function daily() {
    var d = new Date(), today = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5), log = load('ps.daily', { done: [], day: 0, skip: 0 }), box = el('div');
    if (log.day !== today) { log.day = today; log.skip = 0; }
    function streak() { var n = 0, q = log.done.indexOf(today) >= 0 ? today : today - 1; while (log.done.indexOf(q) >= 0) { n++; q--; } return n; }
    function paint() {
      var t = DAILY[(today + log.skip) % DAILY.length], did = log.done.indexOf(today) >= 0, n = streak();
      box.replaceChildren(el('h2', { text: t[0] }), el('p', null, [el('b', { text: 'Tip: ' }), t[1]]), why(t[2]), p('About ten minutes. It does not need to be good.', 'muted'),
        did ? '' : row([button('I drew it', function () { log.done = log.done.concat(today).slice(-400); save('ps.daily', log); paint(); }, true), button('Something else', function () { log.skip++; save('ps.daily', log); paint(); })]),
        p((did ? 'Done for today. ' : '') + (n ? n + (n === 1 ? ' day' : ' days') + ' in a row.' : 'Draw today to start a streak.'), 'say'));
    }
    main.append(el('h1', { text: 'Today’s sketch' }), box); paint();
  }

  function route() {
    var h = location.hash.slice(1), l = LESSONS.filter(function (x) { return 'lesson-' + x.id === h; })[0];
    main.replaceChildren(); window.scrollTo(0, 0);
    if (l) lesson(l); else if (h === 'drills') drills(); else if (h === 'daily') daily(); else home();
  }
  window.addEventListener('hashchange', route); route();
})();
