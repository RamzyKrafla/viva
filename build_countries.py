#!/usr/bin/env python3
"""Build countries.js from the full independent-country list and download flags."""
import json
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WORLD = json.load(open("/tmp/world.json"))
OLD = {c["iso"]: c for c in json.load(open("/tmp/old-countries.json"))}
POP_RAW = {p["country"]: p["population"] for p in json.load(open("/tmp/pop.json"))}
POP_ALIAS = {
    "Czechia": "Czech Republic",
    "Cape Verde": "Cabo Verde",
    "DR Congo": "The Democratic Republic of Congo",
    "Timor-Leste": "East Timor",
    "Türkiye": "Turkey",
    "Turkey": "Turkey",
    "Fiji": "Fiji Islands",
    "Micronesia": "Micronesia, Federated States of",
    "São Tomé and Príncipe": "Sao Tome and Principe",
    "Vatican City": "Holy See (Vatican City State)",
}

PLACE = {
    "Eastern Africa": "East Africa",
    "Middle Africa": "Central Africa",
    "Northern Africa": "North Africa",
    "Southern Africa": "Southern Africa",
    "Western Africa": "West Africa",
    "Caribbean": "the Caribbean",
    "Central America": "Central America",
    "North America": "North America",
    "South America": "South America",
    "Central Asia": "Central Asia",
    "Eastern Asia": "East Asia",
    "South-Eastern Asia": "Southeast Asia",
    "Southern Asia": "South Asia",
    "Western Asia": "West Asia",
    "Central Europe": "Central Europe",
    "Eastern Europe": "Eastern Europe",
    "Northern Europe": "Northern Europe",
    "Southeast Europe": "Southeast Europe",
    "Southern Europe": "Southern Europe",
    "Western Europe": "Western Europe",
    "Australia and New Zealand": "Australia and New Zealand",
    "Melanesia": "Melanesia",
    "Micronesia": "Micronesia",
    "Polynesia": "Polynesia",
}

BROAD = {
    "Africa": "Africa",
    "Europe": "Europe",
    "Asia": "Asia",
    "Oceania": "Oceania",
}

def broad(region, sub):
    if region == "Americas":
        return "South America" if sub == "South America" else "North America"
    return BROAD[region]

