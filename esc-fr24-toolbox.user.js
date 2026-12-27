// ==UserScript==
// @name         esc's FR24 Toolbox
// @namespace    https://github.com/keywok/esc-fr24-toolbox
// @version      3.9
// @description  Flightradar24 helpers: colour-codes aircraft on the map by your filters, and brings back each flight's status and hidden airports on aircraft history pages.
// @match        https://www.flightradar24.com/*
// @icon         data:image/png;base64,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
// @grant        none
// @inject-into  page
// @run-at       document-start
// @downloadURL  https://raw.githubusercontent.com/keywok/esc-fr24-toolbox/main/esc-fr24-toolbox.user.js
// @updateURL    https://raw.githubusercontent.com/keywok/esc-fr24-toolbox/main/esc-fr24-toolbox.user.js
// @homepageURL  https://github.com/keywok/esc-fr24-toolbox
// @supportURL   https://github.com/keywok/esc-fr24-toolbox/issues
// ==/UserScript==
// Two tools, picked by page: Flight Status (with Hidden Airports) on /data/ pages, Filter Colours everywhere else (the map).
// Runs in the page (not a sandbox) because Filter Colours hooks google.maps, FR24's Pinia stores and window.fetch.
// Self-check: node esc-fr24-toolbox.user.js
'use strict';

// ===== Flight Status and Hidden Airports (/data/aircraft/<reg>) =====

// Both fill in the page from FR24's flight/list.json, and each has a switch in the settings panel on the map. On unless
// switched off there.
const STATUS_KEY = "escFlightStatus";
const AIRPORTS_KEY = "escHiddenAirports";
const isOn = (key) => localStorage.getItem(key) !== "0";

// Flight Status writes the flight's status into the Status column: into an empty cell, or over a page pill whose word
// differs from the API's (the page's own status often stops at "estimated" on a landed leg).
// Every Status pill, FR24's and ours, is coloured by its word.

const MARK = "data-fr24-flight-status";
// green / orange / red by how the flight went; any other word grey.
const HUE = { landed: "#63cda8", estimated: "#ed9e51", delayed: "#ed9e51", diverted: "#e05561", canceled: "#e05561" };
const SCHEDULED = "#528bff"; // filled: the one pill that is not a tint, so a scheduled leg stands out

// The status word of a pill: "Est. dep. 11:47Estimated dep. 11:47" -> "estimated", "Landed 16:01" -> "landed".
function pageWord(text) {
  const w = (text.trim().match(/^[A-Za-z]+/) || [""])[0].toLowerCase();
  return w === "est" ? "estimated" : w;
}

// {bg, dot, text} of a pill with status word `word`, on FR24's light page, or its dark one when `dark`.
function colours(word, dark) {
  if (word === "scheduled") return { bg: SCHEDULED, dot: "#fff", text: "#fff" };
  const c = HUE[word] || "#abb2bf";
  if (dark) return { bg: `color-mix(in srgb, ${c} 22%, #2e2d2d)`, dot: c, text: `color-mix(in srgb, ${c} 60%, white)` };
  return { bg: `color-mix(in srgb, ${c} 22%, white)`, dot: c, text: `color-mix(in srgb, ${c} 60%, black)` };
}

// ===== Dark page (/data/aircraft/<reg>, off by default) =====
// FR24 ships a full dark theme for these pages, a .dark class on <html> that its own code never sets; this sets it.
const DARK_KEY = "escDarkPages";
const darkOn = () => localStorage.getItem(DARK_KEY) === "1" && location.pathname.startsWith("/data/aircraft/");
// Only touches the class when it is wrong: an unchanged write would still wake the observer that calls this.
function syncDark() {
  const h = document.documentElement;
  if (h.classList.contains("dark") !== darkOn()) h.classList.toggle("dark", darkOn());
}
// FR24's dark theme misses one thing: rows hover to a fixed pale yellow, under white text.
const DARK_CSS = ".dark .hover\\:bg-core-yellow-50:hover { background-color: color-mix(in srgb, #f8c023 12%, #2e2d2d) !important; }";
const MOON = '<path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2" d="M24.5 17.5A10 10 0 1 1 12.5 5.5a8 8 0 0 0 12 12Z"/>';
const SUN = '<circle cx="15" cy="15" r="5" stroke="currentColor" stroke-width="1.2"/><path stroke="currentColor" stroke-linecap="round" stroke-width="1.2" d="M15 3v3m0 18v3M3 15h3m18 0h3M6.5 6.5l2.1 2.1m12.8 12.8 2.1 2.1m0-17-2.1 2.1M8.6 21.4l-2.1 2.1"/>';

// The Dark/Light button, first in FR24's Settings/Share row and dressed as Share, so it reads as FR24's own.
function darkButton() {
  const share = document.querySelector('button[aria-label="Share"]');
  const row = share && share.parentElement;
  if (!row) return;
  let btn = row.querySelector("[data-esc-dark]");
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.className = share.className;
    btn.setAttribute("data-esc-dark", "");
    btn.addEventListener("click", () => {
      localStorage.setItem(DARK_KEY, darkOn() ? "0" : "1");
      syncDark();
      apply();
    });
    row.prepend(btn);
  }
  const label = darkOn() ? "Light" : "Dark";
  if (btn.getAttribute("aria-label") === label) return; // unchanged: rewriting it would wake the page observer again
  btn.setAttribute("aria-label", label);
  btn.title = darkOn() ? "Back to FR24's light page" : "FR24's dark theme on this page (esc's FR24 Toolbox)";
  btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 30 30" class="non-scaling-stroke size-xl shrink-0" aria-hidden="true">${darkOn() ? SUN : MOON}</svg>` +
    `<span aria-hidden="true" class="hidden whitespace-nowrap lg:inline">${label}</span>`;
}

function paint(box) {
  const c = colours(pageWord(box.textContent), document.documentElement.classList.contains("dark"));
  box.style.background = c.bg;
  box.style.borderRadius = "9999px"; // FR24 draws some pills (diverted) square; every Status pill reads as one shape
  for (const s of box.querySelectorAll("span")) {
    if (s.getAttribute("aria-hidden") === "true") s.style.background = c.dot;
    else s.style.color = c.text;
  }
}

// {hex flight id: flight} of flight/list.json answers, `rows` added to `by`. Unflown flights share an empty or repeated
// id, so an id that appears twice maps to nothing rather than to whichever flight came last.
function index(rows, by = {}) {
  for (const a of rows) {
    const id = a.identification && a.identification.id;
    if (id) by[id] = id in by ? null : a;
  }
  return by;
}

function pill(status) {
  const box = document.createElement("div");
  box.className = "inline-flex h-[25px] items-center gap-1.5 rounded-radius-full px-s py-xs";
  box.setAttribute(MARK, "");
  box.title = "From FR24 flight/list.json";
  const dot = document.createElement("span");
  dot.className = "inline-flex shrink-0 rounded-radius-full size-s";
  dot.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.className = "min-w-0 overflow-x-auto whitespace-nowrap text-sm";
  label.textContent = status.text;
  box.append(dot, label);
  return box;
}

// ----- Hidden Airports -----
// FR24 keeps some airports off its map (OLH, a seaplane base in Alaska). flight/list.json still names them, but the
// page's own flights have null there: a dash in From or To, and that end's times in UTC for want of a time zone.
// Put into the page's flights, FR24's app draws the airport and its times itself, in the table and in the narrow
// layout's cards, by the reader's own time settings.

// Airport `a` of flight/list.json the way the page's flights have it. No slug: a hidden airport has no page of its own,
// and FR24 draws an airport without a slug as text instead of a link.
function pageAirport(a) {
  return {
    id: a.id,
    slug: null,
    name: a.name,
    city: a.position?.region?.city || null,
    iata: a.code?.iata || null,
    icao: a.code?.icao || null,
    countryId: a.position?.country?.id ?? null,
    countryName: a.position?.country?.name || null,
    timezone: a.timezone?.name || null, // null reads as UTC; "" would throw in FR24's app
  };
}

// The page's flights that lack an airport and that flight/list.json has not answered yet. Kept, because the page's data
// only has the batch FR24 loaded last, while the table still shows the ones before it.
const lacking = new Set();

// Fills in the airports the page's flights lack. Changes each flight in place: FR24 stores the page's data in the
// browser history, which refuses the proxies a rebuilt list would hold.
function fillAirports() {
  if (!fill.airports) return;
  const page = document.querySelector("#app")?.__vue_app__?.config?.globalProperties?.$page;
  for (const f of page?.props?.flights || []) {
    if (f.flightId && !(f.origin && f.destination)) lacking.add(f);
  }
  for (const f of lacking) {
    if (!byId || !(f.flightId in byId)) continue;
    lacking.delete(f);
    for (const end of ["origin", "destination"]) {
      const a = !f[end] && byId[f.flightId]?.airport?.[end];
      if (a) f[end] = pageAirport(a);
    }
  }
}

