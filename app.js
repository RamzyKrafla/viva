var SCIENCE = { ma1: 1, ma2: 1, py1: 1, py2: 1, bi1: 1, bi2: 1, bi3: 1 };
var GROUPS = [
  { title: "Maps", layers: [
    ["flag-name", "Name the flag"],
    ["flag-pic", "Pick the flag"],
    ["flag-region", "Where the flag sits"],
    ["capitals", "Capitals"],
    ["geo-people", "Population"],
    ["geo-size", "Land area"],
    ["geo-land", "Land and water"]
  ]},
  { title: "World, from the start", layers: [
    ["w1", "First cities"],
    ["w2", "Greece and Rome"],
    ["w3", "Faiths and late empires"],
    ["w4", "The medieval world"],
    ["w5", "Print, ocean, state"],
    ["w6", "Industry and empire"],
    ["w7", "1914 to 1945"],
    ["w8", "Since 1945"]
  ]},
  { title: "France", layers: [
    ["fr1", "Before 1789"],
    ["fr2", "Revolution and Napoleon"],
    ["fr3", "To the Liberation"],
    ["fr4", "Since 1945"]
  ]},
  { title: "Egypt", layers: [
    ["eg1", "The kingdoms"],
    ["eg2", "Greeks, Romans, Copts"],
    ["eg3", "Cairo and the sultans"],
    ["eg4", "Since Napoleon"]
  ]},
  { title: "Switzerland", layers: [
    ["ch1", "The old confederacy"],
    ["ch2", "The federal state"],
    ["ch3", "How it is run"]
  ]},
  { title: "United States", layers: [
    ["us1", "The founding"],
    ["us2", "The nineteenth century"],
    ["us3", "The twentieth century"],
    ["us4", "How it is run"]
  ]},
  { title: "Britain", layers: [
    ["uk1", "To 1688"],
    ["uk2", "Empire and industry"],
    ["uk3", "Since 1914"],
    ["uk4", "How it is run"]
  ]},
  { title: "The sciences together", special: "sciences", name: "Physics, mathematics, biology" },
  { title: "Mathematics", layers: [
    ["ma1", "Number and proof"],
    ["ma2", "Change and chance"]
  ]},
  { title: "Geometry", layers: [
    ["ge1", "The plane"],
    ["ge2", "On the figure"]
  ]},
  { title: "Physics", layers: [
    ["py1", "Motion"],
    ["py2", "Light and matter"]
  ]},
  { title: "Biology", layers: [
    ["bi1", "Cell and gene"],
    ["bi2", "The body"],
    ["bi3", "Evolution and living systems"]
  ]},
  { title: "Politics", layers: [
    ["pol1", "The state"],
    ["pol2", "The world system"]
  ]},
  { title: "Art", layers: [
    ["art-look", "Who made this"],
    ["art-move", "Movements"],
    ["art-build", "Stone and buildings"],
    ["art-know", "The workshop"]
  ]},
  { title: "Music", layers: [
    ["mu1", "The tradition"],
    ["mu2", "The ear"]
  ]},
  { title: "General", layers: [
    ["gen", "How you know"],
    ["gen-lang", "Language"],
    ["gen-books", "Books"],
    ["gen-world", "Numbers and names"]
  ]},
  { title: "Philosophy", philosophy: true, special: "philosophy", name: "All of it", layers: [
    ["ph1", "The ancients"],
    ["ph-india", "India"],
    ["ph-china", "China"],
    ["ph-med", "Medieval and elsewhere"],
    ["ph-islam", "The Islamic world"],
    ["ph-africa", "Africa"],
    ["ph2", "The moderns"],
    ["ph3", "After Kant"],
    ["ph-20", "Since 1900"],
    ["ph-logic", "Logic"],
    ["ph-concept", "Concepts"],
    ["ph-know", "Knowledge"],
    ["ph-being", "What there is"],
    ["ph-mind", "The mind"],
    ["ph-good", "How to live"],
    ["ph-city", "Justice"],
    ["ph-god", "God"],
    ["ph-word", "Words"],
    ["ph-aes", "Beauty"],
    ["ph-method", "Method"],
    ["ph-people", "Philosophers"]
  ]}
];