# Corrections and countries the source list leaves out.
EXTRA = {
    "LK": {
        "capital": "Sri Jayawardenepura Kotte",
        "traps": ["Colombo"],
        "note": "Sri Lanka is in South Asia, an island south of India.\nSri Jayawardenepura Kotte is the official capital.\nColombo is the largest city and the commercial capital, and it is not the official one.",
    },
    "SZ": {
        "capital": "Mbabane",
        "traps": ["Lobamba"],
        "note": "Eswatini is in Southern Africa, landlocked between South Africa and Mozambique.\nMbabane is the administrative capital.\nLobamba is the royal and legislative capital, and it is not the administrative one.",
    },
    "BO": {
        "traps": ["La Paz"],
        "note": "Bolivia is in South America.\nSucre is the constitutional capital.\nThe government sits day to day in La Paz, which is not the constitutional capital.",
    },
    "BJ": {
        "traps": ["Cotonou"],
        "note": "Benin is in West Africa, on the Gulf of Guinea.\nPorto-Novo is the official capital.\nCotonou is the larger city and the seat of government, and it is not the official capital.",
    },
    "CI": {
        "traps": ["Abidjan"],
        "note": "Ivory Coast is in West Africa, on the Gulf of Guinea.\nYamoussoukro is the official capital.\nAbidjan is the largest city and the economic seat, and it is not the official capital.",
    },
    "MY": {
        "traps": ["Putrajaya"],
        "note": "Malaysia is in Southeast Asia, split between the peninsula and northern Borneo.\nKuala Lumpur is the official capital and the largest city.\nPutrajaya is the administrative center, and it is not the official capital.",
    },
    "TZ": {
        "traps": ["Dar es Salaam"],
        "note": "Tanzania is in East Africa, on the Indian Ocean.\nDodoma is the capital.\nDar es Salaam is the largest city and the former capital, and it is not the capital now.",
    },
    "MM": {
        "traps": ["Yangon"],
        "note": "Myanmar is in Southeast Asia, between India and Thailand.\nNaypyidaw has been the capital since 2005.\nYangon is the former capital and the largest city, and it is not the capital now.",
    },
    "KZ": {
        "traps": ["Almaty"],
        "note": "Kazakhstan is in Central Asia, and a small part of it lies west of the Urals, in Europe.\nAstana is the capital. From 2019 to 2022 it was called Nur-Sultan.\nAlmaty is the largest city and the former capital, and it is not the capital now.",
    },
    "YE": {
        "note": "Yemen is in West Asia, on the south of the Arabian Peninsula.\nSana'a is the constitutional capital.\nDuring the civil war that began in 2014, the recognized government has operated from Aden.",
    },
    "IL": {
        "traps": ["Tel Aviv"],
        "note": "Israel is in West Asia, on the Mediterranean.\nJerusalem is where the government sits, and Israel treats it as the capital.\nMany countries keep their embassies in Tel Aviv, and the status of the city is disputed.",
    },
    "TR": {"name": "Turkey"},
    "US": {"capital": "Washington, D.C."},
    "CV": {"name": "Cabo Verde"},
    "PS": {
        "name": "Palestine",
        "capital": "Ramallah",
        "traps": ["Jerusalem"],
        "region": "Asia",
        "subregion": "Western Asia",
        "place": "West Asia",
        "area": None,
        "pop": POP_RAW.get("Palestine"),
        "landlocked": False,
        "borders": [],
        "langs": ["Arabic"],
        "note": "Palestine is in West Asia, on the Mediterranean.\nRamallah is the administrative seat of the Palestinian Authority.\nEast Jerusalem is claimed as the capital, and that claim is disputed.",
    },
    "XK": {
        "name": "Kosovo",
        "capital": "Pristina",
        "region": "Europe",
        "subregion": "Southeast Europe",
        "place": "Southeast Europe",
        "area": None,
        "pop": None,
        "landlocked": True,
        "borders": [],
        "langs": ["Albanian", "Serbian"],
        "note": "Kosovo is in Southeast Europe, landlocked in the Balkans.\nPristina is the capital.\nIt declared independence from Serbia in 2008. Many countries recognize it, and many do not, including Serbia.",
    },
    "TW": {
        "name": "Taiwan",
        "capital": "Taipei",
        "region": "Asia",
        "subregion": "Eastern Asia",
        "place": "East Asia",
        "area": None,
        "pop": None,
        "landlocked": False,
        "borders": [],
        "langs": ["Mandarin"],
        "note": "Taiwan is in East Asia, an island off the Chinese coast.\nTaipei is the capital.\nIt governs itself and is not a UN member. The government in Beijing claims the island as a province.",
    },
}


def langs_of(c):
    values = list((c.get("languages") or {}).values())
    out = []
    for v in values:
        if v and v not in out:
            out.append(v)
    return out[:4]


def pop_of(name):
    if name in POP_RAW:
        return POP_RAW[name]
    alias = POP_ALIAS.get(name)
    if alias and alias in POP_RAW:
        return POP_RAW[alias]
    return None


def note_for(name, place, capital, landlocked, borders, langs, area):
    s1 = name + " is in " + place + "."
    s2 = "The capital is " + capital + "."
    if landlocked:
        s3 = "It is landlocked, with no coast."
    elif not borders and area is not None and area < 800000:
        s3 = "It is an island country, with no land border."
    elif len(langs) == 1:
        s3 = "The official language is " + langs[0] + "."
    elif len(langs) == 2:
        s3 = "Official languages include " + langs[0] + " and " + langs[1] + "."
    elif len(langs) > 2:
        s3 = "It has several official languages."
    elif borders:
        s3 = "It shares a land border with " + str(len(borders)) + " countries."
    else:
        s3 = "It has a coastline."
    return s1 + "\n" + s2 + "\n" + s3