// The logged-in user's FR24 token, the _frPl cookie; "" when logged out.
function token(cookie) {
  return (cookie.match(/(?:^|;\s*)_frPl=([^;]*)/) || [])[1] || "";
}

// The query for the flights after flight/list.json answer `res` to query `q`, `tail` the oldest flight answered so
// far; null when there are none. FR24 pages its recent flights by &page= until a page comes back empty; older ones
// only by a flight's departure and id (it ignores a &timestamp= from the last month or so).
function older(q, res, tail) {
  const rows = res.data || [];
  const more = !!(res.page && res.page.more);
  const n = +(q.match(/^&page=(\d+)$/) || [])[1];
  if (n && rows.length) return more ? `&page=${n + 1}` : null;
  if (!tail || !(n || (rows.length && more))) return null;
  return `&timestamp=${tail.time.scheduled.departure}&olderThenFlightId=${tail.identification.id}`;
}

// The last of rows that has an id and a departure, the flight older ones are asked from.
function oldest(rows) {
  return rows.filter((a) => a.identification && a.identification.id && a.time && a.time.scheduled &&
    a.time.scheduled.departure).at(-1);
}

const PAGES = 10; // shortcut: 10 asks a page view (some 900 flights back) spares FR24's rate limit; raise it if older rows come up empty

let fill = {}; // {status, airports}: the two switches, read once so that a page keeps one look until it is reloaded
let reg = "";
let byId = null; // null until the first answer
let next = "&page=1"; // the query for the next 100 flights; null when there are no more
let tail = null; // the oldest flight answered so far
let asked = 0;
let busy = false;

// Adds the next 100 flights of r to byId.
async function load(r) {
  busy = true;
  // Logged in, the _frPl cookie as &token= opens the account's history; logged out, FR24 answers the last 7 days.
  // Older rows keep the page's own status. (The Pinia accessToken and credentials:"include" do not work here.)
  const t = token(document.cookie);
  const url = `https://api.flightradar24.com/common/v1/flight/list.json?query=${encodeURIComponent(r)}` +
    "&fetchBy=reg&limit=100" + (next.startsWith("&page=") ? "" : "&page=1") + next + (t ? `&token=${t}` : "");
  try {
    const res = (await (await fetch(url)).json()).result.response;
    if (reg === r) {
      const known = byId ? Object.keys(byId).length : 0;
      byId = index(res.data || [], byId || {});
      tail = oldest(res.data || []) || tail;
      // an answer with nothing new would only be asked again
      next = ++asked < PAGES && (Object.keys(byId).length > known || !(res.data || []).length) ? older(next, res, tail) : null;
    }
  } catch (e) {
    console.warn("FR24 Flight Status: no answer for", r, e);
    if (reg === r) next = null; // no retry loop
  }
  busy = false;
  apply();
}

function apply() {
  const m = location.pathname.match(/^\/data\/aircraft\/([^/]+)/);
  if (!m) return;
  darkButton();
  const r = m[1].toLowerCase();
  if (r !== reg) {
    reg = r;
    byId = null;
    lacking.clear();
    next = "&page=1";
    tail = null;
    asked = 0;
  }
  fillAirports();
  let last = ""; // flight id of the bottom row, the oldest on screen
  // Statuses in the wide layout only: a <table> of tr[data-flight-id]; the narrow layout's article cards keep FR24's.
  for (const row of document.querySelectorAll("tr[data-flight-id]")) {
    const heads = [...row.closest("table").querySelectorAll("th")].map((th) => th.textContent.trim());
    const play = row.querySelector('a[href*="/data/playback/"]');
    const id = play && play.pathname.split("/").pop();
    if (id) last = id;
    const cell = row.children[heads.indexOf("Status")];
    if (!fill.status || !cell) continue;
    const status = byId && id && byId[id]?.status;
    let box = cell.querySelector(`[${MARK}]`);
    if (!box && status) {
      const page = cell.firstElementChild;
      // a row without generic falls back to its text's word, rather than throwing and leaving later rows unpainted
      if (!page || pageWord(page.textContent) !== (status.generic?.status?.text ?? pageWord(status.text || ""))) {
        if (page) page.style.display = "none"; // hidden, not removed: the page's framework still owns that node
        box = pill(status);
        cell.append(box);
      }
    }
    box = box || cell.firstElementChild;
    if (box) paint(box);
  }
  // Ask further back until the bottom row is answered: covers the first screen and each older page FR24 shows.
  if ((fill.status || fill.airports) && next !== null && !busy && (!byId || (last && !(last in byId)))) load(r);
}

// ===== Filter Colours (the map) =====
// Settings live in this site's localStorage; the map code reads them straight from cfg.

// FR24 route conditions: Airport (value = IATA code) and Country (value = FR24 countryId as a string),
// direction 'in' (destination), 'both', or anything else (origin, as before 'both' was handled).
const isRoute = (c) => c.type === 'Airport' || c.type === 'Country';
const toDest  = (c) => isRoute(c) && (c.direction === 'in' || c.direction === 'both');

// Altitude acts as a modifier (AND'd with the rest); all other condition types OR'd.
// Route conditions become lookup sets per side: a filter can hold ~100 airports.
function splitConditions(conditions) {
  const m = { alt: [], dest: new Set(), origin: new Set(), destCountry: new Set(), originCountry: new Set(), rest: [] };
  for (const c of conditions) {
    if (c.type === 'Altitude') m.alt.push(c);
    else if (isRoute(c)) {
      const country = c.type === 'Country';
      if (toDest(c)) (country ? m.destCountry : m.dest).add(c.value);
      if (c.direction !== 'in') (country ? m.originCountry : m.origin).add(c.value);
    }
    else m.rest.push(c);
  }
  m.anyOther = m.dest.size + m.origin.size + m.destCountry.size + m.originCountry.size + m.rest.length > 0;
  return m;
}

