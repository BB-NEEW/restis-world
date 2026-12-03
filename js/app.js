/* ---------- app ---------- */
const $ = (s, r = document) => r.querySelector(s);
const app = $("#app");
const t = (k) => UI[LANG][k] ?? k;
const tr = (o) => (o ? o[LANG] ?? o.en : "");
const LIVE = STATIONS.filter((s) => s.live).map((s) => s.id);
const PASS = 0.8;
const LS = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };

const S = { progress: { stations: {} }, db: null, user: null, downloads: null, uid: null, isAdmin: false, remote: false, voicePref: LS.get("wte.voice") !== "off" };
let cleanup = null;

/* ----- progress store: local first, shared results doc when available ----- */
function loadLocal() { try { const p = JSON.parse(LS.get("wte.progress") || "null"); if (p && p.stations) S.progress = p; } catch (e) {} }
function mergeProgress(a, b) {
  const out = { stations: {} };
  for (const k of new Set([...Object.keys(a.stations || {}), ...Object.keys(b.stations || {})])) {
    const x = a.stations?.[k] || {}, y = b.stations?.[k] || {};
    const newer = (x.at || "") >= (y.at || "") ? x : y;
    out.stations[k] = { watched: !!(x.watched || y.watched), best: Math.max(x.best || 0, y.best || 0), total: newer.total || x.total || y.total || 0, attempts: Math.max(x.attempts || 0, y.attempts || 0), last: newer.last || [], at: newer.at || "" };
  }
  return out;
}
let writeChain = Promise.resolve();
function saveProgress() {
  S.progress.updatedAt = new Date().toISOString();
  LS.set("wte.progress", JSON.stringify(S.progress));
  if (!S.db || !S.uid) return;
  const body = JSON.parse(JSON.stringify({ v: 1, stations: S.progress.stations, lang: LANG, updatedAt: S.progress.updatedAt }));
  writeChain = writeChain.then(() => S.db.doc("results/" + S.uid).set(body)).then(() => { S.remote = true; }, () => { S.remote = false; });
}
async function initCaps() {
  if (!window.claude || !window.claude.use) return;
  // Only on claude.ai: shared progress, feedback and the results page. Everywhere else the page runs without them.
  const [db, user, downloads] = await Promise.all(["db", "user", "downloads"].map((n) => window.claude.use(n).catch(() => null)));
  S.db = db; S.user = user; S.downloads = downloads;
  if (user) { try { S.uid = await user.id(); S.isAdmin = await user.canEdit(); } catch (e) {} }
  if (db && S.uid) {
    try {
      const snap = await db.doc("results/" + S.uid).get();
      if (snap.exists) S.progress = mergeProgress(S.progress, snap.data());
      S.remote = true;
      if (Object.keys(S.progress.stations).length) saveProgress();
    } catch (e) { S.remote = false; }
  }
  $("#nav-results").hidden = !S.isAdmin;
  if (cleanup && cleanup.refresh) cleanup.refresh(); else route();
}
const st = (id) => S.progress.stations["s" + id] || {};
const isDone = (id) => { const p = st(id); return p.total > 0 && p.best / p.total >= PASS; };