rows = []
for c in WORLD:
    if not c.get("independent"):
        continue
    iso = c["cca2"]
    extra = EXTRA.get(iso, {})
    old = OLD.get(iso, {})
    name = extra.get("name") or old.get("name") or c["name"]["common"]
    capital = extra.get("capital") or old.get("capital") or (c.get("capital") or [None])[0]
    sub = extra.get("subregion") or c.get("subregion")
    place = extra.get("place") or PLACE[sub]
    region = extra.get("region") or old.get("region") or broad(c["region"], sub)
    traps = extra.get("traps") or old.get("traps") or []
    skip = extra.get("skipCapital", old.get("skipCapital", False))
    area = extra.get("area", c.get("area"))
    pop = extra.get("pop", pop_of(c["name"]["common"] if iso != "TR" else "Turkey"))
    if iso == "TR":
        pop = POP_RAW.get("Turkey")
    if iso == "CV":
        pop = POP_RAW.get("Cabo Verde")
    landlocked = extra.get("landlocked", bool(c.get("landlocked")))
    borders = extra.get("borders", c.get("borders") or [])
    languages = extra.get("langs", langs_of(c))
    note = extra.get("note") or old.get("note") or note_for(name, place, capital or "not a single city", landlocked, borders, languages, area)
    row = {
        "iso": iso,
        "name": name,
        "capital": None if skip else capital,
        "region": region,
        "place": place,
        "area": area,
        "pop": pop,
        "note": note,
    }
    if traps:
        row["traps"] = traps
    if skip:
        row["skipCapital"] = True
    rows.append(row)

# Entities the source list does not treat as UN members, still part of a full flag set.
for iso in ("PS", "XK", "TW"):
    if any(r["iso"] == iso for r in rows):
        continue
    extra = EXTRA[iso]
    rows.append({
        "iso": iso,
        "name": extra["name"],
        "capital": extra["capital"],
        "region": extra["region"],
        "place": extra["place"],
        "area": extra["area"],
        "pop": extra["pop"],
        "traps": extra.get("traps") or [],
        "note": extra["note"],
    })

rows.sort(key=lambda r: r["name"])

def fetch(iso):
    dest = ROOT / "flags" / (iso.lower() + ".svg")
    if dest.exists() and dest.stat().st_size > 80 and b"<svg" in dest.read_bytes()[:400].lower():
        return iso, "have"
    url = "https://raw.githubusercontent.com/lipis/flag-icons/main/flags/4x3/" + iso.lower() + ".svg"
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "VivaStudy/1.0"})
        with urllib.request.urlopen(req, timeout=40) as res:
            data = res.read()
        if b"<svg" not in data[:400].lower():
            return iso, "bad"
        dest.write_bytes(data)
        return iso, "ok"
    except Exception as e:
        return iso, "fail " + type(e).__name__

missing = []
with ThreadPoolExecutor(max_workers=10) as pool:
    futs = [pool.submit(fetch, r["iso"]) for r in rows]
    for fut in as_completed(futs):
        iso, status = fut.result()
        if status not in ("ok", "have"):
            missing.append((iso, status))

if missing:
    print("FLAG PROBLEMS", missing)
    bad = {iso for iso, _ in missing}
    rows = [r for r in rows if r["iso"] not in bad]

js = "window.VIVA_COUNTRIES = " + json.dumps(rows, ensure_ascii=False, indent=2) + ";\n\n"
js += """window.VIVA_BANK = [];
window.Q = function (id, layer, q, choices, answer, note, extra) {
  var o = { id: id, layer: layer, q: q, choices: choices, answer: answer, note: note };
  if (extra) {
    for (var k in extra) o[k] = extra[k];
  }
  window.VIVA_BANK.push(o);
};
"""
(ROOT / "countries.js").write_text(js)
print("countries", len(rows))
print("no pop", sum(1 for r in rows if not r.get("pop")))
print("no area", sum(1 for r in rows if not r.get("area")))
print("places", len(set(r["place"] for r in rows)))