function filterColours() {

  // --- Settings ---
  // shortcut: localStorage is per browser, no cross-device sync; add an export/import box if that is missed.
  const STORE_KEY = 'fr24FilterColours';
  const DEFAULTS  = { groups: [], assignments: {}, showAllAirports: false, defaultAirportColor: '#ff3b3b', enabled: true, claimedAirports: [] };
  let cfg;
  try { cfg = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(STORE_KEY) || '{}') }; }
  catch (_) { cfg = { ...DEFAULTS }; }
  if ('extensionEnabled' in cfg) { cfg.enabled = cfg.extensionEnabled; delete cfg.extensionEnabled; } // the key v3.0–3.3 saved

  // Save, then show the change on the map.
  function saveConfig() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cfg)); }
    catch (e) { console.warn('[FR24FC] settings not saved:', e); }
    if (!cfg.enabled) { clearAll(); return; }
    if (aircraftStore) processAircraftMap(currentAircraftMap());
    else scheduleRedraw();
  }

  // Save the native fetch before any patch so the refresh handler can always reach the real API.
  const _nativeFetch = window.fetch;

  // filterId → {color, name} of its colour group, for every assigned filter.
  function getFilterColorMap() {
    const groupMeta = Object.fromEntries(cfg.groups.map(g => [g.id, { color: g.color, name: g.name }]));
    const result = {};
    for (const [filterId, groupId] of Object.entries(cfg.assignments)) {
      if (groupMeta[groupId]) result[filterId] = groupMeta[groupId];
    }
    return result;
  }

  function getPinia() {
    return document.querySelector('#app')?.__vue_app__?.config?.globalProperties?.$pinia || null;
  }

  function getAccessToken() {
    try {
      return getPinia()._s.get('dispatcher').$state.dispatcher.accessToken;
    } catch (_) { return null; }
  }

  // --- Filter loading (read once from page's server-rendered state) ---

  let allFilters = null; // [{id, conditions}]

  function loadFilters() {
    if (allFilters) return;
    try {
      const data = JSON.parse(document.querySelector('#app').dataset.page);
      allFilters = mapFilters(data.props.dispatcher.filters.filters);
    } catch (e) {
      console.warn('[FR24FC] filter load failed:', e);
    }
  }

  // --- Airline DB (numeric id → ICAO) for exact 'painted as' matching ---
  // FR24's feed attaches the livery airline as a numeric id (aircraft.logoId), but
  // only when the user's FR24 map settings have airline logos or logo-on-hover
  // enabled. The public airline list maps that id to the ICAO code filter
  // conditions use. Lazy: fetched once per session, only when an assigned filter
  // actually has a painted condition. Fail-soft: while null, matchesCond falls
  // back to the callsign heuristic.

  let _airlineIcaoById = null;
  let _airlineDbLoading = false;

  function ensureAirlineDb() {
    if (_airlineIcaoById || _airlineDbLoading) return;
    _airlineDbLoading = true;
    _nativeFetch('https://www.flightradar24.com/mobile/airlines?format=2&version=0')
      .then(r => r.json())
      .then(d => {
        if (!Array.isArray(d?.rows)) throw new Error('unexpected shape');
        _airlineIcaoById = new Map(d.rows.filter(a => a.icao).map(a => [a.id, a.icao]));
        // Re-match so already-coloured aircraft correct themselves with exact livery data
        if (aircraftStore) processAircraftMap(currentAircraftMap());
      })
      .catch(e => {
        console.warn('[FR24FC] airline db load failed (painted filters fall back to callsign):', e);
        setTimeout(() => { _airlineDbLoading = false; }, 60000); // allow a retry, rate-limited
      });
  }

  // --- Filter matching ---

  function matchesCond(ac, c) {
    switch (c.type) {
      case 'Registration': return ac.reg  === c.value;
      case 'Aircraft':     return ac.type === c.value;
      case 'Altitude':     return ac.alt  >= c.value[0] && ac.alt <= c.value[1];
      case 'Airline':
        // 'painted' matches exactly via the livery id when FR24 supplies one (needs
        // airline logos or logo-on-hover enabled in FR24's map settings) and the
        // airline db has loaded. Otherwise BOTH operators fall back to callsign
        // prefix — the callsign reflects the OPERATOR, so the fallback can
        // false-positive when a plane flies for an airline other than its livery.
        // 'operating' stays callsign-based: FR24
        // decodes the operator id from its feed but drops it before the aircraft
        // store, so exact operator matching has no data source (rare non-standard
        // callsigns are missed).
        if (c.operator === 'painted' && ac.logoId != null && _airlineIcaoById) {
          return _airlineIcaoById.get(ac.logoId) === c.value;
        }
        return !!(c.value && ac.callsign?.startsWith(c.value));
      default: return false;
    }
  }

  function matchesFilter(ac, m) {
    if (m.alt.length && !m.alt.some(c => matchesCond(ac, c))) return false;
    return !m.anyOther || m.dest.has(ac.dest) || m.origin.has(ac.origin) ||
      m.destCountry.has(countryOf.get(ac.dest)) || m.originCountry.has(countryOf.get(ac.origin)) ||
      m.rest.some(c => matchesCond(ac, c));
  }

  // Vue wraps store state in tracking proxies; reading through them for every aircraft is slow, so read the
  // plain object underneath (Vue's own __v_raw). FR24 swaps in a new object on each update rather than editing it.
  function rawOf(v) { return v?.__v_raw || v; }

  // --- Aircraft data: id → { lat, lng, filterId } ---
  // Colour is resolved at render time from the current config so colour changes
  // don't require re-running the full match loop

  const acData = new Map();

  // Off: take everything off the map. Airport locations are kept, so turning back on redraws them at once.
  function clearAll() {
    for (const el of markers.values()) el.remove();
    markers.clear();
    acData.clear();
    for (const el of apMarkers.values()) el.remove();
    apMarkers.clear();
    container?.querySelectorAll('[data-claimed]').forEach(el => el.remove());
  }

  function processAircraftMap(aircraftMap) {
    if (!cfg.enabled) return;
    loadFilters();
    if (!allFilters) return;

    const filterColorMap   = getFilterColorMap();
    const assignedFilters  = allFilters
      .filter(f => f.enabled && filterColorMap[f.id])
      .sort((a, b) => {
        // First match wins in the loop below, so highest priority sorts FIRST:
        // destination (Airport or Country, direction in or both), then reg, then everything else.
        // (Was ascending, which inverted the documented priority: a reg filter
        // stole the match from a destination filter. Fixed 2026-07-16.)
        function prio(f) {
          if (f.conditions.some(toDest)) return 2;
          if (f.conditions.some(c => c.type === 'Registration')) return 1;
          return 0;
        }
        return prio(b) - prio(a);
      });

    acData.clear();
    if (!assignedFilters.length) { scheduleRedraw(); return; } // nothing coloured: skip the per-aircraft pass

    if (!_airlineIcaoById && assignedFilters.some(f =>
      f.conditions.some(c => c.type === 'Airline' && c.operator === 'painted'))) ensureAirlineDb();

    const matchers = assignedFilters.map(f => ({ id: f.id, conds: splitConditions(f.conditions) }));
    for (const id in aircraftMap) {
      const a = aircraftMap[id];
      // FR24 only puts a field on the feed record when its own display needs it, so
      // type/registration/from/to arrive only while the user has FR24's aircraft
      // labels on with Type/Registration/Route ticked (same gating as logoId).
      // Undefined when they are off, which fails the === compares harmlessly.
      // Was reading a.icao for type, which is never populated - that is what made
      // type filters look impossible to support.
      const ac = {
        lat:      a.latitude,
        lng:      a.longitude,
        alt:      a.altitude,
        type:     a.type,
        reg:      a.registration,
        origin:   a.from,
        dest:     a.to,
        callsign: a.callsign,
        logoId:   a.logoId,
      };
      for (const f of matchers) {
        if (matchesFilter(ac, f.conds)) {
          acData.set(id, { lat: ac.lat, lng: ac.lng, filterId: f.id, alt: ac.alt });
          break; // first matched filter wins
        }
      }
    }

    scheduleRedraw();
  }

  // --- Pinia store watch ---

  let aircraftStore    = null;
  let dispatcherStore  = null;
  let filterAirportCodes = new Set(); // airports named in enabled filters: the ones that get a dot
  let onFiltersChanged   = () => {};  // set by the panel, to re-list filters while it is open

  function updateAirportCodes() {
    const codes = new Set(allFilters.filter(f => f.enabled)
      .flatMap(f => f.conditions.filter(c => c.type === 'Airport').map(c => c.value)));
    if (codes.size === filterAirportCodes.size && [...codes].every(c => filterAirportCodes.has(c))) return;
    filterAirportCodes = codes;
    locateAirports();
  }

  // Normalise a raw filter list; id ALWAYS coerced to string so the number/string
  // strict comparisons downstream (DELETE interceptor, isDestFilter) stay consistent.
  // Conditions are copied out of the store: read through Vue's tracking proxies, matching 2,000 aircraft against
  // ~1,000 airport conditions took ~290ms on every feed update.
  function mapFilters(list) {
    return rawOf(list).map(f => ({ id: String(f.id), name: f.name, enabled: f.enabled,
      conditions: rawOf(f.conditions).map(c => ({ ...rawOf(c) })) }));
  }

  // Rebuild allFilters from a fetched/store list and run the standard follow-ups.
  // NOT for loadFilters, which must not fire these before the stores exist
  // (loadFilters uses mapFilters only).
  function applyFilterList(list) {
    allFilters = mapFilters(list);
    updateAirportCodes();
    if (aircraftStore) processAircraftMap(currentAircraftMap());
    onFiltersChanged();
  }

  function storeFilterList() { return dispatcherStore?.$state.dispatcher?.filters?.filters; }

  // Re-fetch the filter list from FR24's webAPI and rebuild internal state.
  // Native fetch keeps this out of the fetch interceptor below.
  function refetchFilters(token) {
    return _nativeFetch('https://www.flightradar24.com/webapi/v1/filters?only=filters', {
      headers: { accesstoken: token },
    }).then(r => r.json()).then(({ data: d }) => {
      const list = d?.filters;
      if (list) applyFilterList(list);
    });
  }


  const dispatcherTimer = setInterval(() => {
    const dispatcher = getPinia()?._s?.get('dispatcher');
    if (!dispatcher) return;
    clearInterval(dispatcherTimer);
    dispatcherStore = dispatcher;
    // Like the aircraft store: watch for a new filter list, not a deep $subscribe on the whole dispatcher.
    // shortcut: an in-place edit of the list is missed; the fetch hook below catches FR24's own saves and deletes.
    let lastList = null;
    const watchList = () => {
      const list = rawOf(storeFilterList());
      if (list && list !== lastList) { lastList = list; applyFilterList(list); }
    };
    watchList();
    setInterval(watchList, 1000);

    // Intercept fetch to catch filter save/delete API calls
    const _origFetch = window.fetch;
    window.fetch = async function(...args) {
      const response = await _origFetch.apply(this, args);
      const url    = (typeof args[0] === 'string' ? args[0] : args[0]?.url) || '';
      const method = (args[1]?.method || 'GET').toUpperCase();
      if (method === 'GET' || !url.includes('filter')) return response;

      if (method === 'DELETE') {
        const id = url.match(/\/(\d+)\/?$/)?.[1];
        if (id && allFilters) applyFilterList(allFilters.filter(f => f.id !== id));
      } else {
        response.clone().json().then(({ data }) => {
          const raw = data?.filters;
          if (!raw) {
            // empty=true response omits filter list; fetch it fresh so enable/disable is reflected immediately
            const token = getAccessToken();
            if (token) refetchFilters(token).catch(() => {});
            return;
          }
          applyFilterList(raw);
        }).catch(e => console.warn('[FR24FC] response parse error:', e));
      }
      return response;
    };
  }, 200);

  function currentAircraftMap() { return rawOf(aircraftStore.$state.aircraftMap); }

  // Not store.$subscribe: that is a deep watch, so Vue re-walks every field of every aircraft on each feed update,
  // which froze the page with the whole world's traffic. FR24 replaces the map on each update, so an identity check is enough.
  let lastAircraftMap = null;
  const storeTimer = setInterval(() => {
    if (!aircraftStore) {
      aircraftStore = getPinia()?._s?.get('aircraft') || null;
      if (!aircraftStore) return;
    }
    const map = currentAircraftMap();
    if (!map || map === lastAircraftMap) return;
    lastAircraftMap = map;
    processAircraftMap(map);
  }, 500);

  // --- Map overlay ---

  let mapObj       = null;
  let container    = null;
  let overlayProj  = null;
  const markers = new Map(); // id → div element

  function initOverlay(map) {
    if (mapObj) return;
    mapObj    = map;
    container = document.createElement('div');
    // z-index 200 sits under FR24's aircraft canvas; ring shape keeps direction arrow visible through the transparent centre
    container.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:200;';
    map.getDiv().appendChild(container);
    map.addListener('bounds_changed',     scheduleRedraw);
    map.addListener('projection_changed', scheduleRedraw);

    // Use OverlayView to get fromLatLngToContainerPixel — the only API that
    // correctly handles grey bars and extreme zoom-out without manual maths.
    const ov = new google.maps.OverlayView();
    ov.onAdd    = function() {};
    ov.draw     = function() { overlayProj = this.getProjection(); scheduleRedraw(); };
    ov.onRemove = function() { overlayProj = null; };
    ov.setMap(map);
  }

  let rafId = null;
  function scheduleRedraw() {
    if (!rafId) rafId = requestAnimationFrame(() => { rafId = null; redraw(); });
  }

  // Use OverlayView projection for pixel coords — handles grey bars, zoom limits,
  // and extended bounds automatically; proj and scale serve the fallback and the antimeridian wrap.
  function toPixel(proj, scale, lat, lng) {
    if (overlayProj) {
      const px = overlayProj.fromLatLngToContainerPixel(new google.maps.LatLng(lat, lng));
      if (px) {
        // antimeridian wrap: if x is far off-screen, shift by one world width
        const worldW = 256 * scale;
        let { x, y } = px;
        if (x < -worldW / 2) x += worldW;
        else if (x > container.offsetWidth + worldW / 2) x -= worldW;
        return { x, y };
      }
    }
    // fallback (before overlayProj is ready): centre-anchor formula
    const wp     = proj.fromLatLngToPoint(new google.maps.LatLng(lat, lng));
    const cp     = proj.fromLatLngToPoint(mapObj.getCenter());
    const worldW = 256 * scale;
    let x = container.offsetWidth  / 2 + (wp.x - cp.x) * scale;
    const y = container.offsetHeight / 2 + (wp.y - cp.y) * scale;
    if (x < -worldW / 2) x += worldW;
    else if (x > worldW * 1.5) x -= worldW;
    return { x, y };
  }

  function redraw() {
    if (!cfg.enabled || !mapObj || !container) return;
    const proj   = mapObj.getProjection();
    const bounds = mapObj.getBounds();
    if (!proj || !bounds) return;

    const filterColorMap = getFilterColorMap();
    const ne        = proj.fromLatLngToPoint(bounds.getNorthEast());
    const sw        = proj.fromLatLngToPoint(bounds.getSouthWest());
    // scale derived from bounds span, not getZoom() — keeps scale/bounds in sync during zoom animation
    const worldSpan   = ne.x >= sw.x ? (ne.x - sw.x) : (256 - sw.x + ne.x);
    const scale     = container.offsetWidth / worldSpan;

    const seen = new Set();
    for (const [id, { lat, lng, filterId, alt }] of acData) {
      const meta = filterColorMap[filterId];
      if (!meta) continue; // filter unassigned — skip
      const { color, name } = meta;

      if (!bounds.contains({ lat, lng })) continue; // off screen: its ring is removed below
      seen.add(id);
      const { x, y } = toPixel(proj, scale, lat, lng);

      if (!markers.has(id)) {
        const el = document.createElement('div');
        // ring not filled circle — aircraft direction arrow stays visible through transparent centre
        el.style.cssText = 'position:absolute;width:26px;height:26px;border-radius:50%;transform:translate(-50%,-50%);background:transparent;border:3px solid transparent;z-index:2;';
        const lbl = document.createElement('span');
        lbl.style.cssText = 'position:absolute;right:calc(100% + 4px);top:50%;transform:translateY(-50%);white-space:pre;text-align:center;font:bold 11px/1.4 sans-serif;color:#fff;background:rgba(25,30,40,0.85);padding:2px 5px;border-radius:3px;';
        el.appendChild(lbl);
        container.appendChild(el);
        markers.set(id, el);
      }
      const el    = markers.get(id);
      el.style.borderColor = color;
      el.style.opacity     = '0.9';
      el.style.left       = x + 'px';
      el.style.top        = y + 'px';
      el.firstChild.textContent = (name || '') + (alt ? '\n' + alt.toLocaleString() + 'ft' : '');
    }

    for (const [id, el] of markers) {
      if (!seen.has(id)) { el.remove(); markers.delete(id); }
    }

    drawAirportDots(proj, scale);
    drawClaimedAirports(proj, scale);
  }

  // --- Google Maps hook ---

  function hookMaps() {
    const Orig = google.maps.Map;
    function PatchedMap(el, opts) {
      const m = new Orig(el, opts);
      initOverlay(m);
      google.maps.Map = Orig;
      return m;
    }
    PatchedMap.prototype = Orig.prototype;
    google.maps.Map = PatchedMap;

    const origSetMap = google.maps.OverlayView.prototype.setMap;
    google.maps.OverlayView.prototype.setMap = function (map) {
      if (map) initOverlay(map);
      return origSetMap.apply(this, arguments);
    };

    // A map FR24 built before this hook ran (the 50ms poll slows to 1s in a background tab) is caught here:
    // FR24 asks its map for the zoom several times a second.
    const origGetZoom = Orig.prototype.getZoom;
    Orig.prototype.getZoom = function () {
      initOverlay(this);
      return origGetZoom.apply(this, arguments);
    };
  }

  const hookTimer = setInterval(() => {
    if (!window.google?.maps?.Map) return;
    clearInterval(hookTimer);
    hookMaps();
  }, 50);

  // --- Airport hunt dots ---

  const airportDots  = new Map(); // iata → {lat, lng, country}, for filterAirportCodes
  const claimedDots  = new Map(); // iata → {lat, lng}, for cfg.claimedAirports
  const apMarkers    = new Map(); // iata → div element
  const countryOf    = new Map(); // iata → FR24 countryId as a string, for Country conditions
  let   apStoreRef   = null;

  // Airport store shape varies across FR24 builds; probe the known keys.
  function getAirportData(state) {
    return rawOf(state.airportMap ?? state.airports ?? state.airportsMap);
  }

  // Extract code (IATA first, as claimed airports and filters use) + coords from an airport-store record.
  function airportEntry(ap) {
    return {
      code: ap.iata || ap.icao || ap.code || ap.id,
      lat:  ap.lat ?? ap.latitude,
      lng:  ap.lon ?? ap.lng ?? ap.longitude,
    };
  }

  // Look up where the filter and claimed airports are. Run when either list or the airport store changes.
  function locateAirports() {
    const data = apStoreRef && getAirportData(apStoreRef.$state);
    if (!data) return;
    airportDots.clear();
    claimedDots.clear();
    countryOf.clear();
    const claimed = new Set(cfg.claimedAirports);
    for (const ap of Array.isArray(data) ? data : Object.values(data)) {
      const { code, lat, lng } = airportEntry(ap);
      if (code && ap.countryId != null) countryOf.set(code, String(ap.countryId));
      if (!code || lat == null || lng == null) continue;
      if (filterAirportCodes.has(code)) airportDots.set(code, { lat, lng, country: ap.country });
      if (claimed.has(code)) claimedDots.set(code, { lat, lng });
    }
    scheduleRedraw();
  }

  const apStoreTimer = setInterval(() => {
    const pinia = getPinia();
    if (!pinia) return;
    for (const store of pinia._s.values()) {
      if (!store.$state || !getAirportData(store.$state)) continue;
      clearInterval(apStoreTimer);
      apStoreRef = store;
      // Same as the aircraft store: a deep $subscribe re-walks ~7,000 airports on every change; watch for a new object.
      let last = null;
      const watch = () => {
        const d = getAirportData(store.$state);
        if (d && d !== last) { last = d; locateAirports(); }
      };
      watch();
      setInterval(watch, 1000);
      return;
    }
  }, 500);

  function drawAirportDots(proj, scale) {
    const countryColor = {};
    for (const g of cfg.groups) if (g.name && g.color) countryColor[g.name] = g.color;

    // Cleanup stale markers (removed from filter or lost country colour)
    for (const [code, el] of apMarkers) {
      const dot = airportDots.get(code);
      if (!dot || (!cfg.showAllAirports && !countryColor[dot.country])) {
        el.remove();
        apMarkers.delete(code);
      }
    }

    // bounds-cull — only position dots inside the current viewport; hide others without destroying them
    const viewBounds = mapObj.getBounds();

    for (const [code, { lat, lng, country }] of airportDots) {
      const color = countryColor[country];
      if (!cfg.showAllAirports && !color) continue;

      if (viewBounds && !viewBounds.contains(new google.maps.LatLng(lat, lng))) {
        const el = apMarkers.get(code);
        if (el) el.style.display = 'none';
        continue;
      }

      let el = apMarkers.get(code);
      if (!el) {
        el = document.createElement('div');
        el.dataset.ap = code;
        el.style.cssText = 'position:absolute;width:14px;height:14px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1px #000;transform:translate(-50%,-50%);pointer-events:auto;cursor:default;z-index:1;';
        const lbl = document.createElement('span');
        lbl.style.cssText = 'display:none;position:absolute;bottom:calc(100% + 5px);left:50%;transform:translateX(-50%);white-space:nowrap;font:bold 11px/1.4 sans-serif;color:#fff;background:rgba(25,30,40,0.85);padding:2px 5px;border-radius:3px;pointer-events:none;';
        lbl.textContent = code;
        el.appendChild(lbl);
        // Raise above aircraft rings (z-index:2) on hover so the code popup isn't buried
        el.addEventListener('mouseenter', () => { lbl.style.display = 'block'; el.style.zIndex = '3'; });
        el.addEventListener('mouseleave', () => { lbl.style.display = 'none';  el.style.zIndex = '1'; });
        container.appendChild(el);
        apMarkers.set(code, el);
      }
      el.style.display = '';
      el.style.background = color || cfg.defaultAirportColor;
      const { x, y } = toPixel(proj, scale, lat, lng);
      el.style.left = x + 'px';
      el.style.top  = y + 'px';
    }
  }

  function drawClaimedAirports(proj, scale) {
    // Remove rings for codes no longer claimed
    for (const el of container.querySelectorAll('[data-claimed]')) {
      if (!claimedDots.has(el.dataset.claimed)) el.remove();
    }
    for (const [code, { lat, lng }] of claimedDots) {
      const { x, y } = toPixel(proj, scale, lat, lng);
      let el = container.querySelector(`[data-claimed="${code}"]`);
      if (!el) {
        el = document.createElement('div');
        el.dataset.claimed = code;
        el.style.cssText = 'position:absolute;width:14px;height:14px;border-radius:50%;border:3px solid #ffd700;background:transparent;box-shadow:0 0 0 1px rgba(0,0,0,0.6);transform:translate(-50%,-50%);pointer-events:none;';
        container.appendChild(el);
      }
      el.style.left = x + 'px';
      el.style.top  = y + 'px';
    }
  }

  // --- Settings panel, opened from a raven button among FR24's map buttons ---

  const PRESETS = ['#ffadad','#ffd6a5','#fdffb6','#caffbf','#9bf6ff','#a0c4ff','#bdb2ff','#ffc6ff'];

  const PANEL_CSS = `
  * { box-sizing: border-box; }
  .panel { position: fixed; z-index: 2147483647; width: 320px; overflow-y: auto; scrollbar-width: thin; padding: 12px; background: #fff; color: #111; border-radius: 8px; box-shadow: 0 4px 24px rgba(0,0,0,.35); font: 13px/1.5 system-ui, sans-serif;
           opacity: 0; transform: translateX(12px) scale(.97); transform-origin: top right; visibility: hidden;
           transition: opacity .18s ease-in, transform .18s ease-in, visibility 0s .18s; }
  .panel.open { opacity: 1; transform: none; visibility: visible; transition: opacity .22s ease-out, transform .22s ease-out; }
  .panel:focus { outline: none; }
  #tab-filters:not([hidden]), #tab-airports:not([hidden]), #tab-history:not([hidden]) { animation: tab-in .22s ease-out; }
  @keyframes tab-in { from { opacity: 0; } }
  /* flow-root always: the ease's overflow:hidden otherwise stops the first heading's margin collapsing,
     so the content sat 12px low for the whole ease and jumped up when it ended */
  #tabBody { display: flow-root; }
  #tab-filters > h3:first-child, #tab-airports > h3:first-child, #tab-history > h3:first-child { margin-top: 0; }
  #tabBody.sizing { overflow: hidden; transition: height .22s ease-out; }
  @media (prefers-reduced-motion: reduce) { .panel, .panel.open { transition: none; } #tab-filters, #tab-airports, #tab-history { animation: none !important; } }
  button:focus-visible { outline: 2px solid #06b; outline-offset: 2px; }
  h3 { margin: 12px 0 6px; font-size: 11px; text-transform: uppercase; letter-spacing: .07em; opacity: .45; }
  .head { display: flex; align-items: center; gap: 6px; margin: 0 0 8px; }
  .title { font-weight: 600; font-size: 12px; }
  #version { flex: 1; font-size: 10px; color: #999; }
  #close { background: none; border: none; cursor: pointer; color: #999; font-size: 18px; line-height: 1; padding: 0 2px; }
  #close:hover { color: #333; }
  .top-bar { display: flex; gap: 6px; margin-bottom: 8px; }
  .top-bar button { flex: 1; padding: 5px 8px; border: 1px solid #ccc; border-radius: 4px; background: none; cursor: pointer; font: inherit; color: #666; }
  .tabs { display: flex; margin-bottom: 12px; border: 1px solid #ccc; border-radius: 6px; overflow: hidden; }
  .tab { flex: 1; padding: 6px 8px; background: none; border: none; cursor: pointer; font: inherit; font-size: 12px; color: #666; }
  .tab.active { background: #111; color: #fff; font-weight: 600; }
  .tab:not(.active):hover { background: #f5f5f5; }
  .group { display: flex; align-items: center; gap: 6px; margin: 4px 0; }
  input[type=color] { width: 32px; height: 26px; border: 1px solid #ccc; border-radius: 4px; padding: 1px; cursor: pointer; flex-shrink: 0; }
  input[type=text] { flex: 1; padding: 3px 7px; border: 1px solid #ccc; border-radius: 4px; font: inherit; min-width: 0; color: inherit; background: #fff; }
  .del { background: none; border: none; cursor: pointer; color: #bbb; font-size: 18px; line-height: 1; padding: 0 2px; flex-shrink: 0; }
  .del:hover { color: #d00; }
  .swatches { display: flex; gap: 3px; margin: 0 0 6px 38px; }
  .swatch { width: 22px; height: 16px; border-radius: 3px; cursor: pointer; border: 2px solid transparent; padding: 0; }
  .swatch:hover { border-color: #333; }
  .row { display: flex; gap: 6px; margin-top: 6px; }
  .dashed { flex: 1; padding: 5px 8px; border: 1px dashed #ccc; background: none; cursor: pointer; border-radius: 4px; color: #666; font: inherit; }
  .dashed:hover { border-color: #999; color: #333; }
  .filter-row { display: flex; align-items: center; gap: 6px; margin: 3px 0; }
  .filter-name { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; }
  select { font: 12px system-ui; padding: 2px 4px; border: 1px solid #ccc; border-radius: 4px; max-width: 130px; color: inherit; background: #fff; }
  .muted { font-size: 12px; color: #999; font-style: italic; }
  .airport-setting { display: flex; align-items: center; gap: 8px; margin: 4px 0; font-size: 12px; }
  .airport-setting label { cursor: pointer; }
  .chip { display: flex; align-items: center; gap: 3px; background: #fef9c3; border: 1px solid #fcd34d; border-radius: 4px; padding: 2px 6px; font-size: 12px; font-weight: 600; }
  .chip button { background: none; border: none; cursor: pointer; color: #92400e; font-size: 14px; line-height: 1; padding: 0 0 0 3px; }
  #claimedList { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 4px; }
  #claimInput { text-transform: uppercase; }
  #addClaim { padding: 3px 10px; border: 1px solid #ccc; border-radius: 4px; background: none; cursor: pointer; font: inherit; color: inherit; }
  #clearClaims { width: 100%; padding: 3px 8px; margin-bottom: 4px; border: 1px solid #fca5a5; border-radius: 4px; background: none; cursor: pointer; font: inherit; color: #dc2626; font-size: 12px; }
  `;

  const PANEL_HTML = `
  <div class="panel" id="panel" role="dialog" aria-label="esc's FR24 Toolbox settings" tabindex="-1">
    <div class="head">
      <span class="title">esc's FR24 Toolbox</span>
      <span id="version"></span>
      <button id="close" title="Close" aria-label="Close">×</button>
    </div>
    <div class="top-bar">
      <button id="refreshFilters">↺ Refresh</button>
      <button id="toggleEnabled"></button>
    </div>
    <div class="tabs">
      <button class="tab active" data-tab="filters">Filters</button>
      <button class="tab" data-tab="airports">Airports</button>
      <button class="tab" data-tab="history">Flight history</button>
    </div>
    <div id="tabBody">
    <div id="tab-filters">
      <h3>Colour Groups</h3>
      <div id="groups"></div>
      <div class="row">
        <button class="dashed" id="addGroup">+ Add group</button>
        <button class="dashed" id="autoCreateGroups" title="Create a colour group for each FR24 filter that doesn't already have one">↪ From filters</button>
      </div>
      <h3>Filter Assignments</h3>
      <div id="filters"></div>
    </div>
    <div id="tab-airports" hidden>
      <h3>Filter Airport Dots</h3>
      <div class="airport-setting">
        <input type="checkbox" id="showAllAirports">
        <label for="showAllAirports">Show all airport dots</label>
      </div>
      <div class="airport-setting">
        <input type="color" id="defaultAirportColor">
        <label for="defaultAirportColor">Default colour (when no group matches)</label>
      </div>
      <h3>Claimed Airports</h3>
      <div class="row" style="margin:0 0 6px">
        <input type="text" id="claimInput" placeholder="IATA code e.g. LHR" maxlength="4" aria-label="Airport code">
        <button id="addClaim">Add</button>
      </div>
      <div id="claimedList"></div>
      <button id="clearClaims" hidden>Clear all claimed airports</button>
    </div>
    <div id="tab-history" hidden>
      <h3>Aircraft History Pages</h3>
      <div class="airport-setting">
        <input type="checkbox" id="flightStatus">
        <label for="flightStatus">Fill in and colour flight statuses</label>
      </div>
      <div class="airport-setting">
        <input type="checkbox" id="hiddenAirports">
        <label for="hiddenAirports">Show hidden airports and their local times</label>
      </div>
      <p class="muted">Aircraft pages already open change when you reload them.</p>
    </div>
    </div>
  </div>`;

  // The raven as an outline, like FR24's own map icons: a white-on-transparent mask so it takes their colour (white, yellow on hover).
  const RAVEN = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAASDSURBVGhD1ZhZyG5jFMePMZnrHMIxZkjnkCGRo0QulDJdECId5JgyFMqQDBlKmacyZMwdMpaSoWRKpjJcCEVyQeaZn/5fa2md9ax3+PZ+z8Ve9evd73rWM+xnWGvtZwGwYMg0iqHRKIZGoxgajWJoNIqh0SiGRqMYGo2iA5cD9wI7ADsDuwF7AocbmxR1ZkajmCeXMVl+B64Ftizq96ZRTIlm+KU80gnyL/ATcFbRXmcaxQRWB64E/kqDew54GXgBeBZ4CrgDuB/4Mdn+AdwJbAusX/QxLxrFGNYFnk6D+Qw4xl4s2zsbAmcCH6e6fwN/2kvuYVts76L+WBrFCDR4zbCLtsNdps+24gDglFS+AXAp8G1op5IngZOB7Yp2GxpFwWrA46EDbR8NLts5y+wFJQ8V5esBpwLv2CqME62atuziop05GkXBFaFBDf6owiaicpcXi/LIxsDZwPPAu8AHoW6U3+xF1spt5AYz2go+S5pVzVy2yawJ3AQ8A+xelE9iP+A64K1ihV7NcSVXjshD6JC63FbYrGo2NY/lW1LykennbHKFyA2hkpZ37cJmFIcV9idZZD4HOAM4zf7rwIoT7fd0+9VW1HlaCBwJ/BzG8wqwhtrNHTtLzcVJ5LeVHmSbcdxuUfpA7wh4LQzA5e3wHFc7imb/E+CLtBJzATF37CgwuSgNyOWTuAb4x+p/BdwIvBl8v8sb4TnHiUriS34uD5k7FvsHoy/N7WWbafgmtCPRdtg6lMujaGW11bRN5JqvBx60mKMB+iSMkmW5UyHX57K8KJ8WRWd5IXkULf8+ppcXucgGKNHM53RjnOgsPGIpy+LcaZz9D8P+7YuCoWZcM/196GMa+dXig1KOE4CNYtu5IyVhLspxcnlfLgjt/2IHW2fiO/N68kyHWLarZE+BLrexEvHPNiFwyNeOS9C6sCicC82qpwf67fzRE/9cEmbn3Gw4Ay4M7f8wq+0Z/3geopO/RTbsiVbzU2tfW8cPdG/8YacwO+popYMyAzRglyeK8s74w3mhA4lc1fHZuAfnh7b1nMs74w/R+7joIDcVOhI/hnYtyjvjDwo27wMHW27uclCu0IElIYd5vSjvRaMADg0vcF9RPl9uCe0dW5T3olEA64RoqQCj1EI5+S6F7TR8bW3pfqhrXjWSRmHcHWbNRdtgvh8124f6yjxzeW8ahRHdXhS9xHGF/Sh0plweLsp70ygCyt+Vp+wFXB0GIhere5xsX6GXdbm5KO9NowhsZkmVnhX2devmolRYuU2uk1EscdFHTS7vTaMYgwbs6YDkPcufNi9snSOC/T1FeW8axQTkiXRBG0XbTPeg2VZo+7noMzWX96ZRTMHRxeWu5OLCVlcz/lmor7Jc3ptGMSXyUrom0cd7FLnZfOOsCO8y6yy38wtEHggDlChd1gXtCmArO7wus0wQ52gUHVCuf1W6LnFR3Ii30Y8W9XvRKHqwI3BrcZ0SRbcPSlVy3c40ihmgFdnXgp+u0ONtmmQWGe7/NIpVgOKErkOU2T42ZQCcmkYxNP4D8cWIxze/Va8AAAAASUVORK5CYII=';

  // Same classes as FR24's own round map buttons, so size, spacing, shadow and hover match; the inline
  // styles keep it looking right if FR24 renames those classes.
  const OPEN_HTML = `<button type="button" class="group relative flex size-10 items-center justify-center rounded-full shadow-default bg-gray-1300/90 hover:text-yellow-500 text-white"
    style="width:40px;height:40px;border:0;border-radius:9999px;background-color:rgba(57,57,57,.9);display:flex;align-items:center;justify-content:center;cursor:pointer"
    title="esc's FR24 Toolbox" aria-label="esc's FR24 Toolbox settings" aria-expanded="false">
    <span aria-hidden="true" style="width:24px;height:24px;background:currentColor;-webkit-mask:url(${RAVEN}) center/contain no-repeat;mask:url(${RAVEN}) center/contain no-repeat"></span></button>`;

  function escapeHtml(s) {
    return (s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // FR24's keyboard shortcuts (e.g. "s") see keys typed in the panel as typed on the page, because the shadow DOM
  // hides that they came from an input. Registered at document-start on window's capture phase, so it runs before
  // any FR24 listener; stopping propagation leaves typing itself (the default action) untouched.
  let panelHost = null;
  let onPanelKey = () => {};
  for (const type of ['keydown', 'keypress', 'keyup']) {
    window.addEventListener(type, e => {
      if (!panelHost || e.target !== panelHost) return;
      e.stopImmediatePropagation();
      if (type === 'keydown') onPanelKey(e);
    }, true);
  }

  // A click outside the open panel only closes it: the whole click (press, release, click) is kept from FR24,
  // which would otherwise take it as a map click and hide its controls. Window capture, so this runs first.
  let closeIfOutside = () => false;
  let swallowing = false;
  const swallow = e => { e.stopImmediatePropagation(); e.preventDefault(); };
  window.addEventListener('pointerdown', e => {
    swallowing = closeIfOutside(e);
    if (swallowing) swallow(e);
  }, true);
  for (const type of ['mousedown', 'pointerup', 'mouseup', 'click', 'dblclick']) {
    window.addEventListener(type, e => {
      if (!swallowing) return;
      swallow(e);
      if (type === 'click') swallowing = false;
      // a press that turns into a drag has no click: stop swallowing shortly after the release
      else if (type === 'pointerup') setTimeout(() => { swallowing = false; }, 300);
    }, true);
  }

  function buildPanel() {
    const host = document.createElement('div');
    const root = host.attachShadow({ mode: 'open' }); // keeps FR24's CSS out of the panel and ours out of FR24
    root.innerHTML = `<style>${PANEL_CSS}</style>${PANEL_HTML}`;
    document.body.appendChild(host);
    panelHost = host;
    const $ = id => root.getElementById(id);
    const panel = $('panel');
    const isOpen = () => panel.classList.contains('open');

    const openWrap = document.createElement('div');
    openWrap.className = 'pointer-events-auto mt-2'; // FR24's gap between its button groups
    openWrap.innerHTML = OPEN_HTML;
    const openBtn = openWrap.firstElementChild;

    // Sit under FR24's "Center user location" button, in its own column, so it moves with the map's right edge.
    // FR24's framework can re-render that column and drop foreign nodes, so keep putting it back.
    // shortcut: no button if FR24 renames #location-button; look for the new anchor when that happens.
    function placeOpenButton() {
      if (openWrap.isConnected) return;
      const group = document.getElementById('location-button')?.parentElement;
      if (group) group.after(openWrap);
    }
    placeOpenButton();
    setInterval(placeOpenButton, 1000);
    const filterList = () => { loadFilters(); return allFilters || []; };

    function setToggleUI() {
      const btn = $('toggleEnabled'), on = cfg.enabled;
      btn.textContent       = on ? 'On' : 'Off';
      btn.style.background  = on ? '#22c55e' : '#ef4444';
      btn.style.color       = '#fff';
      btn.style.borderColor = on ? '#16a34a' : '#dc2626';
    }

    function render() { renderGroups(); renderFilters(); renderClaimed(); }

    function renderGroups() {
      const el = $('groups');
      el.innerHTML = '';
      for (const g of cfg.groups) {
        const row = document.createElement('div');
        row.className = 'group';

        const colorInput = document.createElement('input');
        colorInput.type  = 'color';
        colorInput.value = g.color;
        colorInput.setAttribute('aria-label', 'Group colour');
        colorInput.addEventListener('input', e => { g.color = e.target.value; saveConfig(); });

        const nameInput = document.createElement('input');
        nameInput.type        = 'text';
        nameInput.value       = g.name;
        nameInput.placeholder = 'Group name';
        nameInput.setAttribute('aria-label', 'Group name');
        nameInput.addEventListener('input', e => { g.name = e.target.value; saveConfig(); renderFilters(); });

        const del = document.createElement('button');
        del.className   = 'del';
        del.textContent = '×';
        del.title       = 'Delete group';
        del.setAttribute('aria-label', 'Delete group');
        del.addEventListener('click', () => {
          for (const fId of Object.keys(cfg.assignments)) {
            if (cfg.assignments[fId] === g.id) delete cfg.assignments[fId];
          }
          cfg.groups = cfg.groups.filter(x => x.id !== g.id);
          saveConfig();
          render();
        });

        const swatches = document.createElement('div');
        swatches.className = 'swatches';
        for (const hex of PRESETS) {
          const s = document.createElement('button');
          s.className = 'swatch';
          s.style.background = hex;
          s.title = hex;
          s.setAttribute('aria-label', 'Colour ' + hex);
          s.addEventListener('click', () => { g.color = hex; colorInput.value = hex; saveConfig(); });
          swatches.appendChild(s);
        }

        row.append(colorInput, nameInput, del);
        el.append(row, swatches);
      }
    }

    function renderFilters() {
      const el = $('filters');
      const filters = filterList();
      el.innerHTML = filters.length ? '' : '<p class="muted">No FR24 filters found yet. Log in to FR24 and add some filters, then press Refresh.</p>';
      for (const f of filters) {
        const row = document.createElement('div');
        row.className = 'filter-row';

        const name = document.createElement('span');
        name.className   = 'filter-name';
        name.textContent = f.name;
        name.title       = f.name;

        const sel = document.createElement('select');
        sel.setAttribute('aria-label', 'Colour group for ' + f.name);
        sel.innerHTML = '<option value="">— none —</option>' +
          cfg.groups.map(g => {
            const selected = cfg.assignments[f.id] === g.id ? ' selected' : '';
            return `<option value="${escapeHtml(g.id)}"${selected}>${escapeHtml(g.name || 'Unnamed')}</option>`;
          }).join('');
        sel.addEventListener('change', e => {
          if (e.target.value) cfg.assignments[f.id] = e.target.value;
          else delete cfg.assignments[f.id];
          saveConfig();
        });

        row.append(name, sel);
        el.appendChild(row);
      }
    }

    function renderClaimed() {
      const list = $('claimedList');
      list.innerHTML = '';
      for (const code of cfg.claimedAirports) {
        const chip = document.createElement('div');
        chip.className = 'chip';
        chip.textContent = code;
        const x = document.createElement('button');
        x.textContent = '×';
        x.setAttribute('aria-label', 'Remove ' + code);
        x.addEventListener('click', () => {
          cfg.claimedAirports = cfg.claimedAirports.filter(c => c !== code);
          saveConfig();
          locateAirports();
          renderClaimed();
        });
        chip.appendChild(x);
        list.appendChild(chip);
      }
      $('clearClaims').hidden = !cfg.claimedAirports.length;
    }

    function addClaim() {
      const input = $('claimInput');
      const code  = input.value.trim().toUpperCase();
      input.value = '';
      if (!code || cfg.claimedAirports.includes(code)) return;
      cfg.claimedAirports.push(code);
      saveConfig();
      locateAirports();
      renderClaimed();
    }

    // Opens to the left of the raven button, top edges level.
    function positionPanel() {
      const r = openBtn.getBoundingClientRect();
      const top = Math.max(8, Math.min(r.top, innerHeight - 200));
      panel.style.top       = top + 'px';
      panel.style.right     = Math.max(8, innerWidth - r.left + 8) + 'px';
      panel.style.maxHeight = (innerHeight - top - 12) + 'px';
    }

    function setOpen(open) {
      if (open) { render(); positionPanel(); }
      panel.classList.toggle('open', open);
      openBtn.setAttribute('aria-expanded', String(open));
      if (open) panel.focus({ preventScroll: true }); // keys now land in the panel, so Esc closes it straight away
    }

    openBtn.addEventListener('click', () => setOpen(!isOpen()));
    $('close').addEventListener('click', () => { setOpen(false); openBtn.focus(); });
    window.addEventListener('resize', () => { if (isOpen()) positionPanel(); });

    // A click anywhere outside the panel (the map included) closes it, and goes no further.
    closeIfOutside = e => {
      if (!isOpen()) return false;
      const path = e.composedPath();
      if (path.includes(host) || path.includes(openWrap)) return false;
      setOpen(false);
      return true;
    };

    onPanelKey = e => {
      if (e.key === 'Escape') { setOpen(false); openBtn.focus(); }
      else if (e.key === 'Enter' && e.composedPath()[0] === $('claimInput')) addClaim();
    };

    $('addGroup').addEventListener('click', () => {
      cfg.groups.push({ id: crypto.randomUUID(), name: 'New group', color: '#db89ea' });
      saveConfig();
      render();
    });

    $('autoCreateGroups').addEventListener('click', () => {
      const existingNames = new Set(cfg.groups.map(g => g.name));
      const toAdd = filterList().filter(f => !existingNames.has(f.name));
      if (!toAdd.length) return;
      toAdd.forEach((f, i) => cfg.groups.push({ id: crypto.randomUUID(), name: f.name, color: PRESETS[i % PRESETS.length] }));
      saveConfig();
      render();
    });

    $('showAllAirports').checked = cfg.showAllAirports;
    $('showAllAirports').addEventListener('change', e => { cfg.showAllAirports = e.target.checked; saveConfig(); });
    $('defaultAirportColor').value = cfg.defaultAirportColor;
    $('defaultAirportColor').addEventListener('input', e => { cfg.defaultAirportColor = e.target.value; saveConfig(); });

    for (const [id, key] of [['flightStatus', STATUS_KEY], ['hiddenAirports', AIRPORTS_KEY]]) {
      $(id).checked = isOn(key);
      $(id).addEventListener('change', e => localStorage.setItem(key, e.target.checked ? '1' : '0'));
    }

    $('addClaim').addEventListener('click', addClaim);
    $('clearClaims').addEventListener('click', () => { cfg.claimedAirports = []; saveConfig(); locateAirports(); renderClaimed(); });

    $('toggleEnabled').addEventListener('click', () => {
      cfg.enabled = !cfg.enabled;
      saveConfig();
      setToggleUI();
    });

    $('refreshFilters').addEventListener('click', () => {
      allFilters = null;
      const list = storeFilterList();
      if (list) applyFilterList(list);
      renderFilters();
    });

    root.querySelectorAll('.tab').forEach(btn => {
      btn.addEventListener('click', () => {
        root.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t === btn));
        const body = $('tabBody');
        body.classList.remove('sizing'); body.style.height = ''; // a switch mid-ease starts from the content's own height
        const from = body.offsetHeight;
        panel.scrollTop = 0; // the new tab starts at its top, not at the old tab's scroll position
        $('tab-filters').hidden  = btn.dataset.tab !== 'filters';
        $('tab-airports').hidden = btn.dataset.tab !== 'airports';
        $('tab-history').hidden  = btn.dataset.tab !== 'history';
        const to = body.offsetHeight;
        if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        body.style.height = from + 'px';
        body.offsetHeight; // commit the old height so the change to the new one animates
        body.classList.add('sizing');
        body.style.height = to + 'px';
        body.addEventListener('transitionend', function done(e) {
          if (e.target !== body) return;
          body.removeEventListener('transitionend', done);
          body.classList.remove('sizing'); body.style.height = '';
        });
      });
    });

    // Filters added, renamed or deleted in FR24's own UI show up while the panel is open
    onFiltersChanged = () => { if (isOpen()) renderFilters(); };

    if (typeof GM_info !== 'undefined') $('version').textContent = 'v' + GM_info.script.version;
    setToggleUI();
  }

  if (document.body) buildPanel();
  else document.addEventListener('DOMContentLoaded', buildPanel);
}

