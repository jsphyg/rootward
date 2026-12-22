// Roam: the world atlas and its geography quiz.
const $ = s => document.querySelector(s)
const esc = v => String(v).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const load = (key, empty) => { try { return JSON.parse(localStorage.getItem(key)) || empty } catch { return empty } }
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }

// "roam" keeps its original format (a list of explored country codes) so readers keep their progress.
const seen = new Set(load('roam', []))
// Missed questions, keyed "kind:code". The number counts right answers since the miss.
const misses = load('roamMisses', {})
const tally = () => { $('#count').textContent = seen.size + ' explored' }
tally()

const palette = ['#83bfa8', '#eac677', '#9bbac8', '#b4c786', '#dfa68d', '#bcb3d3']
const regions = ['World', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania']
// Longitude/latitude boxes to frame each region. Oceania turns the globe so the Pacific is in one piece.
const views = { Africa: [-20, -36, 52, 38], Americas: [-130, -56, -34, 62], Asia: [26, -11, 148, 55], Europe: [-25, 34, 45, 71], Oceania: [110, -47, 205, 15] }
const notes = { 'Somaliland': 'Somaliland lies on the Gulf of Aden in the Horn of Africa. Its main city is Hargeisa.', 'N. Cyprus': 'The northern part of Cyprus faces Turkey across the eastern Mediterranean.', 'Indian Ocean Ter.': 'These Australian territories include Christmas Island and the Cocos (Keeling) Islands in the Indian Ocean.', 'Siachen Glacier': 'This glacier lies high in the Karakoram range in disputed Kashmir.' }
const disputed = ['Somaliland', 'N. Cyprus', 'Siachen Glacier']
// Flags that look almost the same are never offered against each other.
const twins = [['TCD', 'ROU'], ['IDN', 'MCO']]
const ROUND = 10

const shuffle = list => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]] } return list }
const flag = c => 'flags/' + c.cca2.toLowerCase() + '.svg'
const capital = c => (c.capital || []).join(', ')
const plain = s => s.normalize('NFD').replace(/[^a-z]/gi, '').toLowerCase()
// Skip capital questions whose answer gives itself away, such as Monaco or Mexico City.
const askableCapital = c => c.capital?.length && !plain(capital(c)).includes(plain(c.name.common)) && !plain(c.name.common).includes(plain(capital(c)))
const tiny = c => c.latlng?.length && c.area < 5000

