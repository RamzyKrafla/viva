window.buildGenerated = function () {
  var countries = window.VIVA_COUNTRIES;
  var like = {
    RO: ["TD", "MD", "AD"], TD: ["RO", "MD", "AD"], MD: ["RO", "TD", "AD"], AD: ["RO", "MD", "TD"],
    MC: ["ID", "PL"], ID: ["MC", "PL"], PL: ["MC", "ID"], SG: ["ID", "PL"],
    IE: ["CI", "IT"], CI: ["IE", "IT"], IT: ["IE", "MX"], MX: ["IT"],
    NL: ["LU", "FR", "RU"], LU: ["NL", "RU", "FR"], FR: ["NL", "RU"], RU: ["NL", "FR", "LU"],
    HU: ["BG", "IR"], BG: ["HU", "IR"], IR: ["HU", "IT"],
    NE: ["IE", "IN", "CI"], IN: ["NE", "IE"],
    AU: ["NZ"], NZ: ["AU"],
    NO: ["IS", "DK"], IS: ["NO"], DK: ["NO"],
    SE: ["FI", "DK"], FI: ["SE"],
    CO: ["EC", "VE"], EC: ["CO", "VE"], VE: ["EC", "CO"],
    SN: ["ML", "GN"], ML: ["SN", "GN"], GN: ["ML", "SN"],
    US: ["LR", "MY"], LR: ["US", "MY"], MY: ["US", "LR"],
    CL: ["CU"], CU: ["CL"],
    BH: ["QA"], QA: ["BH"],
    JO: ["PS", "AE"], PS: ["JO", "AE"], AE: ["JO", "PS"],
    TN: ["TR"], TR: ["TN"],
    RS: ["SK", "SI"], SK: ["RS", "SI"], SI: ["RS", "SK"],
    AR: ["UY", "NI"], UY: ["AR", "GR"], GR: ["UY"],
    NI: ["SV", "HN"], SV: ["NI", "HN"], HN: ["NI", "SV"],
    CZ: ["PH"], PH: ["CZ"],
    KR: ["KP"], KP: ["KR"],
    JP: ["BD", "PW"], BD: ["JP", "PW"], PW: ["JP", "BD"],
    TH: ["CR"], CR: ["TH"],
    ZA: ["VU"], VU: ["ZA"],
    WS: ["TW"], TW: ["WS"]
  };
  var byIso = {};
  countries.forEach(function (c) { byIso[c.iso] = c; });
  var out = [];

  function findLike(iso) {
    var list = [];
    (like[iso] || []).forEach(function (code) {
      if (byIso[code]) list.push(byIso[code]);
    });
    return list;
  }

  countries.forEach(function (c) {
    var others = countries.filter(function (x) { return x.iso !== c.iso; });
    var samePlace = others.filter(function (x) { return x.place === c.place; });
    var sameRegion = others.filter(function (x) { return x.region === c.region && x.place !== c.place; });
    var pool = samePlace.concat(sameRegion, others);
    var start = (c.iso.charCodeAt(0) * 17 + c.iso.charCodeAt(1) * 3) % pool.length;
    var liked = findLike(c.iso);

    function fill(n, key, banned, preferred) {
      var got = [];
      function add(v) {
        if (!v || got.length >= n || got.indexOf(v) !== -1 || banned.indexOf(v) !== -1) return;
        got.push(v);
      }
      (preferred || []).forEach(function (item) { add(key(item)); });
      for (var i = 0; i < pool.length && got.length < n; i++) {
        add(key(pool[(start + i) % pool.length]));
      }
      return got;
    }

    out.push({
      id: "fname-" + c.iso,
      layer: "flag-name",
      q: "Which country?",
      flag: c.iso,
      choices: [c.name].concat(fill(3, function (x) { return x.name; }, [c.name], liked)),
      answer: c.name,
      note: c.note
    });

    out.push({
      id: "fflag-" + c.iso,
      layer: "flag-pic",
      q: "Which flag is " + c.name + "?",
      choiceFlag: true,
      choices: [c.iso].concat(fill(3, function (x) { return x.iso; }, [c.iso], liked)),
      answer: c.iso,
      note: c.note
    });

    var places = [];
    countries.forEach(function (x) {
      if (x.place !== c.place && places.indexOf(x.place) === -1 && x.region === c.region) places.push(x.place);
    });
    countries.forEach(function (x) {
      if (x.place !== c.place && places.indexOf(x.place) === -1) places.push(x.place);
    });
    out.push({
      id: "freg-" + c.iso,
      layer: "flag-region",
      q: "Where is this?",
      flag: c.iso,
      choices: [c.place].concat(places.slice(0, 3)),
      answer: c.place,
      note: c.note
    });

    if (!c.skipCapital && c.capital) {
      var caps = [c.capital].concat(c.traps || []);
      fill(8, function (x) { return x.capital; }, caps, samePlace).forEach(function (cap) {
        if (caps.length < 4 && caps.indexOf(cap) === -1) caps.push(cap);
      });
      out.push({
        id: "fcap-" + c.iso,
        layer: "capitals",
        q: "What is the capital of " + c.name + "?",
        choices: caps.slice(0, 4),
        answer: c.capital,
        note: c.note
      });
      out.push({
        id: "fcap2-" + c.iso,
        layer: "capitals",
        q: c.capital + " is the capital of which country?",
        choices: [c.name].concat(fill(3, function (x) { return x.name; }, [c.name], samePlace)),
        answer: c.name,
        note: c.note
      });
    }
  });

  function millions(n) {
    if (n >= 1000000000) return "about " + (Math.round(n / 100000000) / 10) + " billion";
    if (n >= 1000000) return "about " + Math.round(n / 1000000) + " million";
    if (n >= 1000) return "about " + Math.round(n / 1000) + " thousand";
    return "about " + n;
  }
  function km(n) {
    var rounded = Math.round(n);
    var text = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    if (n >= 1000000) return "about " + (Math.round(n / 100000) / 10) + " million square kilometers";
    return "about " + text + " square kilometers";
  }

  function ranked(field, ratio) {
    return countries.filter(function (c) { return c[field] > 0; }).slice().sort(function (a, b) {
      return b[field] - a[field];
    }).filter(function (winner) {
      var smaller = countries.filter(function (x) {
        return x.iso !== winner.iso && x[field] > 0 && x.place === winner.place && winner[field] >= x[field] * ratio;
      }).sort(function (a, b) { return b[field] - a[field]; });
      if (smaller.length < 3) {
        smaller = countries.filter(function (x) {
          return x.iso !== winner.iso && x[field] > 0 && x.region === winner.region && winner[field] >= x[field] * ratio;
        }).sort(function (a, b) { return b[field] - a[field]; });
      }
      winner._set = smaller.slice(0, 3);
      return winner._set.length === 3;
    });
  }

  ranked("pop", 2.5).forEach(function (winner) {
    var others = winner._set;
    out.push({
      id: "gpop-" + winner.iso,
      layer: "geo-people",
      q: "Which of these has the most people?",
      choices: [winner.name].concat(others.map(function (x) { return x.name; })),
      answer: winner.name,
      note: winner.name + " has the most people of these four, " + millions(winner.pop) + ".\n" +
        others[0].name + ", " + others[1].name + ", and " + others[2].name + " are each well under half that.\n" +
        "The counts are rounded and a few years old. The gap is wide enough that the order holds."
    });
  });

  ranked("area", 2.5).forEach(function (winner) {
    var others = winner._set;
    out.push({
      id: "garea-" + winner.iso,
      layer: "geo-size",
      q: "Which of these covers the most land?",
      choices: [winner.name].concat(others.map(function (x) { return x.name; })),
      answer: winner.name,
      note: winner.name + " is the largest of these four, " + km(winner.area) + ".\n" +
        others[0].name + ", " + others[1].name + ", and " + others[2].name + " are each under half that size.\n" +
        "This is land area, not the number of people."
    });
  });

  return out;
};