// ===== Start =====

if (typeof document === "undefined") {
  const assert = require("assert");
  assert.equal(pageWord("Est. dep. 11:47Estimated dep. 11:47"), "estimated");
  assert.equal(pageWord("Landed 16:01"), "landed");
  assert.equal(pageWord("Diverted to CEK"), "diverted");
  assert.equal(pageWord(""), "");
  assert.equal(colours("landed").dot, "#63cda8");
  assert.equal(colours("delayed").dot, colours("estimated").dot, "not settled reads one orange");
  assert.equal(colours("unknown").dot, "#abb2bf");
  const fills = ["landed", "estimated", "delayed", "diverted", "canceled", "unknown", "x"].map((w) => colours(w).bg);
  assert.ok(!fills.includes(colours("scheduled").bg), "scheduled's fill is its own");
  assert.notEqual(colours("landed", true).bg, colours("landed").bg, "dark pills tint against the dark card");
  assert.equal(colours("landed", true).dot, colours("landed").dot, "the dot keeps its hue");
  assert.deepEqual(colours("scheduled", true), colours("scheduled"), "scheduled is already a solid fill");
  const s = (t) => ({ text: t });
  const by = index([
    { identification: { id: "a1" }, status: s("Landed 10:00") },
    { identification: { id: "" }, status: s("Scheduled") },
    { identification: { id: "b2" }, status: s("x") },
    { identification: { id: "b2" }, status: s("y") },
    { identification: { id: "b2" }, status: s("z") },
  ]);
  assert.equal(by.a1.status.text, "Landed 10:00");
  assert.equal(by.b2, null, "an id seen three times still matches nothing");
  assert.ok(!("" in by), "an empty id is never a key");
  const two = index([{ identification: { id: "c3" }, status: s("Landed") }], index([{ identification: { id: "a1" }, status: s("x") }]));
  assert.ok("a1" in two && "c3" in two, "a later page adds to the earlier ones");
  assert.equal(index([{ identification: { id: "a1" }, status: s("y") }], index([{ identification: { id: "a1" }, status: s("x") }])).a1, null, "an id repeated across pages matches nothing");
  const olh = pageAirport({ id: 7875, name: "Old Harbor Sea Plane Base", code: { iata: "OLH", icao: null },
    position: { country: { name: "United States", id: 236 }, region: { city: "Old Harbor" } }, timezone: { name: "America/Anchorage" } });
  assert.deepEqual([olh.city, olh.iata, olh.icao, olh.countryName, olh.timezone], ["Old Harbor", "OLH", null, "United States", "America/Anchorage"]);
  assert.equal(olh.slug, null, "no link to a page that does not exist");
  assert.equal(pageAirport({ id: 1, name: "x", timezone: { name: "" } }).timezone, null, "an empty time zone would break FR24's table");
  assert.equal(token("a=1; _frPl=abc.def; b=2"), "abc.def");
  assert.equal(token("_frPl=x"), "x");
  assert.equal(token("my_frPl=no; b=2"), "", "only the _frPl cookie itself");
  assert.equal(token(""), "");
  const flight = (id, ts) => ({ identification: { id }, time: { scheduled: { departure: ts } } });
  const b = flight("b", 5);
  const more = (data) => ({ data, page: { more: true } });
  assert.equal(older("&page=1", more([flight("a", 9), b]), b), "&page=2", "recent flights page by number");
  assert.equal(older("&page=1", { data: [b], page: { more: false } }, b), null, "FR24 says there are no more");
  assert.equal(older("&page=2", { data: [] }, b), "&timestamp=5&olderThenFlightId=b", "an empty page goes on by departure");
  assert.equal(older("&page=1", { data: [] }, null), null, "nothing answered at all");
  assert.equal(older("&timestamp=9&olderThenFlightId=a", more([b]), b), "&timestamp=5&olderThenFlightId=b");
  assert.equal(older("&timestamp=9&olderThenFlightId=a", { data: [] }, b), null, "the end of the history");
  assert.equal(oldest([flight("a", 9), b, flight(null, 3), flight("c", null)]), b, "skips rows without id or departure");
  const m = splitConditions([
    { type: "Country", value: "32", direction: "both" },
    { type: "Country", value: "7", direction: "in" },
    { type: "Airport", value: "JFK", direction: "in" },
    { type: "Airport", value: "LHR", direction: "both" },
    { type: "Airport", value: "ORD", direction: "out" },
  ]);
  assert.deepEqual([...m.destCountry], ["32", "7"], "country in and both match the destination");
  assert.deepEqual([...m.originCountry], ["32"], "country both matches the origin too");
  assert.deepEqual([...m.dest], ["JFK", "LHR"]);
  assert.deepEqual([...m.origin], ["LHR", "ORD"], "airport both matches the origin too");
  assert.ok(m.anyOther && !m.rest.length);
  assert.ok(!splitConditions([{ type: "Altitude", value: [0, 1] }]).anyOther, "altitude alone colours everything in range");
  console.log("ok");
} else if (location.pathname.startsWith("/data/")) {
  // Set before FR24 draws anything, so a dark page never flashes white; re-set if FR24's code rewrites <html>'s class.
  const style = document.createElement("style");
  style.textContent = DARK_CSS;
  document.documentElement.append(style);
  syncDark();
  new MutationObserver(syncDark).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  // shortcut: picked once per page load; FR24 loads the map and /data/ pages as separate pages today.
  const start = () => {
    fill = { status: isOn(STATUS_KEY), airports: isOn(AIRPORTS_KEY) };
    let timer;
    new MutationObserver(() => {
      fillAirports(); // not after the wait: FR24 refreshes its flights every minute, and the dash would flash up
      clearTimeout(timer);
      timer = setTimeout(apply, 300);
    }).observe(document.body, { childList: true, subtree: true });
    apply();
  };
  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);
} else {
  filterColours();
}