var FIGS = {
  angles: function () {
    return '<svg viewBox="0 0 260 170" aria-hidden="true"><polygon points="24,150 236,150 78,22" fill="none" stroke="#141414" stroke-width="1.6"/><text x="30" y="144" font-size="15" fill="#141414">35°</text><text x="196" y="144" font-size="15" fill="#141414">65°</text><text x="84" y="36" font-size="15" fill="#141414">?</text></svg>';
  },
  right345: function () {
    return '<svg viewBox="0 0 240 190" aria-hidden="true"><polygon points="36,36 36,150 196,150" fill="none" stroke="#141414" stroke-width="1.6"/><path d="M36,130 H56 V150" fill="none" stroke="#141414" stroke-width="1.4"/><text x="10" y="100" font-size="15" fill="#141414">3</text><text x="104" y="170" font-size="15" fill="#141414">4</text><text x="118" y="86" font-size="15" fill="#141414">?</text></svg>';
  },
  tangent: function () {
    return '<svg viewBox="0 0 220 170" aria-hidden="true"><circle cx="78" cy="86" r="48" fill="none" stroke="#141414" stroke-width="1.6"/><line x1="78" y1="86" x2="126" y2="86" stroke="#141414" stroke-width="1.4"/><line x1="126" y1="28" x2="126" y2="148" stroke="#141414" stroke-width="1.4"/><text x="92" y="80" font-size="14" fill="#141414">r</text></svg>';
  },
  circle: function () {
    return '<svg viewBox="0 0 200 150" aria-hidden="true"><circle cx="78" cy="76" r="46" fill="none" stroke="#141414" stroke-width="1.6"/><line x1="78" y1="76" x2="124" y2="76" stroke="#141414" stroke-width="1.4"/><text x="92" y="70" font-size="14" fill="#141414">r</text></svg>';
  },
  nile: function () {
    return '<svg viewBox="0 0 240 190" aria-hidden="true"><text x="120" y="22" text-anchor="middle" font-size="14" fill="#141414" font-family="-apple-system, sans-serif">Mediterranean</text><line x1="120" y1="34" x2="120" y2="148" stroke="#141414" stroke-width="1.6"/><text x="120" y="172" text-anchor="middle" font-size="14" fill="#141414" font-family="-apple-system, sans-serif">Lake Victoria</text></svg>';
  }
};

var app = document.getElementById("app");
var ALL = [];
var BY_ID = {};
var state = load();
var screen = "home";
var shelfId = null;
var SHELVES = [
  { id: "philosophy", title: "Philosophy", note: "Only philosophy", wide: true, titles: ["Philosophy"] },
  { id: "maps", title: "Maps", note: "Flags and capitals", wide: true, titles: ["Maps"] },
  { id: "history", title: "History", note: "World and countries", titles: ["World, from the start", "France", "Egypt", "Switzerland", "United States", "Britain", "Politics"] },
  { id: "mind", title: "Mind", note: "Mathematics and science", titles: ["The sciences together", "Mathematics", "Geometry", "Physics", "Biology"] },
  { id: "arts", title: "Arts", note: "Pictures and music", titles: ["Art", "Music"] },
  { id: "general", title: "General", note: "Language and books", titles: ["General"] }
];
var session = null;
var clearArmed = false;
var audioCtx = null;

