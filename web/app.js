"use strict";

/* ---------- Data and helpers ---------- */

const DATA = window.WORKSHOP || { songs: [] };
const SONGS = DATA.songs;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const audio = $("#audio");
const view = $("#view");
const root = document.documentElement;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
const clock = (t) => (isFinite(t) && t >= 0 ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const longDate = (d) => `${MONTHS[+d.slice(5, 7) - 1]} ${+d.slice(8, 10)}, ${d.slice(0, 4)}`;
const LANG_NAME = { ja: "Japanese", ko: "Korean", es: "Spanish", en: "English", pt: "Portuguese", xx: "Other" };
/* Songs in a non-Latin script show it, a phonetic spelling and a romanization (the "Romaji"
   or "Romanization" block of traducciones.md), which can also sit under each line. */
const SCRIPTS = { ja: ["Original", "Hiragana", "Romaji"], ko: ["Original", "Romanization"] };
const ROMAN = { ja: "Romaji", ko: "Romanization" };
const NATIVE = { ja: "日本語", ko: "한국어" };
const scriptName = (song, k) => (k === "Original" ? NATIVE[song.language] : k === "Hiragana" ? "ひらがな" : k);
const scriptLang = (song, k) => (k === ROMAN[song.language] ? `${song.language}-Latn` : song.language);
/* A title already in English (K-pop often has one) is set in the house fonts, not the script's. */
const titleLang = (song) => (/^[ -~]*$/.test(song.title) ? "en" : esc(song.language));
const TRANSLATION_KEYS = { English: "en", "Español": "es" };
const OPTION_NAME = { "vocal gender": "Vocals", "duración": "Length", "duration": "Length" };
const NEUTRAL = { bg: "#17161a", raised: "#212024", line: "#34323a", accent: "#f0b15a", muted: "#c9c4bc", faint: "#9d978e" };

const store = {
  get(key, fallback) { try { const v = localStorage.getItem("workshop:" + key); return v === null ? fallback : JSON.parse(v); } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem("workshop:" + key, JSON.stringify(value)); } catch { /* storage unavailable */ } },
};