/* ----- line map ----- */
function mapSVG() {
  const P = (id) => STATIONS[id];
  let s = `<svg class="map" viewBox="0 0 1260 600" role="img" aria-label="${esc(t("map"))}">`;
  const side = (d, c) => `<path class="rail side" d="${d}" stroke="var(--${c})"/>`;
  s += side("M340 250C375 250 385 130 420 130H500C545 130 555 250 590 250", "st2");
  s += side("M340 250C380 250 380 370 420 370H540C620 370 630 410 690 410", "st2");
  s += side("M340 250C372 250 372 450 420 450H540C620 450 630 410 690 410", "st2");
  s += side("M340 250C364 250 364 530 420 530H610", "st2");
  s += side("M690 410C745 410 750 250 795 250", "st3");
  s += `<circle cx="610" cy="530" r="6" fill="var(--st2)"/><text x="624" y="535" class="sub">${esc(L("Liquid and solid fuels", "Flüssige und feste Brennstoffe"))}</text>`;
  const main = [[80, 150, "ink"], [150, 335, "st1"], [335, 585, "st2"], [585, 790, "st3"], [790, 1130, "st4"], [1130, 1180, "ink"]];
  for (const [a, b, c] of main) s += `<line class="rail" x1="${a}" y1="250" x2="${b}" y2="250" stroke="var(--${c})"/>`;
  const next = LIVE.find((id) => !isDone(id));
  for (const p of STATIONS) {
    const done = isDone(p.id), cls = `st${p.live ? " live" : ""}${done ? " done" : ""}`;
    let anchor = "middle", lx = p.x, ny = p.y - 42, sy = p.y - 26;
    if (p.lab === "b") { ny = p.y + 40; sy = p.y + 56; }
    if (p.lab === "sa") { anchor = "start"; lx = p.x - 14; ny = p.y - 38; sy = p.y - 23; }
    if (p.lab === "sb") { anchor = "start"; lx = p.x + 24; ny = p.y + 34; sy = p.y + 50; }
    if (p.id === 2) { anchor = "start"; lx = 404; }
    if (p.id === 9) { anchor = "start"; lx = p.x - 12; }
    if (p.id === 12) { anchor = "end"; lx = p.x + 18; }
    if (p.id === 0) { anchor = "start"; lx = p.x - 18; }
    s += `<a href="#station-${p.id}" class="${cls}" aria-label="${esc(t("stopN") + " " + p.id + ": " + tr(p.t) + (p.live ? "" : ", " + t("soon")))}">`;
    if (p.id === next) s += `<circle class="here" cx="${p.x}" cy="${p.y}" r="17"/>`;
    s += `<circle class="disc" cx="${p.x}" cy="${p.y}" r="15"/><text class="num" x="${p.x}" y="${p.y + 4.5}">${done ? "✓" : p.id}</text>`;
    s += `<text class="nm" x="${lx}" y="${ny}" text-anchor="${anchor}">${esc(tr(p.t))}</text><text class="sub" x="${lx}" y="${sy}" text-anchor="${anchor}">${esc(tr(p.s))}</text></a>`;
  }
  return s + `</svg>`;
}

function renderHome() {
  const doneN = LIVE.filter(isDone).length;
  const rows = STATIONS.map((p) => {
    const pr = st(p.id), done = isDone(p.id);
    const meta = p.live
      ? `${pr.total ? `<span class="pill">${t("best")} ${pr.best}/${pr.total}</span>` : ""}<span class="pill ${done ? "" : "mint"}">${done ? t("completed") : pr.watched ? t("watched") : t("open")}</span>`
      : `<span class="chip s0">${t("soon")}</span>`;
    return `<li><a class="row${p.live ? " live" : ""}${done ? " done" : ""}" href="#station-${p.id}"><span class="n">${done ? "✓" : p.id}</span><span><h3>${esc(tr(p.t))}</h3><p>${esc(tr(p.s))}</p></span><span class="meta"><span class="chip s${p.stage}">${esc(tr(STAGES[p.stage]))}</span>${meta}</span></a></li>`;
  }).join("");
  app.innerHTML = `<div class="wrap">
    <section class="hero"><div class="hero-row"><div><h1>${esc(t("h1"))}</h1><p class="lede">${esc(t("lede"))}</p></div>
      <div class="meter"><b>${doneN}/${LIVE.length}</b><small>${esc(t("done"))}</small></div></div>
      <div class="mapbox" tabindex="0">${mapSVG()}</div>
      <ul class="legend" aria-label="${esc(t("stageLegend"))}">${[1, 2, 3, 4].map((i) => `<li><span class="chip s${i}">${esc(tr(STAGES[i]))}</span></li>`).join("")}</ul>
    </section>
    <ol class="list">${rows}</ol></div>`;
}

/* ----- film player ----- */
const beatMs = (txt) => Math.min(60, Math.max(5, txt.trim().split(/\s+/).length / 2.45 + 1.4)) * 1000;
const mmss = (ms) => { const s = Math.round(ms / 1000); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };

/* Narration. Every scene has a recorded clip per language, listed in audio/manifest.js
   and made by tools/generate_audio.py. A clip is only used while its text still matches
   the script (same fingerprint). Without a matching clip the browser's own voice reads
   the scene, and without that the film runs on a timer with captions. */