function blank() {
  return { seen: {}, streak: 0, best: 0, papers: 0, sound: false };
}
function normalize(s) {
  var b = blank();
  if (!s || typeof s !== "object") return b;
  b.seen = s.seen && typeof s.seen === "object" ? s.seen : {};
  b.streak = s.streak | 0;
  b.best = s.best | 0;
  b.papers = s.papers | 0;
  b.sound = !!s.sound;
  return b;
}
function load() {
  try {
    var raw = localStorage.getItem("viva-record-v1");
    if (!raw) return blank();
    return normalize(JSON.parse(raw));
  } catch (e) {
    return blank();
  }
}
function save() {
  try { localStorage.setItem("viva-record-v1", JSON.stringify(state)); } catch (e) {}
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function shuffle(arr, rng) {
  var a = arr.slice();
  var rand = rng || Math.random;
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(rand() * (i + 1));
    var t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}
function mulberry32(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0;
    a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function hashSeed(str) {
  var h = 2166136261;
  for (var i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function todayKey() {
  var d = new Date();
  return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
}
function dateLabel() {
  var d = new Date();
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return d.getDate() + " " + months[d.getMonth()];
}
function layerQuestions(id) {
  return ALL.filter(function (q) { return q.layer === id; });
}
function knownCount(qs) {
  var n = 0;
  qs.forEach(function (q) {
    if (state.seen[q.id] && state.seen[q.id].last === "ok") n++;
  });
  return n;
}
function missed() {
  return ALL.filter(function (q) {
    var r = state.seen[q.id];
    return r && r.last === "bad";
  });
}
function sciencePool() {
  return ALL.filter(function (q) { return SCIENCE[q.layer]; });
}
function philosophyPool() {
  var ids = {};
  GROUPS.forEach(function (g) {
    if (!g.philosophy) return;
    (g.layers || []).forEach(function (pair) { ids[pair[0]] = 1; });
  });
  return ALL.filter(function (q) { return ids[q.layer]; });
}
function countryByIso(iso) {
  for (var i = 0; i < window.VIVA_COUNTRIES.length; i++) {
    if (window.VIVA_COUNTRIES[i].iso === iso) return window.VIVA_COUNTRIES[i];
  }
  return null;
}
function face(q, val) {
  if (q.choiceFlag) return '<span class="flag-wrap"><img class="flag-sm" alt="" src="flags/' + val.toLowerCase() + '.svg"></span>';
  return esc(val);
}
function answerLabel(q, val) {
  if (q.choiceFlag) {
    var c = countryByIso(val);
    return c ? c.name : val;
  }
  return val;
}
function promptHTML(q) {
  var html = '<h2 class="q">' + esc(q.q) + "</h2>";
  if (q.flag) html += '<img class="flag-lg" alt="" src="flags/' + q.flag.toLowerCase() + '.svg">';
  if (q.img) html += '<img class="plate" alt="A work of art" src="' + esc(q.img) + '">';
  if (q.fig && FIGS[q.fig]) html += '<div class="fig">' + FIGS[q.fig]() + "</div>";
  if (q.ear) html += '<button type="button" class="play" data-act="play" data-ear="' + q.ear.join(",") + '">Play the two notes</button>';
  return html;
}
function noteHTML(note) {
  return '<div class="note">' + String(note).split("\n").map(function (line) {
    return "<span>" + esc(line) + "</span>";
  }).join("") + "</div>";
}
function orderPool(pool) {
  var bad = [], unseen = [], known = [], seenIds = {};
  pool.forEach(function (q) {
    if (!q || seenIds[q.id]) return;
    seenIds[q.id] = 1;
    var r = state.seen[q.id];
    if (!r) unseen.push(q);
    else if (r.last === "bad") bad.push(q);
    else known.push(q);
  });
  return shuffle(bad).concat(shuffle(unseen), shuffle(known));
}
function packItems(qs) {
  return qs.map(function (q) { return { q: q, order: shuffle(q.choices.slice()), picked: null }; });
}
function begin(title, pool, kind, layer, day) {
  var qs = orderPool(pool);
  if (!qs.length) return;
  session = {
    title: title,
    items: packItems(qs),
    i: 0,
    correct: 0,
    kind: kind,
    layer: layer || null,
    day: day || null,
    logged: false
  };
  screen = "paper";
  saveOpen();
  render();
  window.scrollTo(0, 0);
}
function isResume(kind, layer) {
  if (!session || session.i >= session.items.length) return false;
  if (session.kind !== kind) return false;
  if ((session.layer || null) !== (layer || null)) return false;
  if (kind === "today" && session.day !== todayKey()) return false;
  return true;
}
function startPool(title, pool, kind, layer) {
  if (isResume(kind, layer || null)) {
    screen = "paper";
    saveOpen();
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (session && session.i < session.items.length) logRound();
  begin(title, pool, kind, layer || null);
}
function startLayer(id) {
  var title = id;
  GROUPS.forEach(function (g) {
    (g.layers || []).forEach(function (pair) {
      if (pair[0] === id) title = g.title + " · " + pair[1];
    });
  });
  startPool(title, layerQuestions(id), "layer", id);
}
function startToday() {
  var key = todayKey();
  if (session && session.kind === "today" && session.day === key && session.i >= session.items.length) {
    replay();
    return;
  }
  if (isResume("today", null)) {
    screen = "paper";
    saveOpen();
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (session && session.i < session.items.length) logRound();
  var rng = mulberry32(hashSeed(key + ":viva20"));
  var missedQs = missed();
  var rest = ALL.filter(function (q) {
    return !missedQs.some(function (m) { return m.id === q.id; });
  });
  var picked = shuffle(missedQs, rng).concat(shuffle(rest, rng)).slice(0, 20);
  session = {
    title: "Today",
    items: packItems(picked),
    i: 0,
    correct: 0,
    kind: "today",
    layer: null,
    day: key,
    logged: false
  };
  screen = "paper";
  saveOpen();
  render();
  window.scrollTo(0, 0);
}
function saveOpen() {
  try {
    if (!session) { sessionStorage.removeItem("viva-open"); return; }
    sessionStorage.setItem("viva-open", JSON.stringify({
      title: session.title,
      kind: session.kind,
      layer: session.layer,
      day: session.day || null,
      i: session.i,
      correct: session.correct,
      logged: !!session.logged,
      screen: screen,
      items: session.items.map(function (it) { return { id: it.q.id, order: it.order, picked: it.picked }; })
    }));
  } catch (e) {}
}
function loadOpen() {
  try {
    var raw = sessionStorage.getItem("viva-open");
    if (!raw) return;
    var saved = JSON.parse(raw);
    if (!saved || !saved.items) return;
    var items = [];
    for (var n = 0; n < saved.items.length; n++) {
      var q = BY_ID[saved.items[n].id];
      if (!q) return;
      items.push({ q: q, order: saved.items[n].order, picked: saved.items[n].picked });
    }
    session = {
      title: saved.title,
      kind: saved.kind,
      layer: saved.layer,
      day: saved.day,
      i: saved.i,
      correct: saved.correct | 0,
      logged: !!saved.logged,
      items: items
    };
    if (saved.screen === "paper" || saved.screen === "result") screen = "home";
  } catch (e) { session = null; }
}
function logRound() {
  if (!session || session.logged) return;
  var answered = 0;
  session.items.forEach(function (it) { if (it.picked != null) answered++; });
  if (!answered) return;
  session.logged = true;
  state.papers++;
  save();
}
function replay() {
  if (!session) { screen = "home"; render(); return; }
  if (session.kind === "today" && session.day === todayKey()) {
    session.items.forEach(function (it) {
      it.picked = null;
      it.order = shuffle(it.q.choices.slice());
    });
    session.i = 0;
    session.correct = 0;
    session.logged = false;
    screen = "paper";
    saveOpen();
    render();
    window.scrollTo(0, 0);
    return;
  }
  var kind = session.kind;
  var layer = session.layer;
  session = null;
  if (kind === "today") startToday();
  else if (kind === "layer") startLayer(layer);
  else if (kind === "sciences") startPool("The sciences", sciencePool(), "sciences");
  else if (kind === "philosophy") startPool("All philosophy", philosophyPool(), "philosophy");
  else if (kind === "misses") startPool("Missed", missed(), "misses");
  else { screen = "home"; render(); }
}
function choose(i) {
  if (!session) return;
  var item = session.items[session.i];
  if (!item || item.picked != null) return;
  var val = item.order[i];
  item.picked = val;
  var ok = val === item.q.answer;
  var rec = state.seen[item.q.id] || { ok: 0, bad: 0, last: "ok" };
  if (ok) {
    rec.ok++;
    rec.last = "ok";
    state.streak++;
    if (state.streak > state.best) state.best = state.streak;
    session.correct++;
  } else {
    rec.bad++;
    rec.last = "bad";
    state.streak = 0;
  }
  state.seen[item.q.id] = rec;
  save();
  saveOpen();
  if (state.sound) tick(ok);
  render();
  var note = document.querySelector(".note");
  if (note && note.scrollIntoView) note.scrollIntoView({ block: "start" });
}
function advance() {
  if (!session) return;
  var item = session.items[session.i];
  if (!item || item.picked == null) return;
  session.i++;
  if (session.i >= session.items.length) {
    logRound();
    screen = "result";
  }
  saveOpen();
  render();
  window.scrollTo(0, 0);
}
function playEar(spec) {
  var freqs = String(spec).split(",").map(Number);
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  audioCtx = audioCtx || new AC();
  if (audioCtx.resume) audioCtx.resume();
  var now = audioCtx.currentTime + 0.05;
  freqs.forEach(function (f, i) {
    var o = audioCtx.createOscillator();
    var g = audioCtx.createGain();
    o.type = "sine";
    o.frequency.value = f;
    var t0 = now + i * 0.62;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.5);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start(t0);
    o.stop(t0 + 0.52);
  });
}
function tick(ok) {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  audioCtx = audioCtx || new AC();
  var o = audioCtx.createOscillator();
  var g = audioCtx.createGain();
  o.type = "sine";
  o.frequency.value = ok ? 660 : 220;
  var t = audioCtx.currentTime;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.08, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  o.connect(g);
  g.connect(audioCtx.destination);
  o.start(t);
  o.stop(t + 0.1);
}
function row(name, count, act, id) {
  return '<button type="button" class="row" data-act="' + act + '"' + (id ? ' data-id="' + id + '"' : "") + "><span>" + esc(name) + '</span><span class="count">' + count + "</span></button>";
}
function rowCount(kind, layer, qs) {
  if (session && session.kind === kind && (session.layer || null) === (layer || null) && session.i < session.items.length && (kind !== "today" || session.day === todayKey())) {
    var started = session.items.some(function (it) { return it.picked != null; });
    if (started || session.i > 0) return "At " + (session.i + 1) + " of " + session.items.length;
  }
  if (kind === "today") return "20";
  var known = knownCount(qs);
  if (!known) return String(qs.length);
  return known + " right / " + qs.length;
}
function shelfById(id) {
  for (var i = 0; i < SHELVES.length; i++) if (SHELVES[i].id === id) return SHELVES[i];
  return null;
}
function groupsIn(shelf) {
  return GROUPS.filter(function (g) { return shelf.titles.indexOf(g.title) !== -1; });
}
function shelfQuestions(shelf) {
  var qs = [];
  groupsIn(shelf).forEach(function (g) {
    if (g.special === "sciences") qs = qs.concat(sciencePool());
    else (g.layers || []).forEach(function (pair) { qs = qs.concat(layerQuestions(pair[0])); });
  });
  return qs;
}
function saveShelf() {
  try {
    if (shelfId) sessionStorage.setItem("viva-shelf", shelfId);
    else sessionStorage.removeItem("viva-shelf");
  } catch (e) {}
}
function renderShelfIndex() {
  var html = '<header class="top"><h1>Viva</h1><button type="button" class="ghost" data-act="record">Scores</button></header>';
  html += '<p class="lede">Pick a shelf. A line inside it keeps going until you leave.</p>';
  html += '<div class="rows">';
  var miss = missed();
  if (miss.length) html += row("Missed", rowCount("misses", null, miss), "misses");
  html += row("Today", rowCount("today", null, []), "today");
  var phil = philosophyPool();
  if (phil.length) html += row("All philosophy", rowCount("philosophy", null, phil), "philosophy");
  html += "</div>";
  html += '<div class="shelves">';
  SHELVES.forEach(function (shelf) {
    var qs = shelfQuestions(shelf);
    if (!qs.length) return;
    var known = knownCount(qs);
    var mark = known ? known + " right" : qs.length + " questions";
    html += '<button type="button" class="shelf' + (shelf.wide ? " wide" : "") + '" data-act="shelf" data-id="' + shelf.id + '">';
    html += '<span class="shelf-name">' + esc(shelf.title) + "</span>";
    html += '<span class="shelf-note">' + esc(shelf.note) + "</span>";
    html += '<span class="shelf-mark">' + esc(mark) + "</span>";
    html += "</button>";
  });
  html += "</div>";
  app.innerHTML = html;
}
function renderShelf(shelf) {
  var html = '<header class="top"><button type="button" class="ghost" data-act="shelves">Shelves</button><button type="button" class="ghost" data-act="record">Scores</button></header>';
  html += "<h1>" + esc(shelf.title) + "</h1>";
  html += '<p class="lede">' + esc(shelf.note) + ". The number is how many you last got right.</p>";
  groupsIn(shelf).forEach(function (g) {
    if (shelf.titles.length > 1) html += '<h2 class="group">' + esc(g.title) + "</h2>";
    if (g.special === "sciences") {
      var pool = sciencePool();
      html += '<div class="rows">' + row(g.name, rowCount("sciences", null, pool), "sciences") + "</div>";
      return;
    }
    html += '<div class="rows">';
    if (g.special === "philosophy") {
      var phil = philosophyPool();
      html += row(g.name, rowCount("philosophy", null, phil), "philosophy");
    }
    g.layers.forEach(function (pair) {
      var qs = layerQuestions(pair[0]);
      if (!qs.length) return;
      html += row(pair[1], rowCount("layer", pair[0], qs), "layer", pair[0]);
    });
    html += "</div>";
  });
  app.innerHTML = html;
}
function renderHome() {
  var shelf = shelfById(shelfId);
  if (shelf) renderShelf(shelf);
  else renderShelfIndex();
}
function renderPaper() {
  var item = session.items[session.i];
  var q = item.q;
  var html = '<header class="top"><button type="button" class="ghost" data-act="home">Leave</button><span class="count">' + (session.i + 1) + " of " + session.items.length + "</span><span class=\"count\">" + session.correct + " right</span></header>";
  html += '<p class="kicker">' + esc(session.title) + " · " + state.streak + " in a row</p>";
  html += promptHTML(q);
  html += '<div class="choices">';
  item.order.forEach(function (val, i) {
    var cls = "choice";
    if (item.picked != null) {
      if (val === q.answer && item.picked === val) cls += " right";
      else if (val === q.answer) cls += " missed-key";
      else if (item.picked === val) cls += " wrong";
      else cls += " quiet";
    }
    html += '<button type="button" class="' + cls + '" data-act="pick" data-i="' + i + '">' + face(q, val) + "</button>";
  });
  html += "</div>";
  if (item.picked != null) {
    if (item.picked !== q.answer) html += '<p class="your">The answer is ' + esc(answerLabel(q, q.answer)) + ".</p>";
    html += noteHTML(q.note);
    var last = session.i === session.items.length - 1;
    html += '<div class="dock"><button type="button" class="next" data-act="next">' + (last ? "Done" : "Next") + "</button></div>";
  }
  app.innerHTML = html;
}
function renderResult() {
  var html = '<header class="top"><button type="button" class="ghost" data-act="home">Home</button><span class="count">' + state.streak + " in a row</span></header>";
  html += '<p class="score">' + session.correct + " of " + session.items.length + "</p>";
  html += '<p class="kicker">' + esc(session.title) + "</p>";
  html += '<p class="meta">Saved. Missed ones are under Missed, and they come first if you open this again.</p>';
  var any = false;
  session.items.forEach(function (item) {
    if (item.picked === item.q.answer) return;
    if (!any) {
      html += '<div class="review">';
      any = true;
    }
    html += "<h3>" + esc(item.q.q) + "</h3>";
    html += '<p class="your">The answer is ' + esc(answerLabel(item.q, item.q.answer)) + ".</p>";
  });
  if (any) html += "</div>";
  html += '<button type="button" class="solid" data-act="again">Once more</button>';
  html += '<button type="button" class="solid second" data-act="home">Home</button>';
  app.innerHTML = html;
}
function renderRecord() {
  var html = '<header class="top"><button type="button" class="ghost" data-act="home">Home</button><h1>Scores</h1></header>';
  html += '<p class="meta">Finished rounds: ' + state.papers + ". Longest run of right answers: " + state.best + ". This stays on this phone only.</p>";
  html += '<div class="rows"><button type="button" class="row" data-act="sound"><span>Sound</span><span class="count">' + (state.sound ? "On" : "Off") + "</span></button></div>";
  html += '<textarea id="dump">' + esc(JSON.stringify(state)) + "</textarea>";
  html += '<button type="button" class="solid" data-act="apply">Replace my scores with the text in the box</button>';
  html += '<p class="err" id="dump-err"></p>';
  if (clearArmed) html += '<button type="button" class="solid second wipe" data-act="clear-yes">Delete all scores</button>';
  else html += '<button type="button" class="solid second wipe" data-act="clear">Clear scores</button>';
  html += '<p class="fine">The box is a backup. Paste an older copy there only if you mean to replace what is on this phone.</p>';
  html += '<p class="fine">Flags from flag-icons, MIT. Paintings are public-domain works; the photographs of them are from Wikimedia Commons.</p>';
  app.innerHTML = html;
}
function render() {
  clearArmed = screen === "record" ? clearArmed : false;
  if (screen === "paper" && session) renderPaper();
  else if (screen === "result" && session) renderResult();
  else if (screen === "record") renderRecord();
  else renderHome();
}
function applyDump() {
  var el = document.getElementById("dump");
  var err = document.getElementById("dump-err");
  try {
    state = normalize(JSON.parse(el.value));
    save();
    err.textContent = "Record replaced.";
  } catch (e) {
    err.textContent = "That text is not a record.";
  }
}
function onClick(e) {
  var btn = e.target.closest("[data-act]");
  if (!btn || !app.contains(btn)) return;
  var act = btn.getAttribute("data-act");
  if (act === "shelves") { shelfId = null; saveShelf(); screen = "home"; saveOpen(); render(); window.scrollTo(0, 0); return; }
  if (act === "shelf") { shelfId = btn.getAttribute("data-id"); saveShelf(); screen = "home"; render(); window.scrollTo(0, 0); return; }
  if (act === "home") { screen = "home"; saveOpen(); render(); window.scrollTo(0, 0); return; }
  if (act === "record") { screen = "record"; clearArmed = false; render(); return; }
  if (act === "today") { startToday(); return; }
  if (act === "layer") { startLayer(btn.getAttribute("data-id")); return; }
  if (act === "sciences") { startPool("The sciences", sciencePool(), "sciences"); return; }
  if (act === "philosophy") { startPool("All philosophy", philosophyPool(), "philosophy"); return; }
  if (act === "misses") { startPool("Missed", missed(), "misses"); return; }
  if (act === "pick") { choose(Number(btn.getAttribute("data-i"))); return; }
  if (act === "next") { advance(); return; }
  if (act === "again") { replay(); return; }
  if (act === "play") { playEar(btn.getAttribute("data-ear")); return; }
  if (act === "sound") { state.sound = !state.sound; save(); render(); return; }
  if (act === "clear") { clearArmed = true; render(); return; }
  if (act === "clear-yes") { state = blank(); session = null; save(); saveOpen(); clearArmed = false; render(); return; }
  if (act === "apply") { applyDump(); return; }
}
function onKey(e) {
  if (screen !== "paper" || !session) return;
  var item = session.items[session.i];
  if (!item) return;
  if (item.picked == null && e.key >= "1" && e.key <= "4") {
    var n = Number(e.key) - 1;
    if (n < item.order.length) choose(n);
  } else if (item.picked != null && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    advance();
  }
}
function hydrate() {
  var generated = window.buildGenerated();
  var seen = {};
  ALL = window.VIVA_BANK.concat(generated).filter(function (q) {
    if (!q || !q.id || seen[q.id]) return false;
    if (!q.choices || q.choices.length < 2) return false;
    if (q.choices.indexOf(q.answer) === -1) return false;
    seen[q.id] = 1;
    return true;
  });
  BY_ID = {};
  ALL.forEach(function (q) { BY_ID[q.id] = q; });
}
hydrate();
loadOpen();
try { shelfId = sessionStorage.getItem("viva-shelf"); } catch (e) { shelfId = null; }
app.addEventListener("click", onClick);
document.addEventListener("keydown", onKey);
render();