async function start() {
  const [world, data, facts] = await Promise.all(['countries-50m.json', 'countries.json', 'facts.json'].map(url => fetch(url).then(r => r.json())))
  const features = topojson.feature(world, world.objects.countries).features.filter(f => f.id != '010')
  const svg = d3.select('section svg'), g = svg.select('g'), proj = d3.geoEqualEarth(), path = d3.geoPath(proj)
  let w, h, k = 1, quiz = null, current = null
  const found = new Map(features.map(f => [f, data.find(c => c.ccn3 && c.ccn3 === f.id) || data.find(c => c.name.common === f.properties.name)]))
  const lookup = f => found.get(f)
  const choices = data.filter(c => c.ccn3 != '010' && c.latlng?.length).sort((a, b) => a.name.common.localeCompare(b.name.common))
  const countries = choices.filter(c => c.independent)

  const zoom = d3.zoom().scaleExtent([1, 220]).on('zoom', e => { k = e.transform.k; g.attr('transform', e.transform); sizeDots() })
  svg.call(zoom).on('dblclick.zoom', null)
  const grid = g.append('path').datum(d3.geoGraticule().step([30, 30])()).attr('stroke', '#badbdf').attr('fill', 'none').attr('stroke-width', .65)
  const lands = g.selectAll('.land').data(features).join('path').attr('class', 'land')
    .on('click', (e, f) => pick(lookup(f), f))
    .on('mouseenter', (e, f) => { $('#hint').textContent = quiz ? '' : lookup(f)?.name.common || f.properties.name })
    .on('mouseleave', () => { $('#hint').textContent = '' })
  const dots = g.append('g')
  const sizeDots = () => dots.selectAll('circle').attr('r', 6 / k).attr('stroke-width', 1.5 / k)

  // A tap on the map answers a question, opens a country, or does nothing while the quiz is being set up.
  function pick(c, f) {
    if (quiz) tap(c, f)
    else if (!document.body.classList.contains('quizzing')) show(c, f)
  }

  // Small countries are hard to hit, so they get a dot: in quizzes all of them, otherwise the explored ones.
  function paint() {
    lands.classed('seen', f => seen.has(lookup(f)?.cca3)).attr('fill', (f, i) => palette[i % palette.length])
    const list = choices.filter(c => tiny(c) && (quiz ? c.independent : seen.has(c.cca3) || c === current))
    dots.selectAll('circle').data(list, c => c.cca3).join('circle').attr('class', 'dot')
      .classed('seen', c => seen.has(c.cca3))
      .classed('right', c => quiz?.right === c).classed('wrong', c => quiz?.wrong === c)
      .attr('cx', c => proj([c.latlng[1], c.latlng[0]])[0]).attr('cy', c => proj([c.latlng[1], c.latlng[0]])[1])
      .on('click', (e, c) => pick(c))
    sizeDots()
  }

  function frame(region) {
    w = $('section svg').clientWidth; h = $('section svg').clientHeight
    proj.rotate([region === 'Oceania' ? -155 : 0, 0]).fitExtent([[6, 6], [w - 6, h - 6]], { type: 'Sphere' })
    g.selectAll('path').attr('d', path)
    paint()
    const box = views[region]
    let t = d3.zoomIdentity
    if (box) {
      const [x0, y0, x1, y1] = box, points = []
      for (let i = 0; i <= 8; i++) for (let j = 0; j <= 8; j++) points.push(proj([x0 + (x1 - x0) * i / 8, y0 + (y1 - y0) * j / 8]))
      const [ax, bx] = d3.extent(points, p => p[0]), [ay, by] = d3.extent(points, p => p[1])
      const s = Math.max(1, .95 * Math.min(w / (bx - ax), h / (by - ay)))
      t = d3.zoomIdentity.translate(w / 2, h / 2).scale(s).translate(-(ax + bx) / 2, -(ay + by) / 2)
    }
    svg.interrupt().call(zoom.transform, t)
  }

  function focus(c, f) {
    if (!c.latlng?.length) return
    const [x, y] = proj([c.latlng[1], c.latlng[0]]), s = Math.max(2, Math.min(50, 2300 / Math.sqrt(c.area || 1)))
    svg.call(zoom.transform, d3.zoomIdentity.translate(w / 2, h / 2).scale(s).translate(-x, -y))
  }

  const reset = () => frame(quiz ? quiz.region : 'World')
  reset()
  // Phones resize when the address bar hides, so only a change of width redraws the map.
  let width = innerWidth
  addEventListener('resize', () => { if (innerWidth !== width || innerWidth > 760) { width = innerWidth; reset() } })
  $('#reset').onclick = reset
  $('#plus').onclick = () => svg.call(zoom.scaleBy, 1.7)
  $('#minus').onclick = () => svg.call(zoom.scaleBy, 1 / 1.7)

  for (const c of choices) $('#names').append(new Option(c.name.common, c.name.common))
  function find() {
    const typed = $('#search').value.trim().toLowerCase()
    const c = choices.find(c => [c.name.common, c.cca2, c.cca3].some(n => n.toLowerCase() === typed))
    if (c) show(c)
  }
  $('#search').onchange = find
  $('#search').onkeydown = e => { if (e.key === 'Enter') find() }
  $('#random').onclick = () => {
    let pool = countries.filter(c => !seen.has(c.cca3))
    if (!pool.length) pool = choices
    show(pool[Math.floor(Math.random() * pool.length)])
  }

  const row = (label, v) => v ? '<article><small>' + label + '</small><p>' + esc(v) + '</p></article>' : ''

  function show(c, f) {
    const name = c?.name.common || f.properties.name
    $('#search').value = ''
    seen.add(c?.cca3 || name); save('roam', [...seen]); tally()
    const locate = !f
    f = f || features.find(x => lookup(x) === c)
    current = c
    lands.classed('active', x => x === f)
    paint()
    if (locate && c) focus(c)
    const neighbors = (c?.borders || []).map(id => data.find(a => a.cca3 === id)?.name.common).filter(Boolean)
    const fact = facts[c?.cca3] || {}
    let body
    if (c) {
      const where = c.subregion || c.region
      const borders = neighbors.length ? 'It shares land borders with ' + new Intl.ListFormat('en').format(neighbors.slice(0, 3)) + (neighbors.length > 3 ? ' and ' + (neighbors.length - 3) + ' more countries' : '') + '.' : 'It has no listed land borders.'
      body = '<p>' + esc(name + ' is in ' + where + '. ' + borders) + '</p>'
        + row('Capital', capital(c))
        + row('Languages', Object.values(c.languages || {}).join(', '))
        + row('Currency', Object.values(c.currencies || {}).map(v => v.name).join(', '))
        + row('Area', c.area && c.area.toLocaleString() + ' km²')
        + row('People', fact.people) + row('The land', fact.land) + row('Weather', fact.weather) + row('Highest point', fact.peak)
        + row('Farms grow', fact.grows) + row('Sells abroad', fact.sells) + row('Good to know', fact.know) + row('A bit of history', fact.history)
        + (facts[c.cca3] ? '<p style="font-size:13px">Life and land facts: CIA World Factbook, final archive. Figures may be out of date.</p>' : '')
    } else body = '<p>' + esc(notes[name] || 'Separate map boundary.') + '</p>'
    $('#info').innerHTML = (c ? '<img alt="" onerror="this.remove()" src="' + flag(c) + '"><small>' + esc(c.subregion || c.region) + '</small>' : '')
      + '<h1>' + esc(name) + '</h1>' + body
      + '<p><a target="_blank" rel="noopener" href="https://en.wikipedia.org/wiki/' + encodeURIComponent(name) + '">Read more ↗</a></p>'
    $('#info').scrollTop = 0
  }

  // ---- Quiz ----
  const picked = { kind: 'find', region: 'World' }
  const kinds = { find: 'Find on map', flag: 'Flags', capital: 'Capitals', mix: 'Mix' }
  const inRegion = (c, region) => region === 'World' || c.region === region
  const eligible = (c, kind) => kind !== 'capital' || askableCapital(c)
  const missed = region => Object.keys(misses).map(key => { const [kind, code] = key.split(':'); return { kind, c: countries.find(c => c.cca3 === code) } }).filter(q => q.c && inRegion(q.c, region))
  const top = () => { $('#info').scrollTop = 0; if (innerWidth <= 760) scrollTo(0, 0) }

  // Phones give the map less room when the answer is picked from a list.
  const choosing = on => document.body.classList.toggle('choosing', on)

  function menu() {
    quiz = null; current = null
    choosing(false)
    document.body.classList.add('quizzing')
    lands.classed('active right wrong', false)
    $('#quiz').textContent = 'Exit quiz'
    const group = (name, values) => '<div class="row">' + Object.entries(values).map(([v, label]) => '<button data-' + name + '="' + v + '" aria-pressed="' + (picked[name] === v) + '">' + label + '</button>').join('') + '</div>'
    const waiting = missed(picked.region).length
    $('#info').innerHTML = '<h2>What do you want to practice?</h2>' + group('kind', kinds) + '<small>Where</small>' + group('region', Object.fromEntries(regions.map(r => [r, r])))
      + '<div class="row"><button class="go" id="begin">Start ' + ROUND + ' questions</button>' + (waiting ? '<button id="again">Practice missed (' + waiting + ')</button>' : '') + '</div>'
      + '<p>A question you miss comes back until you get it right twice.</p>'
    for (const name of ['kind', 'region']) for (const b of document.querySelectorAll('[data-' + name + ']')) b.onclick = () => { picked[name] = b.dataset[name]; menu(); if (name === 'region') frame(picked.region) }
    $('#begin').onclick = () => begin(false)
    if (waiting) $('#again').onclick = () => begin(true)
    frame(picked.region); top()
  }

  function begin(onlyMissed) {
    const { kind, region } = picked
    const make = (c, kind) => ({ c, kind: kind === 'mix' ? shuffle(['find', 'flag', 'capital'].filter(x => eligible(c, x)))[0] : kind })
    let queue
    if (onlyMissed) queue = shuffle(missed(region)).slice(0, ROUND)
    else {
      // Up to four earlier misses of this type, then fresh countries.
      const old = shuffle(missed(region).filter(q => kind === 'mix' || q.kind === kind)).slice(0, 4)
      const used = new Set(old.map(q => q.c))
      const fresh = shuffle(countries.filter(c => inRegion(c, region) && eligible(c, kind) && !used.has(c))).slice(0, ROUND - old.length)
      queue = shuffle([...old, ...fresh.map(c => make(c, kind))])
    }
    quiz = { region, queue, total: queue.length, firstTry: 0, asked: new Set(), done: 0 }
    ask()
  }

  function ask() {
    const q = quiz.queue.shift()
    if (!q) return finish()
    quiz.q = q; quiz.answered = false; quiz.right = quiz.wrong = null
    lands.classed('right wrong', false)
    const { c, kind } = q
    choosing(kind !== 'find')
    frame(quiz.region)
    let body
    if (kind === 'find') body = '<h2>Find ' + esc(c.name.common) + '</h2><p>Tap it on the map. Pinch or press + to zoom in.</p>'
    else {
      const banned = twins.filter(pair => pair.includes(c.cca3)).flat()
      // Wrong choices come from the same part of the world first, which makes a better question.
      const others = countries.filter(o => o !== c && !banned.includes(o.cca3) && (kind === 'flag' || askableCapital(o)) && capital(o) !== capital(c))
      const near = shuffle(others.filter(o => o.region === c.region)), far = shuffle(others.filter(o => o.region !== c.region))
      const options = shuffle([c, ...near.concat(far).slice(0, 3)])
      body = (kind === 'flag' ? '<h2>Whose flag is this?</h2><img class="flag" alt="Flag to identify" src="' + flag(c) + '">' : '<h2>What is the capital of ' + esc(c.name.common) + '?</h2>')
        + '<div class="choices">' + options.map(o => '<button data-code="' + o.cca3 + '">' + esc(kind === 'flag' ? o.name.common : capital(o)) + '</button>').join('') + '</div>'
    }
    $('#info').innerHTML = '<small>Question ' + (quiz.done + 1) + ' of ' + (quiz.done + 1 + quiz.queue.length) + '</small>' + body + '<div id="verdict" role="status"></div><div class="row" id="after"></div>'
    for (const b of document.querySelectorAll('[data-code]')) b.onclick = () => {
      if (quiz.answered) return
      const right = b.dataset.code === c.cca3
      for (const o of document.querySelectorAll('[data-code]')) { o.disabled = true; if (o.dataset.code === c.cca3) o.classList.add('right') }
      if (!right) b.classList.add('wrong')
      answer(right, right ? '' : 'It is ' + (kind === 'flag' ? c.name.common : capital(c)) + '.')
    }
    top()
  }

  // A tap on the map during a "find" question.
  function tap(c, f) {
    if (!quiz?.q || quiz.q.kind !== 'find' || quiz.answered) return
    if (f && disputed.includes(f.properties.name)) { $('#verdict').textContent = 'That area is disputed. Tap somewhere else.'; return }
    const want = quiz.q.c, right = c === want
    quiz.right = want; quiz.wrong = right ? null : c || null
    lands.classed('right', x => lookup(x) === want).classed('wrong', x => !right && (c ? lookup(x) === c : x === f))
    paint()
    if (!right) focus(want)
    answer(right, right ? '' : 'You tapped ' + (c?.name.common || f.properties.name) + '. ' + want.name.common + ' is in green.')
  }

  function answer(right, explain) {
    const q = quiz.q, key = q.kind + ':' + q.c.cca3, first = !quiz.asked.has(key)
    quiz.answered = true; quiz.asked.add(key); quiz.done++
    if (right) {
      if (first) quiz.firstTry++
      if (key in misses && ++misses[key] >= 2) delete misses[key]
    } else {
      misses[key] = 0
      // Ask it again after a couple of other questions, at most twice more in this round.
      q.tries = (q.tries || 0) + 1
      if (q.tries < 3) quiz.queue.splice(Math.min(2, quiz.queue.length), 0, q)
    }
    save('roamMisses', misses)
    seen.add(q.c.cca3); save('roam', [...seen]); tally()
    $('#verdict').textContent = right ? '✓ Correct' : '✗ Not quite. ' + explain
    $('#after').innerHTML = '<button class="go" id="next">' + (quiz.queue.length ? 'Next' : 'See score') + '</button><button id="about">About ' + esc(q.c.name.common) + '</button>'
    $('#next').onclick = ask
    $('#about').onclick = () => {
      // Read about the country, then come back to the same place in the round.
      const panel = [...$('#info').childNodes], mine = quiz
      const view = d3.zoomTransform(svg.node())
      quiz = null; show(q.c); quiz = mine
      $('#info').insertAdjacentHTML('afterbegin', '<div class="row"><button class="go" id="back">← Back to quiz</button></div>')
      $('#back').onclick = () => { $('#info').replaceChildren(...panel); current = null; lands.classed('active', false); paint(); svg.call(zoom.transform, view); top() }
      top()
    }
    $('#next').scrollIntoView({ block: 'nearest' })
  }

  function finish() {
    const total = quiz.total, score = quiz.firstTry, waiting = missed(quiz.region).length
    quiz.q = null
    choosing(false)
    frame(quiz.region)
    $('#info').innerHTML = '<small>Round finished</small><h1>' + score + ' of ' + total + '</h1><p>' + (score === total ? 'All right the first time.' : 'right on the first try.') + '</p>'
      + '<div class="row"><button class="go" id="more">Another round</button>' + (waiting ? '<button id="again">Practice missed (' + waiting + ')</button>' : '') + '<button id="change">Change quiz</button></div>'
    $('#more').onclick = () => begin(false)
    if (waiting) $('#again').onclick = () => begin(true)
    $('#change').onclick = menu
    top()
  }

  function leave() {
    quiz = null; current = null
    document.body.classList.remove('quizzing', 'choosing')
    lands.classed('active right wrong', false)
    $('#quiz').textContent = 'Quiz me'
    $('#info').innerHTML = '<small>Explore the world</small><h1>Where next?</h1><p>Pick a country on the map. Countries you have explored are in color.</p>'
    frame('World'); top()
  }

  $('#quiz').onclick = () => document.body.classList.contains('quizzing') ? leave() : menu()
  $('#status').remove()
}
start().catch(e => { $('#status').textContent = 'Map unavailable. Check your internet connection and reload.'; console.error(e) })