const svg = (body, cls = "") => `<svg viewBox="0 0 24 24" aria-hidden="true" class="${cls}">${body}</svg>`;
const ICON = {
  play: svg('<path class="fill" d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z"/>'),
  pause: svg('<rect class="fill" x="6.5" y="5" width="3.8" height="14" rx="1.2"/><rect class="fill" x="13.7" y="5" width="3.8" height="14" rx="1.2"/>'),
  prev: svg('<path class="fill" d="M17.5 6.2v11.6a.8.8 0 0 1-1.25.66L8.6 13.1V18a1 1 0 0 1-2 0V6a1 1 0 0 1 2 0v4.9l7.65-5.36a.8.8 0 0 1 1.25.66Z"/>'),
  next: svg('<path class="fill" d="M6.5 6.2v11.6a.8.8 0 0 0 1.25.66l7.65-5.36V18a1 1 0 0 0 2 0V6a1 1 0 0 0-2 0v4.9L7.75 5.54a.8.8 0 0 0-1.25.66Z"/>'),
  vol: svg('<path class="fill" d="M4 9.5h3l4.4-3.7a.6.6 0 0 1 1 .46v11.48a.6.6 0 0 1-1 .46L7 14.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
  volLow: svg('<path class="fill" d="M4 9.5h3l4.4-3.7a.6.6 0 0 1 1 .46v11.48a.6.6 0 0 1-1 .46L7 14.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z"/><path d="M15.5 9a4 4 0 0 1 0 6"/>'),
  mute: svg('<path class="fill" d="M4 9.5h3l4.4-3.7a.6.6 0 0 1 1 .46v11.48a.6.6 0 0 1-1 .46L7 14.5H4a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1Z"/><path d="m16 9.5 5 5m0-5-5 5"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21m-3.5 0h7"/>'),
  copy: svg('<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 5.5v-.5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h.5"/>'),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  back: svg('<path d="M19 12H5m6-6-6 6 6 6"/>'),
  out: svg('<path d="M14 5h5v5m0-5-8 8M17 14v4a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 5 18V8.5A1.5 1.5 0 0 1 6.5 7H10"/>'),
  chevron: svg('<path d="m7 10 5 5 5-5"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  panel: svg('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M9.5 4.5v15"/>'),
  arrowDown: svg('<path d="M12 5v14m-6-6 6 6 6-6"/>'),
  download: svg('<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5"/><path d="M4.5 15.5v2A2.5 2.5 0 0 0 7 20h10a2.5 2.5 0 0 0 2.5-2.5v-2"/>'),
  shuffle: svg('<path d="M3.5 7H7c1.9 0 3 .9 4.1 2.6l2.3 4.8C14.5 16.1 15.6 17 17.5 17h3M3.5 17H7c1.3 0 2.2-.4 3-1.2M14 8.2c.8-.8 1.7-1.2 3-1.2h3.5"/><path d="m18 4.5 2.5 2.5L18 9.5m0 5 2.5 2.5-2.5 2.5"/>'),
  repeat: svg('<path d="M4.5 11.5v-1A3.5 3.5 0 0 1 8 7h11.5"/><path d="m16.5 4 3 3-3 3"/><path d="M19.5 12.5v1A3.5 3.5 0 0 1 16 17H4.5"/><path d="m7.5 20-3-3 3-3"/>'),
  repeatOne: svg('<path d="M4.5 11.5v-1A3.5 3.5 0 0 1 8 7h11.5"/><path d="m16.5 4 3 3-3 3"/><path d="M19.5 12.5v1A3.5 3.5 0 0 1 16 17H4.5"/><path d="m7.5 20-3-3 3-3"/><path d="M11 11l1.3-.9v4.4"/>'),
};

const songBySlug = (slug) => SONGS.find((s) => s.slug === slug || s.folder === slug); // folder: old links carried the date
/* Archived songs stay listenable from their card, but Play all and next/previous skip them. */
const playable = SONGS.filter((s) => s.takes.length && !s.archived);
/* Songs with no audio yet wait "In the studio": a compact, folded list, so the grid opens with what can be heard. */
const catalog = SONGS.filter((s) => !s.archived && s.takes.length);
const studio = SONGS.filter((s) => !s.archived && !s.takes.length);
const archive = SONGS.filter((s) => s.archived);
const coverOf = (song, take) => (take && take.cover) || (song.takes.find((t) => t.cover) || {}).cover || "";
const takeLabel = (t) => "Take " + t.name.replace(/^v/i, "").toUpperCase();
const takeModel = (t) => {
  const m = (t.model || "").match(/^([^(]+?)\s*(?:\((.+)\))?$/) || [];
  const tag = { gratis: "free plan", pro: "Pro preview", deducido: "inferred" }[(m[2] || "").toLowerCase()] || m[2] || "";
  return { name: (m[1] || t.model || "").trim(), tag };
};
const keyName = (a) => `${a.key.note.replace("#", "♯")} ${a.key.mode}`;
/* Saved as "Title (Take A).mp3"; characters that file systems reject are dropped. */
const downloadName = (song, t) =>
  `${song.title} (${takeLabel(t)})`.replace(/[\\/:*?"<>|]/g, "") + (t.src.match(/\.\w+$/) || [".mp3"])[0];
const setDownload = (a, song, t) => {
  a.href = t.src;
  a.download = downloadName(song, t);
  a.setAttribute("aria-label", `Download ${takeLabel(t)} of ${song.title}`);
};
const durationOf = (song) => { const a = song.takes[0] && song.takes[0].analysis; return a ? clock(a.duration) : ""; };
const requestedBpm = (song) => { const m = song.style.match(/(\d{2,3})\s*BPM/i); return m ? +m[1] : null; };

function cover(song, take, cls = "") {
  const src = coverOf(song, take);
  const c = song.colors;
  if (src) return `<span class="cover ${cls}"><img src="${esc(src)}" alt="" decoding="async"></span>`;
  return `<span class="cover ph ${cls}" style="--c-bg:${c.raised}; --c-ac:${c.accent}" aria-hidden="true"><b lang="${titleLang(song)}">${esc(song.title)}</b></span>`;
}

/* ---------- Room colour: the cover paints the page ---------- */

function paint(colors) {
  const c = colors || NEUTRAL;
  for (const k of ["bg", "raised", "line", "accent", "muted", "faint"]) root.style.setProperty(`--${k}`, c[k]);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", c.bg);
}
function paintForRoute() {
  const r = route();
  if (r.name === "song" && songBySlug(r.slug)) paint(songBySlug(r.slug).colors);
  else paint(player.song ? player.song.colors : null);
}

/* ---------- Player ---------- */

const REPEAT = ["off", "all", "one"];
const player = { song: null, take: 0, shuffle: store.get("shuffle", false), repeat: store.get("repeat", "off") };
if (!REPEAT.includes(player.repeat)) player.repeat = "off";
let queue = playable;
const played = new Set();   // slugs heard in this shuffle round
const history = [];         // songs left behind with "next", so "previous" can go back under shuffle

function load(song, takeIndex = 0, { autoplay = true, keepTime = false } = {}) {
  if (!song || !song.takes.length) return;
  const at = keepTime ? audio.currentTime : 0;
  const wasPlaying = !audio.paused;
  player.song = song;
  player.take = takeIndex;
  played.add(song.slug);
  if (!keepTime) following = true; // a new song starts followed; a take switch keeps the reader's place
  audio.src = song.takes[takeIndex].src;
  if (keepTime) {
    audio.addEventListener("loadedmetadata", () => {
      audio.currentTime = Math.min(at, audio.duration || at);
      if (wasPlaying) audio.play().catch(() => {});
    }, { once: true });
  } else if (autoplay) {
    audio.play().catch(() => {});
  }
  renderNow(); renderWave(); syncSong(); mediaSession(); paintForRoute();
}

function toggle() {
  if (!player.song) { const first = queue[0] || playable[0]; if (first) load(first); return; }
  audio.paused ? audio.play().catch(() => {}) : audio.pause();
}

/* The song after (dir 1) or before (dir -1) the current one. `auto` is the end of a song:
   then the list stops at its end unless repeat is "all". Null means stop. */
function neighbour(dir, auto) {
  const list = queue.includes(player.song) ? queue : playable;
  if (player.shuffle) {
    if (dir < 0) return history.pop() || null;
    let pool = list.filter((s) => s !== player.song && !played.has(s.slug));
    if (!pool.length) {
      if (auto && player.repeat !== "all") return null;
      played.clear();
      pool = list.filter((s) => s !== player.song);
    }
    return pool[Math.floor(Math.random() * pool.length)] || null;
  }
  const j = list.indexOf(player.song) + dir;
  if (auto && j >= list.length && player.repeat !== "all") return null;
  return list[(j + list.length) % list.length];
}

function step(dir, { auto = false } = {}) {
  if (!player.song) return toggle();
  if (dir < 0 && audio.currentTime > 3) { audio.currentTime = 0; return; }
  const nextSong = neighbour(dir, auto);
  if (!nextSong) { if (dir < 0) audio.currentTime = 0; return; }
  if (dir > 0) history.push(player.song);
  load(nextSong, 0);
  if (route().name === "song") go(`songs/${nextSong.slug}`);
}

function renderModes() {
  const sh = $("#shuffle"), rp = $("#repeat");
  sh.innerHTML = ICON.shuffle;
  sh.setAttribute("aria-pressed", String(player.shuffle));
  sh.setAttribute("aria-label", `Shuffle ${player.shuffle ? "on" : "off"} (S)`);
  rp.innerHTML = player.repeat === "one" ? ICON.repeatOne : ICON.repeat;
  rp.dataset.mode = player.repeat;
  rp.setAttribute("aria-label", `Repeat: ${{ off: "off", all: "all songs", one: "this song" }[player.repeat]} (R)`);
}

function toggleShuffle() {
  player.shuffle = !player.shuffle;
  played.clear(); history.length = 0;
  if (player.song) played.add(player.song.slug);
  store.set("shuffle", player.shuffle);
  renderModes();
  toast(player.shuffle ? "Shuffle on" : "Shuffle off");
}

function cycleRepeat() {
  player.repeat = REPEAT[(REPEAT.indexOf(player.repeat) + 1) % REPEAT.length];
  store.set("repeat", player.repeat);
  renderModes();
  toast({ off: "Repeat off", all: "Repeat all songs", one: "Repeat this song" }[player.repeat]);
}

function selectTake(index) {
  const s = player.song;
  if (!s || s.takes.length < 2) return;
  const i = (index ?? player.take + 1) % s.takes.length;
  if (i === player.take) return;
  load(s, i, { keepTime: true });
  toast(`${takeLabel(s.takes[i])} · same moment`);
}

function renderNow() {
  const s = player.song, now = $("#now");
  if (!s) {
    now.innerHTML = `<span class="cover idle"></span><span class="now-text"><b>Nothing playing</b><small>Pick a song</small></span>`;
    now.disabled = true;
  } else {
    const t = s.takes[player.take];
    now.disabled = false;
    now.innerHTML = `${cover(s, t)}<span class="now-text"><b lang="${titleLang(s)}">${esc(s.title)}</b><small>${esc(s.subtitle)}</small></span>`;
  }
  const pick = $("#takepick");
  pick.hidden = !s || s.takes.length < 2;
  if (s && s.takes.length > 1) {
    $("#takebtn").innerHTML = `<span>${esc(takeLabel(s.takes[player.take]))}</span>${ICON.chevron}`;
    $("#takemenu").innerHTML = s.takes.map((t, i) => {
      const m = takeModel(t), a = t.analysis;
      return `<button role="menuitemradio" aria-checked="${i === player.take}" data-menu-take="${i}">
        <b>${esc(takeLabel(t))}</b><small>${esc(m.name)}${a ? ` · ${clock(a.duration)}` : ""}</small></button>`;
    }).join("");
  }
  $("#lyricsbtn").disabled = !s;
}

function renderWave() {
  const a = player.song && player.song.takes[player.take].analysis;
  const values = a ? a.energy : Array(24).fill(0.1);
  const w = 100 / values.length;
  const bars = values.map((v, i) => `<rect x="${i * w + w * 0.2}" y="${100 - Math.max(8, v * 100)}" width="${w * 0.6}" height="${Math.max(8, v * 100)}" rx="0.6"/>`).join("");
  $("#wave").setAttribute("viewBox", "0 0 100 100");
  $("#wave").innerHTML = `<defs><clipPath id="played"><rect id="playedrect" width="0" height="100"/></clipPath></defs><g class="base">${bars}</g><g class="done" clip-path="url(#played)">${bars}</g>`;
}

let seeking = false;
function renderBar() {
  const d = audio.duration, p = d ? audio.currentTime / d : 0;
  $("#t0").textContent = clock(audio.currentTime);
  $("#t1").textContent = clock(d);
  if (!seeking) $("#seek").value = Math.round(p * 1000);
  $("#playedrect")?.setAttribute("width", String(p * 100));
  const playing = !audio.paused;
  $("#play").innerHTML = playing ? ICON.pause : ICON.play;
  $("#play").setAttribute("aria-label", playing ? "Pause (Space)" : "Play (Space)");
  document.body.classList.toggle("is-playing", playing);
  $("#seek").disabled = !player.song;
  const big = $("#bigplay", view);
  if (big) {
    const mine = player.song && player.song.slug === big.dataset.slug && playing;
    big.innerHTML = (mine ? ICON.pause : ICON.play) + `<span>${mine ? "Pause" : "Play"}</span>`;
  }
  syncLyrics();
}

function renderVolume() {
  const v = audio.muted ? 0 : audio.volume;
  $("#mute").innerHTML = v === 0 ? ICON.mute : v < 0.5 ? ICON.volLow : ICON.vol;
  $("#mute").setAttribute("aria-label", audio.muted ? "Unmute (M)" : "Mute (M)");
  $("#mute").setAttribute("aria-pressed", String(audio.muted));
  $("#vol").value = Math.round(v * 100);
  $("#vol").style.setProperty("--p", `${v * 100}%`);
}

/* Reflect the current song and take wherever they appear, without re-rendering. */
function syncSong() {
  $$("[data-card]").forEach((el) => el.classList.toggle("on", !!player.song && el.dataset.card === player.song.slug));
  const page = $(".song", view);
  if (!page) return;
  const song = songBySlug(page.dataset.slug);
  const current = player.song === song;
  const shown = current ? player.take : pageTake;
  if (route().name === "song") replaceAddress(songHref(song, shown)); // switching takes edits the link, not the history
  $$("[data-take]", page).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.take === shown)));
  const info = $("#takeinfo", page);
  if (info) info.innerHTML = takeInfo(song.takes[shown]);
  const dl = $("#download", page);
  if (dl) setDownload(dl, song, song.takes[shown]);
  const art = $(".song-art .cover", page);
  const src = coverOf(song, song.takes[shown]);
  const img = art && art.querySelector("img");
  if (img && src && !img.src.endsWith(src)) {
    art.classList.add("swap");
    img.onload = () => art.classList.remove("swap");
    img.src = src;
    const ambient = $(".ambient", page);
    if (ambient) ambient.style.backgroundImage = `url("${src}")`;
  }
  renderBar();
}

function mediaSession() {
  if (!("mediaSession" in navigator) || !player.song) return;
  const s = player.song, t = s.takes[player.take], src = coverOf(s, t);
  navigator.mediaSession.metadata = new MediaMetadata({
    title: s.title, artist: "Song Workshop", album: `${s.genre} · ${takeLabel(t)}`,
    artwork: src ? [{ src: new URL(src, document.baseURI).href, sizes: "360x360" }] : [],
  });
}
if ("mediaSession" in navigator) {
  const ms = navigator.mediaSession;
  ms.setActionHandler("play", () => audio.play());
  ms.setActionHandler("pause", () => audio.pause());
  ms.setActionHandler("previoustrack", () => step(-1));
  ms.setActionHandler("nexttrack", () => step(1));
}

/* ---------- Router ---------- */

/* Two ways to address a page. Opened from disk (file://) the site routes by hash: #/songs/lane-ropes.
   Served over http it uses real paths, songs/lane-ropes/, which the build writes as static pages with
   their own preview card. The <base> in every page points at the site root; it is frozen here as an
   absolute URL so relative assets keep resolving after pushState moves the address. */
const HASH_ROUTING = location.protocol === "file:";
const SITE_ROOT = new URL(".", document.baseURI).href;
/* From disk the base is the page itself: same folder for the assets, and "#/…" links stay on index.html
   instead of opening the folder. */
if (document.querySelector("base")) document.querySelector("base").href = HASH_ROUTING ? location.href.split("#")[0] : SITE_ROOT;
const href = (path) => {
  const [p, query] = path.split("?");
  return (HASH_ROUTING ? `#/${p}` : SITE_ROOT + (p ? p + "/" : "")) + (query ? "?" + query : "");
};

/* The take is part of the address (?take=1b, the label the page shows), so a link can point at the take
   being heard. Only the content goes in the link: shuffle, repeat and pause are the listener's settings
   (kept in localStorage), and browsers would not autoplay from a link anyway. The default take carries
   no parameter, and every take of a song shares the song's canonical page and preview card. */
const takeSlug = (t) => t.name.replace(/^v/i, "").toLowerCase();
const songHref = (song, take = 0) => {
  const base = href(`songs/${song.slug}`);
  return take > 0 && song.takes[take] ? `${base}?take=${takeSlug(song.takes[take])}` : base;
};
function takeFromUrl(song) {
  const query = HASH_ROUTING ? location.hash.split("?")[1] || "" : location.search.slice(1);
  const wanted = new URLSearchParams(query).get("take");
  const i = wanted ? song.takes.findIndex((t) => takeSlug(t) === wanted.toLowerCase()) : -1;
  return Math.max(0, i);
}

function parsePath(p) {
  const [kind, slug] = p.split("?")[0].replace(/^\/+|\/+$/g, "").split("/");
  if ((kind === "songs" || kind === "song") && slug) return { name: "song", slug };
  if (kind === "process") return { name: "process" };
  if (kind && !slug && songBySlug(kind)) return { name: "song", slug: kind }; // links from the old player
  return { name: "home" };
}
function route() {
  const hash = decodeURIComponent(location.hash.slice(1));
  if (HASH_ROUTING || hash.startsWith("/") || songBySlug(hash)) return parsePath(hash);
  const here = location.href.split(/[?#]/)[0];
  return parsePath(here.startsWith(SITE_ROOT) ? decodeURIComponent(here.slice(SITE_ROOT.length)) : "");
}
const pathOf = (r) => (r.name === "song" ? `songs/${songBySlug(r.slug)?.slug || r.slug}` : r.name === "process" ? "process" : "");
/* Old links (#/song/2026-11-27-lane-ropes, or a hash on the served site) become the current address. */
function canonicalize() {
  const r = route(), song = r.name === "song" && songBySlug(r.slug);
  replaceAddress(song ? songHref(song, takeFromUrl(song)) : href(pathOf(r)));
}
function replaceAddress(target) {
  if (target === (HASH_ROUTING ? location.hash || "#/" : location.href)) return;
  // Chrome refuses replaceState on file://; replacing the hash does the same without a reload.
  // window.history: the bare name is the player's list of songs left behind
  if (HASH_ROUTING) location.replace(target);
  else window.history.replaceState(null, "", target);
}
function go(path) {
  if (HASH_ROUTING) location.hash = `/${path}`;
  else if (location.href !== href(path)) window.history.pushState(null, "", href(path));
  render(); // synchronous in both modes, so callers can focus what the new page shows
}

let lastKey = "";
/* Back and forward return to where the list was; a link always opens the new page at the top. */
const scrollMemory = new Map();
function render({ restore = false } = {}) {
  canonicalize();
  const r = route();
  const key = r.name + (songBySlug(r.slug)?.slug || r.slug || "");
  if (key === lastKey) return;
  if (lastKey) scrollMemory.set(lastKey, Math.max(view.scrollTop, window.scrollY));
  const song = r.name === "song" && songBySlug(r.slug);
  document.title = song ? `${song.title} · Song Workshop` : r.name === "process" ? "Process · Song Workshop" : "Song Workshop";
  $$("[data-nav]").forEach((a) => a.toggleAttribute("aria-current", a.dataset.nav === (r.name === "song" ? "home" : r.name)));
  document.body.dataset.view = r.name;
  closeMenu();
  if (r.name === "song") renderSong(songBySlug(r.slug));
  else if (r.name === "process") renderProcess();
  else renderHome();
  paintForRoute();
  const top = (restore && scrollMemory.get(key)) || 0;
  view.scrollTop = top; window.scrollTo(0, top);
  if (lastKey) view.focus({ preventScroll: true });
  lastKey = key;
  syncSong();
}

/* ---------- Home ---------- */

const filters = { genre: "all", q: "" };

function genreGroups() {
  const count = {};
  SONGS.forEach((s) => { if (s.genre) count[s.genre] = (count[s.genre] || 0) + 1; });
  const all = Object.keys(count).sort((a, b) => count[b] - count[a] || a.localeCompare(b));
  return { count, main: all.filter((g) => count[g] > 1), rest: all.filter((g) => count[g] === 1).sort() };
}

function renderHome() {
  const { count, main, rest } = genreGroups();
  const picks = SONGS.filter((s) => s.recommended && s.takes.length).sort((a, b) => a.recommended - b.recommended);
  view.innerHTML = `
  <section class="home">
    <header class="home-head">
      <h1>Songs written with Claude, sung by&nbsp;Suno.</h1>
      <p>Lyrics in every language, the takes, and the prompt behind each one.</p>
      <button class="btn primary" id="playall">${ICON.play}<span>Play all</span></button>
    </header>
    ${picks.length ? `<section class="picks" id="picks" aria-labelledby="picks-title">
      <h2 id="picks-title">Start with these</h2>
      <ol class="picks-row">${picks.map((s) => card(s)).join("")}</ol>
    </section>` : ""}
    <div class="filters">
      <label class="search">
        ${svg('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>')}
        <input id="search" type="search" placeholder="Search songs" autocomplete="off" value="${esc(filters.q)}" aria-label="Search titles, translations, genres or styles">
        <kbd aria-hidden="true">/</kbd>
      </label>
      <div class="chips" role="radiogroup" aria-label="Genre">
        <button class="chip" role="radio" data-genre="all">All</button>
        ${main.map((g) => `<button class="chip" role="radio" data-genre="${esc(g)}">${esc(g)}<span>${count[g]}</span></button>`).join("")}
        ${rest.length ? `<label class="select more"><span class="sr">More genres</span>
          <select id="moregenre"><option value="">More genres</option>${rest.map((g) => `<option value="${esc(g)}">${esc(g)}</option>`).join("")}</select>${ICON.chevron}</label>` : ""}
      </div>
      <p class="count" id="count" aria-live="polite"></p>
    </div>
    <ol class="grid">${catalog.map((s) => card(s)).join("")}</ol>
    <p class="empty" id="empty" hidden>No songs match. <button class="link" id="clear">Clear filters</button></p>
    ${studio.length ? `<details class="shelf" id="studio">
      <summary>${ICON.plus}<span>In the studio</span><small class="num">${studio.length}</small></summary>
      <p class="shelf-note">Written and generated, waiting for their audio. Lyrics and prompt are already up.</p>
      <ol class="rows">${studio.map((s) => row(s)).join("")}</ol>
    </details>` : ""}
    ${archive.length ? `<details class="shelf" id="archive">
      <summary>${ICON.plus}<span>Archive</span><small class="num">${archive.length}</small></summary>
      <p class="shelf-note">Earlier attempts that didn't make the cut, kept to show the process. Play all skips them.</p>
      <ol class="grid">${archive.map((s) => card(s)).join("")}</ol>
    </details>` : ""}
  </section>`;

  $$("[data-genre]", view).forEach((b) => b.onclick = () => { filters.genre = b.dataset.genre; applyFilters(); });
  $("#moregenre", view)?.addEventListener("change", (e) => { filters.genre = e.target.value || "all"; applyFilters(); });
  $("#search", view).addEventListener("input", (e) => { filters.q = e.target.value; applyFilters(); });
  $("#playall", view).onclick = () => { if (queue[0]) load(queue[0]); };
  $("#clear", view).onclick = () => { filters.genre = "all"; filters.q = ""; $("#search", view).value = ""; applyFilters(); };
  $$("[data-quickplay]", view).forEach((b) => b.onclick = (e) => {
    e.preventDefault(); e.stopPropagation();
    const s = songBySlug(b.dataset.quickplay);
    if (player.song === s) toggle(); else load(s, s.pick);
  });
  /* The whole card means "listen to this": open the song and start it. */
  $$(".card-link", view).forEach((a) => a.addEventListener("click", () => {
    const s = songBySlug(a.dataset.card);
    if (!s.takes.length) return;
    if (player.song !== s) load(s, s.pick);
    else if (audio.paused) audio.play().catch(() => {});
  }));
  applyFilters();
}

/* Filtering hides cards in place, so nothing re-renders or re-animates. */
function applyFilters() {
  const q = norm(filters.q.trim());
  const visible = SONGS.filter((s) =>
    (filters.genre === "all" || s.genre === filters.genre) &&
    (!q || norm([s.title, s.subtitle, s.reading, ...s.title_parts, s.genre, s.style, LANG_NAME[s.language]].join(" ")).includes(q)));
  queue = visible.filter((s) => s.takes.length && !s.archived);
  const shown = visible.filter((s) => catalog.includes(s));
  if (route().name !== "home") return;
  $$("[data-genre]", view).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.genre === filters.genre)));
  const more = $("#moregenre", view);
  if (more) {
    const inRest = [...more.options].some((o) => o.value && o.value === filters.genre);
    more.value = inRest ? filters.genre : "";
    more.parentElement.classList.toggle("active", inRest);
  }
  $$(".grid .card, .rows li", view).forEach((li) => { li.hidden = !visible.some((s) => s.slug === li.dataset.slug); });
  /* The picks are a way in, not a search result: they step aside while filtering. */
  const picks = $("#picks", view);
  if (picks) picks.hidden = filters.genre !== "all" || q !== "";
  const waiting = visible.filter((s) => studio.includes(s)).length;
  $("#count", view).textContent = (shown.length === catalog.length ? `${catalog.length} songs` : `${shown.length} of ${catalog.length}`)
    + (waiting && (q || filters.genre !== "all") ? ` · ${waiting} in the studio` : "");
  $("#empty", view).hidden = visible.length > 0;
  /* the folded shelves answer a search too, but only show up when something in them matches */
  [["#studio", studio], ["#archive", archive]].forEach(([id, songs]) => {
    const shelf = $(id, view);
    if (!shelf) return;
    const hits = visible.filter((s) => songs.includes(s)).length;
    shelf.hidden = hits === 0;
    if (q || filters.genre !== "all") shelf.open = hits > 0;
  });
}

function row(s) {
  return `<li data-slug="${esc(s.slug)}" style="--c-ac:${s.colors.accent}">
    <a href="${esc(songHref(s))}" class="row">
      <span class="row-dot" aria-hidden="true"></span>
      <b lang="${titleLang(s)}">${esc(s.title)}</b>
      <span class="row-sub">${esc(s.subtitle)}</span>
      <small>${esc(s.genre)} · ${LANG_NAME[s.language] || ""}</small>
    </a>
  </li>`;
}

function card(s) {
  const has = s.takes.length > 0;
  return `<li class="card" data-slug="${esc(s.slug)}" style="--c-ac:${s.colors.accent}">
    <a href="${esc(songHref(s, s.pick))}" class="card-link" data-card="${esc(s.slug)}">
      <span class="card-art">
        ${cover(s, s.takes[s.pick])}
        ${has ? `<button class="quick" data-quickplay="${esc(s.slug)}" aria-label="Play ${esc(s.title)}">${ICON.play}<span class="bars" aria-hidden="true"><i></i><i></i><i></i></span></button>`
              : `<span class="badge">In the studio</span>`}
      </span>
      <span class="card-title" lang="${titleLang(s)}">${esc(s.title)}</span>
      <span class="card-sub">${esc(s.subtitle)}</span>
      <span class="card-meta">${esc(s.genre)} · ${LANG_NAME[s.language]}${has ? ` · <span class="num">${durationOf(s)}</span>` : ""}</span>
    </a>
  </li>`;
}

/* ---------- Song ---------- */

let pageTake = 0;

function lyricOptions(song) {
  const has = (k) => song.sections.some((sec) => sec.lines[k]);
  const scripts = (SCRIPTS[song.language] || []).filter(has);
  const translations = Object.keys(TRANSLATION_KEYS).filter((k) => TRANSLATION_KEYS[k] !== song.language && has(k));
  let script = store.get("script", "Original");
  if (!scripts.includes(script)) script = "Original";
  let translation = store.get("translation:" + song.language, song.language === "en" ? "off" : "English");
  if (translation !== "off" && !translations.includes(translation)) translation = translations[0] || "off";
  const roman = ROMAN[song.language];
  const romajiAvailable = !!roman && script !== roman && has(roman);
  const romaji = romajiAvailable && store.get("romaji", false);
  return { scripts, translations, script, translation, romajiAvailable, romaji, roman };
}

/* The take the page is showing: the one playing if this song plays, else the one picked on the page. */
const shownTake = (song) => (player.song === song ? player.take : pageTake);
/* Non-empty when that take has timings: the lyrics then show as sung (see sungHtml). */
const lyricsMode = (song) => { const i = shownTake(song), t = song.takes[i]; return t && t.sync ? `${song.slug}:${i}` : ""; };

/* Synced view: the lines in the order they are sung (every chorus where it falls), no section
   labels, bigger, with the translation small underneath. A longer silence opens more space. */
function sungHtml(song, take) {
  const { script, translation, romaji, roman } = lyricOptions(song);
  const mainLang = scriptLang(song, script), romLang = `${song.language}-Latn`;
  const byText = new Map();
  for (const sec of song.sections) {
    const orig = sec.lines.Original || [];
    orig.forEach((line, i) => {
      const key = normLine(line);
      if (!byText.has(key)) byText.set(key, {
        main: (sec.lines[script] || orig)[i] || line,
        rom: romaji && (sec.lines[roman] || [])[i] !== line ? (sec.lines[roman] || [])[i] : "", // an English line needs no romanization
        tr: translation !== "off" ? (sec.lines[translation] || [])[i] : "",
      });
    });
  }
  return take.sync.map((l, k) => {
    const info = byText.get(normLine(l.text)) || { main: l.text };
    const prev = take.sync[k - 1];
    const gap = prev && l.start - prev.end > 6 ? " after-gap" : "";
    return `<p class="line${gap}" data-src="${esc(l.text)}"><span class="l-main" lang="${mainLang}">${esc(info.main)}</span>${info.rom ? `<span class="l-rom" lang="${romLang}">${esc(info.rom)}</span>` : ""}${info.tr ? `<span class="l-tr" lang="${TRANSLATION_KEYS[translation]}">${esc(info.tr)}</span>` : ""}</p>`;
  }).join("");
}

function lyricsHtml(song) {
  const { script, translation, romaji, roman } = lyricOptions(song);
  const mainLang = scriptLang(song, script), romLang = `${song.language}-Latn`;
  lyricMap = null; // the lines are about to be replaced
  if (lyricsMode(song)) return sungHtml(song, song.takes[shownTake(song)]);
  const body = song.sections.map((sec) => {
    const main = sec.lines[script] || sec.lines.Original || [];
    const orig = sec.lines.Original || main;
    const tr = translation !== "off" ? sec.lines[translation] || [] : [];
    const rom = romaji ? sec.lines[roman] || [] : [];
    const rows = main.map((line, i) => `<p class="line" data-src="${esc(orig[i] || line)}"><span class="l-main" lang="${mainLang}">${esc(line)}</span>${rom[i] && rom[i] !== orig[i] ? `<span class="l-rom" lang="${romLang}">${esc(rom[i])}</span>` : ""}${tr[i] ? `<span class="l-tr" lang="${TRANSLATION_KEYS[translation]}">${esc(tr[i])}</span>` : ""}</p>`).join("");
    return `<section class="stanza"><h3>${esc(sec.label)}</h3>${rows || `<p class="instrumental">Instrumental</p>`}</section>`;
  }).join("");
  return body;
}

/* ---------- Synced lyrics ----------
   A take may carry `sync`: the sung lines (every repeated chorus included) with their start
   and end, from sincronizar_letra.py. The page may show a chorus once, so each sung line is
   matched to the next shown line with the same text, wrapping back for repeats. */

let lyricMap = null, activeLine = null;
/* The lyrics follow the song until the listener scrolls them by hand; then they stay put and
   a button offers the way back to the sung line. */
let following = true, autoScrollUntil = 0;
const normLine = (s) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();

function buildLyricMap(song, take) {
  const body = $("#lyricsbody", view);
  const els = $$(".line", body);
  if (body.classList.contains("sung")) {
    // synced view: one shown line per sung line, in the same order
    return { body, key: `${song.slug}:${player.take}`, items: take.sync.map((l, k) => {
      const next = take.sync[k + 1];
      return { start: l.start, until: Math.min(next ? next.start : Infinity, Math.max(l.end, l.start + 2) + 2.5), el: els[k] };
    }) };
  }
  const texts = els.map((el) => normLine(el.dataset.src));
  let ptr = 0;
  const items = take.sync.map((l, k) => {
    const t = normLine(l.text);
    let j = texts.indexOf(t, ptr);
    if (j < 0) j = texts.indexOf(t);
    if (j < 0) j = Math.min(ptr, els.length - 1); // text differs (e.g. hiragana in Suno): keep the order
    ptr = j + 1;
    const next = take.sync[k + 1];
    // a line stays lit until the next one starts, but not through a long instrumental
    const until = Math.min(next ? next.start : Infinity, Math.max(l.end, l.start + 2) + 2.5);
    return { start: l.start, until, el: els[j] };
  });
  return { body, key: `${song.slug}:${player.take}`, items };
}

function syncLyrics() {
  const s = player.song, take = s && s.takes[player.take];
  const page = $(".song", view);
  const body = page && $("#lyricsbody", page);
  if (body) {
    // switching to a take with (or without) timings changes the whole view
    const song = songBySlug(page.dataset.slug), mode = lyricsMode(song);
    if (body.dataset.mode !== mode) {
      body.dataset.mode = mode;
      body.classList.toggle("sung", !!mode);
      body.innerHTML = lyricsHtml(song);
      activeLine = null;
    }
  }
  const on = body && take && take.sync && page.dataset.slug === s.slug;
  if (!on) { if (activeLine) { activeLine.classList.remove("sung-now"); activeLine = null; } body?.classList.remove("synced"); renderResync(); return; }
  if (!lyricMap || lyricMap.body !== body || lyricMap.key !== `${s.slug}:${player.take}`) {
    activeLine?.classList.remove("sung-now"); activeLine = null;
    lyricMap = buildLyricMap(s, take);
  }
  const t = audio.currentTime + 0.15;
  const hit = lyricMap.items.find((x) => t >= x.start && t < x.until);
  const el = hit ? hit.el : null;
  body.classList.toggle("synced", !!el);
  if (el !== activeLine) {
    activeLine?.classList.remove("sung-now");
    activeLine = el;
    if (el) {
      el.classList.add("sung-now");
      if (following && !audio.paused) scrollToLine(el, page);
    }
  }
  renderResync();
}

const mobileLayout = () => matchMedia("(max-width: 820px)").matches;

function scrollToLine(el, page, { force = false } = {}) {
  const smooth = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
  const r = el.getBoundingClientRect();
  autoScrollUntil = Date.now() + 900; // our own scroll is not the listener's
  if (mobileLayout()) {
    // the page itself scrolls: follow only while the lyrics are on screen
    const lyr = $(".lyrics", page).getBoundingClientRect();
    if (force || (lyr.top < innerHeight && lyr.bottom > 0)) window.scrollBy({ top: r.top - innerHeight * 0.38, behavior: smooth });
  } else {
    const sc = $("#lyrics", page), box = sc.getBoundingClientRect();
    sc.scrollTo({ top: sc.scrollTop + (r.top - box.top) - sc.clientHeight * 0.38, behavior: smooth });
  }
}

/* The way back: shown only while the lyrics are synced, playing here and left behind by hand.
   Its arrow points to where the sung line is. */
function renderResync() {
  const btn = $("#resync", view);
  if (!btn) return;
  const show = !following && !!activeLine && player.song && $(".song", view)?.dataset.slug === player.song.slug;
  btn.classList.toggle("show", !!show);
  btn.tabIndex = show ? 0 : -1;
  btn.setAttribute("aria-hidden", String(!show));
  if (!show) return;
  const r = activeLine.getBoundingClientRect();
  const box = mobileLayout() ? { top: 0 } : $("#lyrics", view).getBoundingClientRect();
  btn.dataset.dir = r.top < box.top ? "up" : "down";
}

/* Lyrics only: the details column folds away and the lyrics take the page (karaoke). */
function toggleFocus() {
  const page = $(".song", view);
  if (!page) return;
  const on = !page.classList.contains("focus");
  page.classList.toggle("focus", on);
  $("#focusbtn", view).setAttribute("aria-pressed", String(on));
  store.set("focus", on);
  // keep the sung line in view once the column has moved
  if (activeLine && following) setTimeout(() => scrollToLine(activeLine, page), 460);
}

function leaveFollow() {
  if (!following || Date.now() < autoScrollUntil) return;
  if (!$("#lyricsbody.sung", view)) return; // only the synced view follows
  following = false;
  renderResync();
}

function backToLine() {
  following = true;
  if (activeLine) scrollToLine(activeLine, $(".song", view), { force: true });
  renderResync();
}

/* Clicking a synced line jumps to the next time it is sung (or the first). */
function seekToLine(el) {
  const s = player.song;
  if (!lyricMap || !s || $(".song", view)?.dataset.slug !== s.slug) return;
  const times = lyricMap.items.filter((x) => x.el === el);
  if (!times.length) return;
  const hit = times.find((x) => x.start > audio.currentTime + 0.5) || times[0];
  audio.currentTime = Math.max(0, hit.start - 0.2);
  following = true;
  if (audio.paused) audio.play().catch(() => {});
}

// scrolling by hand (wheel, touch) leaves the follow; the button brings it back
["wheel", "touchmove"].forEach((e) => addEventListener(e, leaveFollow, { passive: true }));
addEventListener("scroll", () => { if (!following) renderResync(); }, { passive: true }); // phones: the page scrolls

function takeInfo(t) {
  if (!t) return "";
  const m = takeModel(t), a = t.analysis;
  return [m.name && `Suno ${esc(m.name)}${m.tag ? ` <em>${esc(m.tag)}</em>` : ""}`, a && clock(a.duration), a && `${a.bpm} BPM`, a && keyName(a)]
    .filter(Boolean).map((x) => `<span>${x}</span>`).join("");
}

function renderSong(song) {
  if (!song) { view.innerHTML = `<section class="missing"><h1>Song not found</h1><a class="btn" href="${href("")}">Back to songs</a></section>`; return; }
  pageTake = player.song === song ? player.take : takeFromUrl(song);
  const { scripts, translations, script, translation, romajiAvailable, romaji, roman } = lyricOptions(song);
  const has = song.takes.length > 0;
  const options = song.options.filter((o) => OPTION_NAME[o.label.toLowerCase()]);
  following = true;
  const focus = store.get("focus", false);
  view.innerHTML = `
  <article class="song${focus ? " focus" : ""}" data-slug="${esc(song.slug)}">
    <div class="ambient ${coverOf(song) ? "" : "flat"}" aria-hidden="true" style="${coverOf(song) ? `background-image:url('${esc(coverOf(song, song.takes[pageTake]))}')` : `--c-ac:${song.colors.accent}`}"></div>
    <div class="song-side">
      <a class="back" href="${href("")}">${ICON.back}<span>Songs</span></a>
      <div class="song-art">${cover(song, song.takes[pageTake], "big")}</div>
      <header class="song-titles">
        <h1 lang="${titleLang(song)}">${esc(song.title)}</h1>
        ${song.reading ? `<p class="reading" lang="${esc(song.language)}-Latn">${esc(song.reading)}</p>` : ""}
        <p class="subtitle">${esc(song.subtitle)}</p>
        <p class="meta">${esc(song.genre)} · ${LANG_NAME[song.language]} · ${longDate(song.date)}${song.archived ? " · From the archive" : song.takes.length ? "" : " · In the studio"}</p>
      </header>

      ${has ? `
      <div class="transport">
        <button class="btn primary" id="bigplay" data-slug="${esc(song.slug)}">${ICON.play}<span>Play</span></button>
        ${song.takes.length > 1 ? `<div class="seg takes" role="group" aria-label="Takes">${song.takes.map((t, i) =>
          `<button data-take="${i}" aria-pressed="${i === pageTake}">${esc(t.name.replace(/^v/i, "").toUpperCase())}</button>`).join("")}</div>` : ""}
        <a class="btn" id="download" title="Download this take">${ICON.download}<span>Download</span></a>
      </div>
      <p class="takeinfo" id="takeinfo">${takeInfo(song.takes[pageTake])}</p>
      ${song.takes.length > 1 ? `<p class="hint">Takes are Suno's alternatives. Switching keeps the same moment, so you can compare.</p>` : ""}`
      : `<p class="studio">In the studio. Written, not generated yet.</p>`}

      <section class="block">
        <div class="block-head"><h2>Suno prompt</h2><button class="copy" data-copy="style">${ICON.copy}<span>Copy</span></button></div>
        <p class="prompt" id="copy-style">${esc(song.style)}</p>
        ${options.length ? `<p class="opts">${options.map((o) => `<span>${OPTION_NAME[o.label.toLowerCase()]}: ${o.value}</span>`).join("")}</p>` : ""}
        <button class="link-btn" data-copy="lyrics">${ICON.copy}<span>Copy the lyrics as pasted into Suno</span></button>
        <pre hidden id="copy-lyrics">${esc(song.suno_lyrics)}</pre>
      </section>

      ${song.references.length ? `
      <section class="block">
        <h2>${song.mode === "conversation" || song.mode === "track-first" ? "Starting point" : "References"}</h2>
        <ul class="refs">${song.references.map((r) => `<li>${r.url
          ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.name)}${ICON.out}</a>`
          : `<span>${esc(r.name)}</span>`}</li>`).join("")}</ul>
      </section>` : ""}

      ${song.takes.some((t) => t.analysis) ? `
      <details class="behind">
        <summary>${ICON.plus}<span>Behind the song</span></summary>
        <div class="behind-body">${behindHtml(song)}</div>
      </details>` : ""}
    </div>

    <section class="lyrics" aria-label="Lyrics">
      <div class="lyrics-bar">
        <button class="toggle focus-toggle" id="focusbtn" aria-pressed="${focus}" title="Lyrics only · F">${ICON.panel}<span>Lyrics only</span></button>
        ${scripts.length > 1 ? `<div class="seg" role="radiogroup" aria-label="Script">${scripts.map((k) =>
          `<button role="radio" data-script="${k}" aria-checked="${k === script}" lang="${k === roman ? "en" : song.language}">${scriptName(song, k)}</button>`).join("")}</div>
          <button class="toggle" data-romaji aria-pressed="${romaji}" ${romajiAvailable ? "" : "hidden"}>${ICON.plus}<span>${esc(roman)}</span></button>` : ""}
        ${translations.length ? `<div class="seg" role="radiogroup" aria-label="Translation">
          <span class="seg-label" aria-hidden="true">Translation</span>
          <button role="radio" data-translation="off" aria-checked="${translation === "off"}">Off</button>
          ${translations.map((k) => `<button role="radio" data-translation="${k}" aria-checked="${k === translation}">${k === "Español" ? "Spanish" : k}</button>`).join("")}
        </div>` : ""}
      </div>
      <div class="lyrics-scroll" id="lyrics" tabindex="0" aria-label="Lyrics of ${esc(song.title)}">
        <div class="lyrics-body${lyricsMode(song) ? " sung" : ""}" id="lyricsbody" data-mode="${lyricsMode(song)}">${lyricsHtml(song)}</div>
      </div>
      <button class="resync" id="resync" tabindex="-1" aria-hidden="true">${ICON.arrowDown}<span>Back to the current line</span></button>
    </section>
  </article>`;

  const dl = $("#download", view);
  if (dl) setDownload(dl, song, song.takes[pageTake]);
  $("#bigplay", view)?.addEventListener("click", () => {
    if (player.song === song) {
      if (player.take !== pageTake) load(song, pageTake); else toggle();
    } else load(song, pageTake);
  });
  $$("[data-take]", view).forEach((b) => b.onclick = () => {
    const i = +b.dataset.take;
    pageTake = i;
    if (player.song === song) selectTake(i); else syncSong();
  });
  $$("[data-script]", view).forEach((b) => b.onclick = () => { store.set("script", b.dataset.script); refreshLyrics(song); });
  $$("[data-translation]", view).forEach((b) => b.onclick = () => { store.set("translation:" + song.language, b.dataset.translation); refreshLyrics(song); });
  $("[data-romaji]", view)?.addEventListener("click", (e) => { store.set("romaji", e.currentTarget.getAttribute("aria-pressed") !== "true"); refreshLyrics(song); });
  $$("[data-copy]", view).forEach((b) => b.onclick = () => copy(b, $("#copy-" + b.dataset.copy, view).textContent));
  $("#lyricsbody", view).addEventListener("click", (e) => { const l = e.target.closest(".line"); if (l) seekToLine(l); });
  $("#lyrics", view).addEventListener("keydown", (e) => { if (/^(Arrow|Page|Home|End)/.test(e.key)) leaveFollow(); });
  // dragging the scrollbar only shows up as a scroll that we did not start
  $("#lyrics", view).addEventListener("scroll", () => { leaveFollow(); renderResync(); }, { passive: true });
  $("#resync", view).onclick = backToLine;
  $("#focusbtn", view).onclick = toggleFocus;
  syncLyrics();
}

/* Only the lyrics change: keep the reading position and cross-fade the text. */
function refreshLyrics(song) {
  const { script, translation, romajiAvailable, romaji } = lyricOptions(song);
  const toggle = $("[data-romaji]", view);
  if (toggle) { toggle.hidden = !romajiAvailable; toggle.setAttribute("aria-pressed", String(romaji)); }
  $$("[data-script]", view).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.script === script)));
  $$("[data-translation]", view).forEach((b) => b.setAttribute("aria-checked", String(b.dataset.translation === translation)));
  const scroller = $("#lyrics", view), bodyEl = $("#lyricsbody", view);
  const mobile = matchMedia("(max-width: 820px)").matches;
  const before = mobile ? window.scrollY : scroller.scrollTop;
  const ratio = mobile ? 0 : before / Math.max(1, scroller.scrollHeight - scroller.clientHeight);
  bodyEl.classList.add("fading");
  setTimeout(() => {
    bodyEl.innerHTML = lyricsHtml(song);
    if (!mobile) scroller.scrollTop = ratio * (scroller.scrollHeight - scroller.clientHeight);
    bodyEl.classList.remove("fading");
    activeLine = null; syncLyrics();
  }, 140);
}

function behindHtml(song) {
  const withAnalysis = song.takes.filter((t) => t.analysis);
  const parts = [];
  if (withAnalysis.length) parts.push(`<div class="b-item"><h3 lang="en">Measured in each take</h3>
    <table lang="en"><thead><tr><th>Take</th><th>Model</th><th>Length</th><th>Tempo</th><th>Key</th><th>Brightness</th></tr></thead><tbody>
    ${withAnalysis.map((t) => { const a = t.analysis; return `<tr><td>${esc(takeLabel(t))}</td><td>${esc(takeModel(t).name)}</td><td class="num">${clock(a.duration)}</td><td class="num">${a.bpm} BPM</td><td>${keyName(a)}</td><td class="num">${a.brightness_hz} Hz</td></tr>`; }).join("")}
    </tbody></table><p class="fine" lang="en">Estimated by analizar_audio.py. Tempo can read as half or double.</p></div>`);
  return parts.join("");
}

async function copy(button, text) {
  try { await navigator.clipboard.writeText(text); }
  catch {
    const ta = document.createElement("textarea"); ta.value = text; document.body.append(ta); ta.select();
    document.execCommand("copy"); ta.remove();
  }
  const original = button.innerHTML;
  button.classList.add("done");
  button.innerHTML = `${ICON.check}<span>Copied</span>`;
  setTimeout(() => { button.classList.remove("done"); button.innerHTML = original; }, 1600);
}

/* ---------- Process ---------- */

const WHO = { you: "Me", claude: "Claude", suno: "Suno" };
const PHASES = [
  { name: "Discover", goal: "Find the seed.", who: ["you", "claude"], files: "modo-referencias.md · modo-charla.md · importar-cancion.md", moves: [
    ["References", ["you", "claude"], "Songs I like: links, titles or audio. Claude reads them and measures the audio."],
    ["Conversation", ["you", "claude"], "A topic or a memory, talked through until one idea is left."],
    ["Import", ["you"], "A song already made in Suno. It skips straight to the package."],
  ] },
  { name: "Compose", goal: "Write the song.", who: ["claude", "you"], files: "oficio-letra.md · guia-suno.md", moves: [
    ["Theme", ["claude", "you"], "Two or three options in different registers. I pick one."],
    ["Anchor", ["claude"], "Who speaks, where, what changed, and what stays unsaid."],
    ["Lyrics", ["claude"], "Written against a craft guide, with a final craft pass. I get a Spanish summary."],
    ["Style prompt", ["claude"], "Mood first, then genre, tempo and voice. No artist names."],
  ], output: ["The package", "suno.md · traducciones.md · inspiracion.md · notas.md"] },
  { name: "Generate", goal: "Make it sound.", who: ["claude", "you", "suno"], files: "guia-suno.md", moves: [
    ["Send to Suno", ["claude", "you"], "Claude sends the exact package through Suno's official MCP, once I approve the credits. Pasting it into the website still works."],
    ["Takes", ["suno"], "Each run gives two takes, each with its cover and the style Suno actually used."],
    ["Keep", ["you", "claude"], "The good takes go into the song's folder. With download credits, through the MCP. Without them, from Suno's website."],
  ] },
  { name: "Learn", goal: "Hear what worked.", who: ["you", "claude"], files: "decisiones.md · guia-suno.md · ideas.md", moves: [
    ["Listen", ["you"], "My verdict, as a listener."],
    ["Measure", ["claude"], "Claude can't hear, so it measures tempo, key and energy against the prompt."],
    ["Lessons", ["claude"], "Written into the guides and the idea bank for the next song."],
  ] },
];

function renderProcess() {
  const tempo = SONGS.flatMap((s) => {
    const req = requestedBpm(s);
    return s.takes.filter((t) => t.analysis && req).map((t) => ({ song: s, take: t, req, got: t.analysis.bpm }));
  });
  const dots = (who) => who.map((w) => `<i class="dot who-${w}" title="${WHO[w]}"></i>`).join("");
  view.innerHTML = `
  <article class="process">
    <header class="process-head">
      <h1>One loop, three hands.</h1>
      <p>Four phases. I bring the seed and the ear, Claude writes, Suno sings, and every take teaches the next song.</p>
      <ul class="legend" aria-label="Who does what">
        <li class="who-you">Me, the listener</li><li class="who-claude">Claude</li><li class="who-suno">Suno</li>
      </ul>
    </header>

    <figure class="rail" aria-label="The four phases at a glance">
      <ol class="rail-nodes">${PHASES.map((ph) => `
        <li><button class="rail-node" data-phase="${ph.name.toLowerCase()}">
          <b>${ph.name}</b><span class="dots">${ph.who.map((w) => `<i class="dot who-${w}"></i>`).join("")}</span><small>${ph.goal}</small>
        </button></li>`).join("")}
      </ol>
      <span class="rail-package">package</span>
      <div class="rail-import" aria-hidden="true"><span>import skips ahead</span><i class="tip-down"></i></div>
      <div class="rail-loop" aria-hidden="true"><i class="tip-up up-1"></i><i class="tip-up up-2"></i><span class="tick"></span><span class="loop-label">lessons feed back</span></div>
      <figcaption class="sr">Discover, Compose, Generate and Learn, in order. Compose ends in the song package. An imported song skips straight to the package. Learn feeds back into Compose and Discover.</figcaption>
    </figure>

    <div class="board">
      <ol class="phases">${PHASES.map((ph) => `
        <li class="phase" id="phase-${ph.name.toLowerCase()}">
          <header>
            <h2>${ph.name}</h2>
            <p class="who">${ph.who.map((w) => `<span class="who-${w}">${WHO[w]}</span>`).join("")}</p>
          </header>
          <p class="goal">${ph.goal}</p>
          <ul class="moves">${ph.moves.map(([t, who, text]) => `
            <li><span class="dots" aria-label="${who.map((w) => WHO[w]).join(" and ")}">${dots(who)}</span><b>${t}</b><span class="move-text">${text}</span></li>`).join("")}
          </ul>
          ${ph.output ? `<div class="output"><b>${ph.output[0]}</b><span>${ph.output[1]}</span></div>` : ""}
          ${ph.files ? `<p class="files">${ph.files}</p>` : ""}
        </li>`).join("")}
      </ol>
    </div>

    ${tempo.length ? `
    <section class="tempo">
      <h2>Does Suno keep the tempo?</h2>
      <p>Each prompt asks for a tempo. Each row compares it with the tempo measured in the take. Beat tracking can land on half or double time, so read it as an estimate.</p>
      ${tempoChart(tempo)}
      <details class="table-view"><summary>Show as a table</summary>
        <table><thead><tr><th>Song</th><th>Take</th><th>Asked</th><th>Measured</th><th>Difference</th></tr></thead>
        <tbody>${tempo.map((r) => `<tr><td lang="${titleLang(r.song)}">${esc(r.song.title)}</td><td>${esc(takeLabel(r.take))}</td><td class="num">${r.req}</td><td class="num">${r.got}</td><td class="num">${r.got - r.req > 0 ? "+" : ""}${r.got - r.req}</td></tr>`).join("")}</tbody></table>
      </details>
    </section>` : ""}
  </article>`;
  $$("[data-phase]", view).forEach((b) => b.onclick = () => {
    const card = $("#phase-" + b.dataset.phase, view);
    card.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    card.classList.remove("flash"); void card.offsetWidth; card.classList.add("flash");
  });
  bindTempo();
}

function tempoChart(rows) {
  const lo = 60, hi = 200, ticks = [60, 80, 100, 120, 140, 160, 180, 200];
  const pct = (v) => ((Math.min(hi, Math.max(lo, v)) - lo) / (hi - lo)) * 100;
  return `<div class="tempo-chart">
    <ul class="chart-legend"><li><i class="ring"></i>Asked in the prompt</li><li><i class="dot"></i>Measured in the take</li></ul>
    <div class="trows" role="img" aria-label="Requested versus measured tempo per take. The table below has the values.">
      <div class="trow-axis" aria-hidden="true"><span></span><div class="track">${ticks.map((t) => `<b style="left:${pct(t)}%">${t}</b>`).join("")}</div></div>
      ${rows.map((r) => {
        const d = r.got - r.req, a = pct(r.req), b = pct(r.got);
        return `<div class="trow" tabindex="0" data-tip="${esc(`${r.song.title}, ${takeLabel(r.take)}: asked ${r.req}, measured ${r.got} BPM (${d === 0 ? "exact" : (d > 0 ? "+" : "") + d})`)}">
          <span class="tname" lang="${titleLang(r.song)}">${esc(r.song.title)}${r.song.takes.length > 1 ? ` <em>${esc(r.take.name.replace(/^v/i, "").toUpperCase())}</em>` : ""}</span>
          <div class="track">${ticks.map((t) => `<i class="grid" style="left:${pct(t)}%"></i>`).join("")}
            <i class="stem" style="left:${Math.min(a, b)}%; width:${Math.abs(b - a)}%"></i>
            <i class="dot" style="left:${b}%"></i><i class="ring" style="left:${a}%"></i>
          </div>
        </div>`;
      }).join("")}
    </div>
    <div class="tip" id="tip" role="tooltip" hidden></div>
  </div>`;
}

function bindTempo() {
  const tip = $("#tip", view);
  if (!tip) return;
  const box = $(".tempo-chart", view);
  const show = (g, ev) => {
    tip.textContent = g.dataset.tip; tip.hidden = false;
    const b = box.getBoundingClientRect(), row = g.getBoundingClientRect();
    const x = ev && ev.clientX ? ev.clientX : row.left + row.width / 2;
    tip.style.left = `${Math.min(b.width - tip.offsetWidth - 8, Math.max(8, x - b.left - tip.offsetWidth / 2))}px`;
    tip.style.top = `${row.top - b.top - tip.offsetHeight - 6}px`;
  };
  $$(".trow", view).forEach((g) => {
    g.addEventListener("pointermove", (e) => show(g, e));
    g.addEventListener("focus", () => show(g));
    g.addEventListener("pointerleave", () => { tip.hidden = true; });
    g.addEventListener("blur", () => { tip.hidden = true; });
  });
}

/* ---------- Take menu ---------- */

function openMenu() {
  $("#takemenu").hidden = false;
  $("#takebtn").setAttribute("aria-expanded", "true");
  ($('#takemenu [aria-checked="true"]') || $("#takemenu button"))?.focus();
}
function closeMenu() {
  if ($("#takemenu").hidden) return;
  $("#takemenu").hidden = true;
  $("#takebtn").setAttribute("aria-expanded", "false");
}
$("#takebtn").onclick = (e) => { e.stopPropagation(); $("#takemenu").hidden ? openMenu() : closeMenu(); };
$("#takemenu").addEventListener("click", (e) => {
  const b = e.target.closest("[data-menu-take]");
  if (!b) return;
  pageTake = +b.dataset.menuTake;
  selectTake(+b.dataset.menuTake);
  closeMenu(); $("#takebtn").focus();
});
$("#takemenu").addEventListener("keydown", (e) => {
  const items = $$("#takemenu button"), i = items.indexOf(document.activeElement);
  if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus(); }
  if (e.key === "Escape") { closeMenu(); $("#takebtn").focus(); }
});
document.addEventListener("click", (e) => { if (!e.target.closest("#takepick")) closeMenu(); });

/* ---------- Toast ---------- */

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 1500);
}

/* ---------- Wiring ---------- */

function showLyrics() {
  if (!player.song) return;
  const target = `songs/${player.song.slug}`;
  const focus = () => {
    const l = $("#lyrics", view);
    if (!l) return;
    if (matchMedia("(max-width: 820px)").matches) $(".lyrics", view).scrollIntoView({ behavior: "smooth" });
    l.focus({ preventScroll: true });
  };
  if (pathOf(route()) !== target) go(target);
  requestAnimationFrame(focus);
}

$("#play").onclick = toggle;
$("#prev").innerHTML = ICON.prev; $("#prev").onclick = () => step(-1);
$("#next").innerHTML = ICON.next; $("#next").onclick = () => step(1);
$("#shuffle").onclick = toggleShuffle;
$("#repeat").onclick = cycleRepeat;
$("#lyricsbtn").innerHTML = ICON.mic; $("#lyricsbtn").onclick = showLyrics;
$("#now").onclick = () => player.song && go(`songs/${player.song.slug}`);
$("#seek").addEventListener("input", (e) => { seeking = true; if (audio.duration) audio.currentTime = (e.target.value / 1000) * audio.duration; renderBar(); });
$("#seek").addEventListener("change", () => { seeking = false; });

// Suno masters are loud: start at 60%. The key changed from "volume" so earlier visits, saved at 100%, start there too.
const DEFAULT_VOLUME = 0.6;
audio.volume = store.get("vol", DEFAULT_VOLUME);
audio.muted = store.get("muted", false);
let volumeBeforeMute = audio.volume || DEFAULT_VOLUME;
$("#vol").addEventListener("input", (e) => {
  const v = e.target.value / 100;
  audio.volume = v; audio.muted = v === 0;
  if (v > 0) volumeBeforeMute = v;
});
$("#mute").onclick = () => {
  if (audio.muted || audio.volume === 0) { audio.muted = false; if (audio.volume === 0) audio.volume = volumeBeforeMute; }
  else audio.muted = true;
};
audio.addEventListener("volumechange", () => { store.set("vol", audio.volume); store.set("muted", audio.muted); renderVolume(); });
["timeupdate", "loadedmetadata", "play", "pause", "emptied", "durationchange"].forEach((e) => audio.addEventListener(e, renderBar));
audio.addEventListener("ended", () => {
  if (player.repeat === "one") { audio.currentTime = 0; audio.play().catch(() => {}); }
  else step(1, { auto: true });
});
audio.addEventListener("error", () => { if (player.song) toast("This take could not be loaded"); });

document.addEventListener("keydown", (e) => {
  if (e.target.matches("input[type=search], select, textarea")) {
    if (e.key === "Escape" && e.target.matches("input[type=search]")) { e.target.value = ""; filters.q = ""; e.target.blur(); applyFilters(); }
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const onControl = e.target.matches("button, a, summary, input[type=range]");
  const k = e.key.toLowerCase();
  if (e.code === "Space" && !onControl) { e.preventDefault(); toggle(); }
  else if (k === "/") {
    e.preventDefault();
    if (route().name === "home") $("#search", view).focus();
    else { go(""); requestAnimationFrame(() => $("#search", view)?.focus()); }
  }
  else if (k === "m") $("#mute").click();
  else if (k === "t") { pageTake = (player.take + 1) % (player.song?.takes.length || 1); selectTake(); }
  else if (k === "l") showLyrics();
  else if (k === "n") step(1);
  else if (k === "s") toggleShuffle();
  else if (k === "f") toggleFocus();
  else if (k === "r") cycleRepeat();
  else if (k === "p") step(-1);
  else if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && !e.target.matches("input[type=range]") && player.song) {
    e.preventDefault(); audio.currentTime = Math.max(0, audio.currentTime + (e.key === "ArrowRight" ? 5 : -5));
  }
});

/* In-site links move without reloading, so the music keeps playing. */
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  if (a.target || a.hasAttribute("download")) return;
  const raw = a.getAttribute("href");
  if (raw.startsWith("#") && !raw.startsWith("#/")) { // in-page anchor such as "Skip to content", not a route
    e.preventDefault();
    document.getElementById(raw.slice(1))?.focus();
    return;
  }
  if (HASH_ROUTING || !a.href.startsWith(SITE_ROOT) || /\.\w+$/.test(a.pathname)) return;
  e.preventDefault();
  go(pathOf(parsePath(decodeURIComponent(a.href.split(/[?#]/)[0].slice(SITE_ROOT.length)))) + a.search);
});
$$("[data-route]").forEach((a) => { a.href = href(a.dataset.route); });
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual"; // the list lives in .view, not the window
window.addEventListener("hashchange", () => render({ restore: true }));
window.addEventListener("popstate", () => render({ restore: true }));
paint(null);
renderNow(); renderWave(); renderBar(); renderVolume(); renderModes();
if (!SONGS.length) view.innerHTML = `<section class="missing"><h1>No songs yet</h1><p>Run <code>uv run herramientas/build_web.py</code> to build the data.</p></section>`;
else render();