const GAP = 350; // pause between two scenes, in ms
const clipUrl = (c) => c.f + (c.v ? "?v=" + c.v : ""); // the version tag changes whenever a clip is re-recorded
function textHash(s) { // FNV-1a over UTF-8; tools/generate_audio.py computes the same
  let h = 0x811c9dc5;
  for (const b of new TextEncoder().encode(s)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
function clipFor(sid, n, lang = LANG) {
  const b = COURSE[sid].beats[n], c = ((window.WTE_AUDIO || {}).clips || {})[`${lang}/s${sid}-b${n}`];
  return b && c && c.h === textHash(b[lang]) ? c : null;
}
const beatLen = (sid, n) => { const c = clipFor(sid, n); return c ? c.ms + GAP : beatMs(COURSE[sid].beats[n][LANG]); };

const SPEECH = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window ? window.speechSynthesis : null;
if (SPEECH) { SPEECH.getVoices(); SPEECH.addEventListener && SPEECH.addEventListener("voiceschanged", () => SPEECH.getVoices()); }
const NOVELTY = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Ralph|Kathy)\b/;
function pickVoice(lang) {
  const vs = SPEECH.getVoices().filter((v) => (v.lang || "").toLowerCase().startsWith(lang) && !NOVELTY.test(v.name));
  const score = (v) => (/natural|neural|premium|enhanced/i.test(v.name) ? 8 : 0) + (/google|microsoft/i.test(v.name) ? 4 : 0) + (v.default ? 1 : 0);
  return vs.sort((a, b) => score(b) - score(a))[0] || null;
}
function sentences(text, max = 220) { // short pieces: some browser voices stop after ~15 s
  const out = [];
  for (const p of text.match(/[^.!?…]+[.!?…]*\s*/g) || [text]) {
    if (out.length && (out[out.length - 1] + p).length <= max) out[out.length - 1] += p; else out.push(p);
  }
  return out.map((s) => s.trim()).filter(Boolean);
}

function mountPlayer(root, sid) {
  const beats = COURSE[sid].beats, sc = SCENES[sid]();
  const canVoice = () => !!SPEECH || beats.some((_, n) => clipFor(sid, n));
  let i = 0, playing = false, ended = false, voice = S.voicePref && canVoice();
  let mode = null, token = 0, timer = null, timerLeft = null, t0 = 0, utter = null; // mode: what runs the current scene: "clip", "speech" or "timer"
  const audio = new Audio(), nextClip = new Audio();
  audio.preload = nextClip.preload = "auto";
  root.innerHTML = `<div class="player">
    <div class="stage paused"><svg class="scene" viewBox="0 0 960 540" role="img" aria-label="${esc(tr(STATIONS[sid].t))}">${sc.svg}</svg>${sc.html}</div>
    <div class="cap"><svg class="who" viewBox="-20 -20 40 40" aria-hidden="true">${resti(0, 0, 1)}</svg><p aria-live="polite"></p></div>
    <div class="ctrl"><button class="play" type="button"></button>
      <button class="prev" type="button" aria-label="${esc(t("prev"))}">‹</button><button class="next" type="button" aria-label="${esc(t("next"))}">›</button>
      <div class="segs">${beats.map((_, n) => `<button type="button" aria-label="${esc(t("scene"))} ${n + 1}"></button>`).join("")}</div>
      <span class="count"></span><button class="voice" type="button" hidden></button></div></div>
    <p class="hint">${esc(t("voiceHint"))}</p>`;
  const stage = $(".stage", root), cap = $(".cap p", root), bPlay = $(".play", root), bVoice = $(".voice", root), segs = [...root.querySelectorAll(".segs button")];
  const els = [...stage.querySelectorAll("[data-b]")].map((el) => { const [a, b] = el.dataset.b.split("-").map(Number); return { el, a, b: b ?? a }; });
  const zones = [...stage.querySelectorAll("[data-z]")];
  function show(n) {
    i = Math.max(0, Math.min(beats.length - 1, n));
    els.forEach((o) => o.el.classList.toggle("on", i >= o.a && i <= o.b));
    const f = sc.focus[i];
    zones.forEach((z) => z.classList.toggle("dimmed", !!f && !f.includes(z.dataset.z)));
    cap.textContent = beats[i][LANG];
    segs.forEach((b, n) => { b.classList.toggle("past", n < i); b.classList.toggle("cur", n === i); });
    $(".count", root).textContent = `${i + 1}/${beats.length}`;
  }
  function ui() {
    bPlay.textContent = playing ? t("pause") : ended ? t("replay") : i > 0 || mode ? t("resume") : t("play");
    stage.classList.toggle("paused", !playing);
    bVoice.hidden = !canVoice();
    bVoice.textContent = voice ? t("voiceOn") : t("voiceOff");
    bVoice.setAttribute("aria-pressed", voice ? "true" : "false");
  }
  function halt() { // silence whatever runs the current scene
    token++; clearTimeout(timer); timer = null; timerLeft = null;
    audio.onended = audio.onerror = null; audio.pause();
    if (mode === "speech") SPEECH.cancel();
    mode = null; utter = null;
  }
  function finish() {
    halt(); playing = false; ended = true; ui();
    const k = "s" + sid, p = S.progress.stations[k] || (S.progress.stations[k] = {});
    if (!p.watched) { p.watched = true; p.at = new Date().toISOString(); saveProgress(); }
  }
  function wait(ms, my) { // then go on to the next scene
    clearTimeout(timer); timerLeft = ms; t0 = Date.now();
    timer = setTimeout(() => {
      if (my !== token) return;
      timer = null; timerLeft = null;
      if (i >= beats.length - 1) finish(); else { show(i + 1); start(); }
    }, ms);
  }
  function onTimer(my) { mode = "timer"; wait(beatMs(beats[i][LANG]), my); }
  function start() {
    halt();
    const my = token, c = voice ? clipFor(sid, i) : null;
    if (c) {
      mode = "clip"; audio.src = clipUrl(c);
      audio.onended = () => { if (my === token) wait(GAP, my); };
      audio.onerror = () => { if (my === token) onTimer(my); };
      audio.play().catch((e) => { if (my === token && e.name !== "AbortError") onTimer(my); });
      const c2 = i + 1 < beats.length && clipFor(sid, i + 1);
      if (c2) nextClip.src = clipUrl(c2); // warm the cache so the next scene starts without a gap
    } else if (voice && SPEECH) {
      mode = "speech"; speak(sentences(beats[i][LANG]), my);
    } else onTimer(my);
  }
  function speak(parts, my) {
    const v = pickVoice(LANG);
    const say = (k) => {
      if (my !== token) return;
      if (k >= parts.length) return wait(GAP, my);
      const u = (utter = new SpeechSynthesisUtterance(parts[k])); // kept referenced: some browsers drop events otherwise
      u.lang = v ? v.lang : LANG === "de" ? "de-DE" : "en-GB";
      if (v) u.voice = v;
      u.onend = () => say(k + 1);
      u.onerror = (e) => { if (my === token && e.error !== "interrupted" && e.error !== "canceled") onTimer(my); };
      SPEECH.speak(u);
    };
    SPEECH.cancel(); say(0);
  }
  function play() {
    if (ended) { ended = false; show(0); }
    playing = true; ui();
    if (timerLeft !== null) wait(timerLeft, token);
    else if (mode === "clip" && audio.paused && !audio.ended) audio.play().catch(() => start());
    else start();
  }
  function pause() {
    playing = false;
    if (timer) { clearTimeout(timer); timer = null; timerLeft = Math.max(0, timerLeft - (Date.now() - t0)); }
    if (mode === "clip") audio.pause();
    if (mode === "speech" && timerLeft === null) halt(); // the browser voice can't pause reliably: the scene restarts on play
    ui();
  }
  function jump(n) { ended = false; halt(); show(n); if (playing) start(); ui(); }
  bPlay.onclick = () => (playing ? pause() : play());
  $(".prev", root).onclick = () => jump(i - 1);
  $(".next", root).onclick = () => jump(i + 1);
  segs.forEach((b, n) => (b.onclick = () => jump(n)));
  bVoice.onclick = () => {
    voice = !voice; S.voicePref = voice; LS.set("wte.voice", voice ? "on" : "off");
    halt(); if (playing) start();
    ui();
  };
  show(0); ui();
  const c0 = voice && clipFor(sid, 0);
  if (c0) nextClip.src = clipUrl(c0); // load the first clip before Play is pressed
  const off = () => { halt(); audio.removeAttribute("src"); nextClip.removeAttribute("src"); };
  off.refresh = ui;
  return off;
}

/* ----- quiz ----- */
function mountQuiz(root, sid) {
  const qs = COURSE[sid].quiz; let n = 0, res = [], picked = null;
  const nextLive = LIVE.find((id) => id > sid);
  function draw() {
    if (n >= qs.length) return end();
    const q = qs[n];
    root.innerHTML = `<div class="quiz"><div class="qfoot" style="margin:0"><span class="qn">${t("q")} ${n + 1} ${t("of")} ${qs.length}</span><span class="dots">${qs.map((_, k) => `<i class="${k < res.length ? (res[k] ? "y" : "n") : k === n ? "c" : ""}"></i>`).join("")}</span></div>
      <h3>${esc(tr(q.q))}</h3><div class="opts">${q.o.map((_, k) => k).sort(() => Math.random() - 0.5).map((k, pos) => `<button type="button" data-k="${k}"><span class="l">${"ABCD"[pos]}</span><span>${esc(tr(q.o[k]))}</span></button>`).join("")}</div>
      <div class="fbbox" aria-live="polite"></div><div class="qfoot"><span></span><button class="btn" type="button" disabled>${n === qs.length - 1 ? t("finish") : t("nextQ")}</button></div></div>`;
    picked = null;
    const btns = [...root.querySelectorAll(".opts button")], go = $(".btn", root);
    btns.forEach((b) => (b.onclick = () => {
      if (picked !== null) return;
      picked = +b.dataset.k; const ok = picked === q.a; res.push(ok ? 1 : 0);
      btns.forEach((x) => { const k = +x.dataset.k; x.disabled = true; if (k === q.a) x.classList.add("right"); else if (k === picked) x.classList.add("wrong"); });
      $(".fbbox", root).innerHTML = `<div class="fb ${ok ? "" : "no"}"><b>${ok ? t("right") : t("wrong")}</b> ${esc(tr(q.e))}</div>`;
      go.disabled = false; go.focus();
    }));
    go.onclick = () => { n++; draw(); };
  }
  function end() {
    const score = res.reduce((a, b) => a + b, 0), ok = score / qs.length >= PASS;
    const k = "s" + sid, p = S.progress.stations[k] || (S.progress.stations[k] = {});
    p.best = Math.max(p.best || 0, score); p.total = qs.length; p.attempts = (p.attempts || 0) + 1; p.last = res.slice(); p.at = new Date().toISOString();
    saveProgress();
    root.innerHTML = `<div class="quiz"><div class="score"><b>${score}</b><span>${t("scoreOf")} ${qs.length}</span></div>
      <p style="margin:10px 0 4px;font-family:var(--display);font-weight:600;color:var(--ink)">${esc(ok ? t("passed") : t("notPassed"))}</p>
      <p class="src" style="margin-top:0">${esc(S.db && S.uid ? t("saved") : t("savedLocal"))}</p>
      <div class="qfoot"><button class="btn ghost" type="button">${t("retry")}</button>${ok ? `<a class="btn mint" href="${nextLive != null ? "#station-" + nextLive : "#map"}">${nextLive != null ? t("nextStop") : t("map")}</a>` : ""}</div></div>`;
    $(".btn.ghost", root).onclick = () => { n = 0; res = []; draw(); };
  }
  draw();
}

/* ----- feedback ----- */
async function sendFeedback(sid, text) {
  if (!S.db || !S.uid) { const e = new Error("noaccess"); e.code = "noaccess"; throw e; }
  const ref = S.db.doc("feedback/" + S.uid);
  let items = [];
  const snap = await ref.get();
  if (snap.exists) items = (snap.data().items || []).slice(-199);
  items.push({ sid, text, lang: LANG, at: new Date().toISOString() });
  await ref.set({ v: 1, items, updatedAt: new Date().toISOString() });
}
function mountFeedback(sid) {
  const ta = $("#fbText"), btn = $("#fbSend"), msg = $("#fbMsg");
  ta.oninput = () => { btn.disabled = !ta.value.trim(); msg.textContent = ""; };
  btn.onclick = async () => {
    const text = ta.value.trim(); if (!text) return;
    btn.disabled = true; btn.textContent = t("fbSending"); msg.textContent = "";
    try { await sendFeedback(sid, text); ta.value = ""; msg.textContent = t("fbThanks"); }
    catch (e) { msg.textContent = e && (e.code === "noaccess" || e.code === "permission_denied" || e.code === "forbidden") ? t("fbNo") : t("fbErr"); btn.disabled = false; }
    btn.textContent = t("fbSend");
  };
}

/* ----- station page ----- */
const srcList = (keys) => keys.map((k) => { const s = SRC[k]; return s.u ? `<a href="${s.u}" target="_blank" rel="noopener">${esc(tr(s))}</a>` : esc(tr(s)); }).join("; ");
function scriptText(sid) {
  const c = COURSE[sid], p = STATIONS[sid]; let acc = 0;
  let out = `${t("course")} | ${t("stopN")} ${sid}: ${tr(p.t)}\n${t("script")} (${LANG.toUpperCase()})\n\n`;
  c.beats.forEach((b, n) => { out += `[${t("scene")} ${n + 1} | ${mmss(acc)} | ${t("onScreen")}: ${tr(b.v)}]\n${b[LANG]}\n\n`; acc += beatLen(sid, n); });
  return out + `Total ≈ ${mmss(acc)}\n`;
}
function renderStation(sid) {
  const p = STATIONS[sid];
  const head = `<a class="crumb" href="#map">‹ ${esc(t("back"))}</a>
    <div class="st-head"><div><h1>${esc(tr(p.t))}</h1><p class="sub">${esc(tr(p.s))}</p></div><span class="chip s${p.stage}">${esc(t("stopN"))} ${sid}, ${esc(tr(STAGES[p.stage]))}</span></div>`;
  if (!p.live) {
    const fin = sid === 12;
    app.innerHTML = `<div class="wrap">${head}<div class="note"><b>${esc(fin ? t("finalH") : t("soonH"))}.</b> ${esc(fin ? t("finalP") : t("soonP"))}</div><div style="height:40vh"></div></div>`;
    return null;
  }
  const c = COURSE[sid]; let acc = 0;
  const beatsHtml = c.beats.map((b, n) => { const li = `<li><time>${mmss(acc)}</time><span>${esc(b[LANG])}<span class="vis">${esc(t("onScreen"))}: ${esc(tr(b.v))}</span></span></li>`; acc += beatLen(sid, n); return li; }).join("");
  app.innerHTML = `<div class="wrap">${head}<div id="player"></div>
    <div class="cols"><div>
      <section class="block"><h2>${esc(t("goals"))}</h2><ol class="goals">${c.goals.map((g, n) => `<li class="${g.fun ? "fun" : ""}"><span class="n">${n + 1}</span><span>${esc(tr(g))}${g.fun ? `<em>${esc(t("bonus"))}</em>` : ""}</span></li>`).join("")}</ol></section>
      <section class="block"><div class="eew"><div class="q">${esc(t("eewQ"))}</div><div class="a">${esc(tr(c.eew.a))}</div><p>${esc(tr(c.eew.p))}</p></div><p class="src">${esc(t("sources"))}: ${srcList(c.eew.src)}</p></section>
      <section class="block"><details class="script"><summary>${esc(t("script"))} (≈ ${mmss(acc)})</summary><ol class="beats">${beatsHtml}</ol><p style="margin:0 0 16px"><button class="btn ghost" id="dl" type="button">${esc(t("dl"))}</button></p></details>
        <p class="src">${esc(t("sources"))}: ${srcList(c.src)}</p></section>
    </div><div><section class="block" id="check"><h2>${esc(t("check"))}</h2><div id="quiz"></div></section>
      <section class="block fbbox2"><h2>${esc(t("fbH"))}</h2><p class="src" style="margin:0 0 10px">${esc(t("fbP"))}</p>
        <label class="sr" for="fbText">${esc(t("fbH"))}</label><textarea id="fbText" rows="4" maxlength="4000" placeholder="${esc(t("fbPh"))}"></textarea>
        <div class="qfoot"><span id="fbMsg" class="src" aria-live="polite" style="margin:0"></span><button class="btn" id="fbSend" type="button" disabled>${esc(t("fbSend"))}</button></div></section></div></div></div>`;
  const off = mountPlayer($("#player"), sid);
  mountQuiz($("#quiz"), sid);
  mountFeedback(sid);
  const dl = $("#dl");
  dl.onclick = () => {
    const filename = `wte-station-${sid}-voiceover-${LANG}.txt`, data = scriptText(sid);
    if (S.downloads) { S.downloads.save({ filename, data }).catch(() => {}); return; }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([data], { type: "text/plain;charset=utf-8" }));
    a.download = filename; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  // Feedback can only be stored on claude.ai for now; elsewhere the box is hidden.
  const fbBox = $(".fbbox2");
  const playerRefresh = off.refresh;
  off.refresh = () => { fbBox.style.display = S.db && S.uid ? "" : "none"; playerRefresh(); };
  off.refresh();
  return off;
}

/* ----- results overview (owner and editors) ----- */
function renderOverview() {
  app.innerHTML = `<div class="wrap"><a class="crumb" href="#map">‹ ${esc(t("back"))}</a><div class="st-head"><div><h1>${esc(t("ovH"))}</h1><p class="sub">${esc(t("ovLede"))}</p></div><button class="btn ghost" id="rf" type="button">${esc(t("refresh"))}</button></div><div id="ov"><p class="empty">${esc(t("loading"))}</p></div><div id="fbov"></div><div style="height:20vh"></div></div>`;
  const box = $("#ov"); let alive = true;
  async function load() {
    if (!S.isAdmin || !S.db) { box.innerHTML = `<div class="note">${esc(t("ovOnly"))}</div>`; return; }
    box.innerHTML = `<p class="empty">${esc(t("loading"))}</p>`;
    const slow = setTimeout(() => { if (alive) box.innerHTML = `<p class="empty">${esc(t("slow"))}</p>`; }, 10000);
    let docs = [];
    try { const snap = await S.db.collection("results").limit(500).get(); docs = snap.docs.map((d) => ({ id: d.id, ...d.data() })); }
    catch (e) { clearTimeout(slow); if (alive) box.innerHTML = `<p class="empty">${esc(t("slow"))}</p>`; return; }
    clearTimeout(slow); if (!alive) return;
    if (!docs.length) { box.innerHTML = `<div class="note"><b>${esc(t("ovEmpty"))}</b></div><p class="src">${esc(t("ovShare"))}</p>`; return; }
    const names = S.user ? await S.user.profiles(docs.map((d) => d.id)) : {};
    docs.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
    const pct = (d, id) => { const s = d.stations?.["s" + id]; return s && s.total ? s.best / s.total : null; };
    const allDone = docs.filter((d) => LIVE.every((id) => (pct(d, id) ?? 0) >= PASS)).length;
    const scores = docs.flatMap((d) => LIVE.map((id) => pct(d, id)).filter((v) => v !== null));
    const avg = scores.length ? Math.round((scores.reduce((a, b) => a + b, 0) / scores.length) * 100) + "%" : "–";
    let h = `<div class="kpis"><div class="kpi"><b>${docs.length}</b><span>${esc(t("learners"))}</span></div><div class="kpi"><b>${allDone}</b><span>${esc(t("compl"))}</span></div><div class="kpi"><b>${avg}</b><span>${esc(t("avg"))}</span></div></div>`;
    h += `<div class="tablebox"><table><thead><tr><th>${esc(t("learner"))}</th>${LIVE.map((id) => `<th>${esc(t("stopN"))} ${id}</th>`).join("")}<th>${esc(t("last"))}</th></tr></thead><tbody>`;
    for (const d of docs) {
      h += `<tr><td><span class="who"><img alt="" data-av="${esc(d.id)}"><span data-nm="${esc(d.id)}"></span></span></td>`;
      for (const id of LIVE) { const s = d.stations?.["s" + id]; h += `<td>${s && s.total ? `<span class="pill ${s.best / s.total >= PASS ? "mint" : ""}">${s.best}/${s.total}</span>` : s && s.watched ? `<span class="chip s0">${esc(t("watched"))}</span>` : "–"}</td>`; }
      h += `<td>${d.updatedAt ? new Date(d.updatedAt).toLocaleDateString(LANG === "de" ? "de-DE" : "en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "–"}</td></tr>`;
    }
    h += `</tbody></table></div><h2 style="margin:40px 0 4px">${esc(t("qStats"))}</h2><div class="tablebox"><table><tbody>`;
    for (const id of LIVE) COURSE[id].quiz.forEach((q, n) => {
      const a = docs.map((d) => d.stations?.["s" + id]?.last?.[n]).filter((v) => v === 0 || v === 1);
      const share = a.length ? Math.round((a.reduce((x, y) => x + y, 0) / a.length) * 100) : null;
      h += `<tr><td style="white-space:nowrap">${esc(t("stopN"))} ${id}, ${t("q")} ${n + 1}</td><td>${esc(tr(q.q))}</td><td style="width:140px"><div class="bar"><i style="width:${share ?? 0}%"></i></div></td><td class="num">${share === null ? "–" : share + "%"}</td></tr>`;
    });
    h += `</tbody></table></div><p class="src">${esc(t("ovShare"))}</p>`;
    box.innerHTML = h;
    box.querySelectorAll("[data-nm]").forEach((el) => { const pr = names[el.dataset.nm]; el.textContent = (pr && pr.name) || t("someone"); if (pr && pr.isMe) el.textContent += ` (${t("you")})`; });
    box.querySelectorAll("[data-av]").forEach((el) => { const pr = names[el.dataset.av]; if (pr && pr.avatarUrl) el.src = pr.avatarUrl; else el.remove(); });
  }
  async function loadFb() {
    const fb = $("#fbov"); if (!S.isAdmin || !S.db) { fb.innerHTML = ""; return; }
    let rows = [];
    try { const snap = await S.db.collection("feedback").limit(500).get(); snap.docs.forEach((d) => (d.data().items || []).forEach((it) => rows.push({ uid: d.id, ...it }))); }
    catch (e) { if (alive) fb.innerHTML = `<h2 style="margin:40px 0 4px">${esc(t("fbOv"))}</h2><p class="empty">${esc(t("slow"))}</p>`; return; }
    if (!alive) return;
    rows.sort((x, y) => (y.at || "").localeCompare(x.at || ""));
    let h = `<h2 style="margin:40px 0 4px">${esc(t("fbOv"))} (${rows.length})</h2>`;
    if (!rows.length) { fb.innerHTML = h + `<p class="empty">${esc(t("fbOvEmpty"))}</p>`; return; }
    const names = S.user ? await S.user.profiles([...new Set(rows.map((r) => r.uid))]) : {};
    h += `<div class="tablebox"><table><thead><tr><th>${esc(t("learner"))}</th><th>${esc(t("stopN"))}</th><th>${esc(t("fbCol"))}</th><th>${esc(t("date"))}</th></tr></thead><tbody>`;
    for (const r of rows) {
      const pr = names[r.uid], nm = (pr && pr.name) || t("someone");
      const st0 = STATIONS[r.sid];
      h += `<tr><td style="white-space:nowrap">${esc(nm)}</td><td>${esc(t("stopN"))} ${esc(r.sid)}${st0 ? ": " + esc(tr(st0.t)) : ""}</td><td style="white-space:pre-wrap;min-width:260px">${esc(r.text)}</td><td style="white-space:nowrap">${r.at ? new Date(r.at).toLocaleDateString(LANG === "de" ? "de-DE" : "en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "–"}</td></tr>`;
    }
    fb.innerHTML = h + `</tbody></table></div>`;
  }
  $("#rf").onclick = () => { load(); loadFb(); }; load(); loadFb();
  return () => { alive = false; };
}

/* ----- shell ----- */
function route() {
  if (cleanup) { cleanup(); cleanup = null; }
  const h = (location.hash || "#map").slice(1);
  const m = h.match(/^station-(\d+)$/);
  document.documentElement.lang = LANG;
  $("#course").textContent = t("course");
  $("#nav-map").textContent = t("map"); $("#nav-results").textContent = t("results"); $("#foot").textContent = t("foot");
  document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.l === LANG ? "true" : "false"));
  if (m && STATIONS[+m[1]]) cleanup = renderStation(+m[1]);
  else if (h === "results") cleanup = renderOverview();
  else renderHome();
  window.scrollTo(0, 0);
}
LANG = LS.get("wte.lang") || ((navigator.language || "en").toLowerCase().startsWith("de") ? "de" : "en");
document.querySelectorAll(".lang button").forEach((b) => (b.onclick = () => { LANG = b.dataset.l; LS.set("wte.lang", LANG); route(); }));
window.addEventListener("hashchange", route);
loadLocal();
// The list of recordings is loaded fresh on every visit, so learners never get an outdated one from the browser cache.
const manifestScript = document.createElement("script");
manifestScript.src = "audio/manifest.js?t=" + Date.now();
manifestScript.onload = manifestScript.onerror = () => { route(); initCaps(); };
document.head.append(manifestScript);

