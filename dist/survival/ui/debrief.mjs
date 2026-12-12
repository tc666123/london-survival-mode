// London Survival Mode - post-run debrief (self-contained DOM module, no dependencies).

const STR = {
  en: {
    eyebrow: 'Survival debrief · London', map_eyebrow: 'Night walk · trail reconstruction', skip: 'Skip animation',
    'out.verified': 'Verified safely', 'out.hung_up': 'Hung up', 'out.transferred': 'Money transferred', 'out.leaked_code': 'Code shared', 'out.timeout': 'Time ran out',
    'k.signal': 'Red flag', 'k.pressure': 'Pressure', 'k.leak': 'Leak', 'k.decision': 'Decision', 'k.safe': 'Safe move', 'k.loss': 'Loss',
    first_flag: 'First red flag', 'g.recognition': 'Recognition', 'g.response': 'Response', 'g.loss': 'Loss',
    scores: 'How you did', confidence: 'Confidence vs behaviour', before: 'Before the test', after: 'What actually happened', gap: 'Gap {n} pts',
    timeline: 'What happened', alt_h: 'Another way this could go', replay_alt: 'Replay', help: 'Where to get help', start: 'Start',
    replay: 'Replay from decision', restart: 'Restart', export: 'Export JSON', close: 'Close', exported: 'Run exported as JSON', lost0: '£0 lost', saved: 'saved',
  },
  zh: {
    eyebrow: '生存复盘 · 伦敦', map_eyebrow: '夜行 · 轨迹重现', skip: '跳过动画',
    'out.verified': '安全核实', 'out.hung_up': '已挂断', 'out.transferred': '已转账', 'out.leaked_code': '泄露验证码', 'out.timeout': '超时',
    'k.signal': '红旗信号', 'k.pressure': '施压', 'k.leak': '泄露', 'k.decision': '决定', 'k.safe': '安全之举', 'k.loss': '损失',
    first_flag: '第一个红旗', 'g.recognition': '识别', 'g.response': '应对', 'g.loss': '损失',
    scores: '你的表现', confidence: '自信与行为', before: '测试前', after: '实际表现', gap: '差距 {n} 分',
    timeline: '经过', alt_h: '另一种可能', replay_alt: '重播', help: '在哪里获得帮助', start: '起点',
    replay: '从决定处重玩', restart: '重新开始', export: '导出 JSON', close: '关闭', exported: '已导出 JSON', lost0: '£0 损失', saved: '避免损失',
  },
};
const KIND = {
  signal: { c: '#f6b84d' }, pressure: { c: '#ff8f5e' }, leak: { c: '#ff5d6c' }, decision: { c: '#8fb4ff' }, safe: { c: '#2fd4bb' }, loss: { c: '#ff3b55' },
};
const OUT = { verified: '#2fd4bb', hung_up: '#2fd4bb', transferred: '#ff5d6c', leaked_code: '#ff8f5e', timeout: '#f6b84d' };
const TEAL = '#2fd4bb', AMBER = '#f6b84d', RED = '#ff5d6c';

function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) for (const k of Object.keys(props)) {
    const v = props[k]; if (v == null || v === false) continue;
    if (k === 'class') el.className = v; else if (k === 'style') el.style.cssText = v; else if (k === 'html') el.innerHTML = v;
    else if (k.length > 2 && k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v); else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(2)) { if (kid == null || kid === false) continue; el.append(kid.nodeType ? kid : document.createTextNode(String(kid))); }
  return el;
}
function sv(tag, props) { const el = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k of Object.keys(props || {})) el.setAttribute(k, props[k]); return el; }
function ensureCss() {
  const has = [...document.querySelectorAll('link[rel="stylesheet"]')].some((l) => /debrief\.css(\?|$)/.test(l.getAttribute('href') || ''));
  if (has || document.querySelector('link[data-svd-css]')) return;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.setAttribute('data-svd-css', ''); l.href = new URL('./debrief.css', import.meta.url).href; document.head.append(l);
}
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const mmss = (s) => { s = Math.max(0, Math.floor(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, f) => a + (b - a) * f;
const easeIO = (x) => (x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOutBack = (x) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
const toneHigh = (v) => (v >= 70 ? TEAL : v >= 40 ? AMBER : RED);

/* ---------------------------------------------------------------- scene */
function buildScene(run) {
  const path = (run.path || []).filter((p) => p && isFinite(p.x) && isFinite(p.z));
  const t0 = path.length ? path[0].t || 0 : 0;
  const tEnd = Math.max(path.length ? path[path.length - 1].t || 0 : 0, ...(run.events || []).map((e) => e.t || 0), t0 + 1);
  const posAt = (t) => {
    if (!path.length) return null;
    if (t <= path[0].t) return path[0];
    for (let i = 1; i < path.length; i++) if (path[i].t >= t) { const a = path[i - 1], b = path[i], f = (t - a.t) / Math.max(1e-6, b.t - a.t); return { x: lerp(a.x, b.x, f), z: lerp(a.z, b.z, f) }; }
    return path[path.length - 1];
  };
  const events = (run.events || []).slice().sort((a, b) => (a.t || 0) - (b.t || 0)).map((e, i) => {
    const p = isFinite(e.x) && isFinite(e.z) ? { x: e.x, z: e.z } : posAt(e.t) || { x: 0, z: 0 };
    return Object.assign({}, e, { x: p.x, z: p.z, n: i + 1 });
  });
  let b = run.bounds && isFinite(run.bounds.minX) ? Object.assign({}, run.bounds) : null;
  if (!b) {
    const pts = [...path, ...events]; (run.roads || []).forEach((r) => r.forEach((q) => pts.push({ x: q[0], z: q[1] })));
    if (!pts.length) pts.push({ x: -100, z: -100 }, { x: 100, z: 100 });
    b = { minX: Math.min(...pts.map((p) => p.x)), maxX: Math.max(...pts.map((p) => p.x)), minZ: Math.min(...pts.map((p) => p.z)), maxZ: Math.max(...pts.map((p) => p.z)) };
    // when roads exist keep the framing on the player, not the whole street dataset
    if (path.length) {
      const px = path.map((p) => p.x), pz = path.map((p) => p.z);
      const m = Math.max(40, (Math.max(...px) - Math.min(...px) + Math.max(...pz) - Math.min(...pz)) * .12);
      b = { minX: Math.min(...px) - m, maxX: Math.max(...px) + m, minZ: Math.min(...pz) - m, maxZ: Math.max(...pz) + m };
    }
  }
  let firstIdx = -1;
  if (run.firstFlag && isFinite(run.firstFlag.t)) firstIdx = events.findIndex((e) => e.t === run.firstFlag.t);
  if (firstIdx < 0) firstIdx = events.findIndex((e) => e.kind === 'signal');
  return { path, events, bounds: b, t0, tEnd, firstIdx, roads: run.roads || [], water: run.water || [] };
}
function makeProj(sc, w, h, inset) {
  const ins = Object.assign({ l: 48, r: 48, t: 96, b: 84 }, inset || {});
  const bw = Math.max(1, sc.bounds.maxX - sc.bounds.minX), bh = Math.max(1, sc.bounds.maxZ - sc.bounds.minZ);
  const aw = Math.max(40, w - ins.l - ins.r), ah = Math.max(40, h - ins.t - ins.b);
  const s = Math.min(aw / bw, ah / bh);
  const ox = ins.l + (aw - bw * s) / 2, oy = ins.t + (ah - bh * s) / 2;
  const f = (x, z) => [ox + (x - sc.bounds.minX) * s, oy + (z - sc.bounds.minZ) * s];
  f.s = s; return f;
}

function drawBackdrop(ctx, w, h, sc, proj) {
  const g = ctx.createRadialGradient(w * .45, h * .42, 0, w * .5, h * .5, Math.max(w, h) * .75);
  g.addColorStop(0, '#0e1a33'); g.addColorStop(.6, '#080e1d'); g.addColorStop(1, '#04060d');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  // faint graticule
  ctx.save(); ctx.strokeStyle = 'rgba(120,160,220,.045)'; ctx.lineWidth = 1; ctx.beginPath();
  for (let x = 0; x < w; x += 48) { ctx.moveTo(x + .5, 0); ctx.lineTo(x + .5, h); }
  for (let y = 0; y < h; y += 48) { ctx.moveTo(0, y + .5); ctx.lineTo(w, y + .5); }
  ctx.stroke(); ctx.restore();
  // water
  sc.water.forEach((poly) => {
    if (!poly || poly.length < 3) return;
    ctx.beginPath(); poly.forEach((q, i) => { const [x, y] = proj(q[0], q[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath();
    const wg = ctx.createLinearGradient(0, 0, w, h); wg.addColorStop(0, 'rgba(30,80,140,.34)'); wg.addColorStop(1, 'rgba(20,60,110,.2)');
    ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = 'rgba(110,170,240,.3)'; ctx.lineWidth = 1.2; ctx.stroke();
  });
  // roads
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  [[5, 'rgba(110,150,210,.05)'], [1.6, 'rgba(150,185,235,.2)']].forEach(([lw, col]) => {
    ctx.strokeStyle = col; ctx.lineWidth = lw;
    sc.roads.forEach((r) => { if (!r || r.length < 2) return; ctx.beginPath(); r.forEach((q, i) => { const [x, y] = proj(q[0], q[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); });
  });
  ctx.restore();
}
function drawTrail(ctx, sc, proj, tHead) {
  const p = sc.path; if (p.length < 2) return;
  const span = Math.max(1e-6, sc.tEnd - sc.t0);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts = []; // screen points up to head
  for (let i = 0; i < p.length; i++) {
    if (p[i].t > tHead) { if (i > 0) { const a = p[i - 1], b = p[i], f = (tHead - a.t) / Math.max(1e-6, b.t - a.t); pts.push({ x: lerp(a.x, b.x, f), z: lerp(a.z, b.z, f), t: tHead }); } break; }
    pts.push(p[i]);
  }
  if (pts.length < 2) { ctx.restore(); return; }
  const sp = pts.map((q) => ({ s: proj(q.x, q.z), f: clamp((q.t - sc.t0) / span, 0, 1) }));
  const pass = (lw, alphaMul, wMul) => {
    for (let i = 1; i < sp.length; i++) {
      const f = (sp[i].f + sp[i - 1].f) / 2;
      const r = Math.round(lerp(64, 196, f)), g = Math.round(lerp(120, 252, f)), b = Math.round(lerp(190, 238, f));
      ctx.strokeStyle = `rgba(${r},${g},${b},${(lerp(.3, 1, f) * alphaMul).toFixed(3)})`;
      ctx.lineWidth = lw * lerp(.7, 1.25, f) * wMul;
      ctx.beginPath(); ctx.moveTo(sp[i - 1].s[0], sp[i - 1].s[1]); ctx.lineTo(sp[i].s[0], sp[i].s[1]); ctx.stroke();
    }
  };
  ctx.globalCompositeOperation = 'lighter';
  pass(14, .05, 1); pass(8, .1, 1); pass(4.5, .22, 1);
  ctx.globalCompositeOperation = 'source-over';
  pass(2.4, 1, 1);
  ctx.restore();
}
function drawStart(ctx, sc, proj, label) {
  if (!sc.path.length) return;
  const [x, y] = proj(sc.path[0].x, sc.path[0].z);
  ctx.save(); ctx.strokeStyle = 'rgba(200,225,255,.7)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.stroke();
  ctx.fillStyle = 'rgba(200,225,255,.9)'; ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
  ctx.font = '600 11px -apple-system,"Segoe UI",Roboto,"PingFang SC","Noto Sans CJK SC",sans-serif'; ctx.fillStyle = 'rgba(200,225,255,.6)'; ctx.textBaseline = 'middle';
  ctx.textAlign = 'right'; ctx.fillText(String(label || '').toUpperCase(), x - 12, y); ctx.restore();
}
function drawHead(ctx, sc, proj, tHead) {
  const p = sc.path; if (!p.length) return;
  let i = p.findIndex((q) => q.t >= tHead); if (i < 1) i = Math.max(1, Math.min(1, p.length - 1));
  const a = p[i - 1] || p[0], b = p[i] || p[0], f = clamp((tHead - a.t) / Math.max(1e-6, b.t - a.t), 0, 1);
  const [x, y] = proj(lerp(a.x, b.x, f), lerp(a.z, b.z, f));
  const g = ctx.createRadialGradient(x, y, 0, x, y, 22); g.addColorStop(0, 'rgba(220,255,250,.95)'); g.addColorStop(.25, 'rgba(120,235,220,.5)'); g.addColorStop(1, 'rgba(47,212,187,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill();
}
function drawPins(ctx, sc, proj, st) {
  const now = st.now || 0;
  sc.events.forEach((e, i) => {
    if (e.t > st.tHead + 1e-6) return;
    const seen = st.seen[i] == null ? (st.seen[i] = now) : st.seen[i];
    const k = st.instant ? 1 : clamp((now - seen) / 450, 0, 1);
    const sc_ = k >= 1 ? 1 : easeOutBack(k);
    const [x, y] = proj(e.x, e.z);
    const col = (KIND[e.kind] || KIND.decision).c;
    const focus = st.focus === i, hover = st.hover === i;
    const r = (focus ? 14 : hover ? 13 : 11) * sc_;
    const pulse = (i === sc.firstIdx || e.kind === 'leak' || e.kind === 'loss' || focus);
    if (pulse) {
      const per = 2200; const ph = st.still ? .35 : ((now + i * 400) % per) / per;
      ctx.beginPath(); ctx.arc(x, y, 11 + ph * 26, 0, 7); ctx.strokeStyle = col; ctx.globalAlpha = (1 - ph) * (focus ? .8 : .55); ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1;
    }
    const gl = ctx.createRadialGradient(x, y, r * .5, x, y, r * 2.6); gl.addColorStop(0, col + '66'); gl.addColorStop(1, col + '00');
    ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#0a1020'; ctx.fill(); ctx.lineWidth = focus ? 3 : 2.2; ctx.strokeStyle = col; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.round(12 * sc_)}px -apple-system,"Segoe UI",Roboto,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(e.n), x, y + .5); ctx.textAlign = 'left';
  });
}

function setupCanvas(canvas, w, h) {
  const dpr = Math.min(2, (typeof devicePixelRatio === 'number' && devicePixelRatio) || 1);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return ctx;
}

export function drawMapPreview(canvas, run, o = {}) {
  run = run || {};
  const sc = buildScene(run);
  const w = o.width || canvas.clientWidth || canvas.width || 480, hh = o.height || canvas.clientHeight || canvas.height || 320;
  const ctx = setupCanvas(canvas, w, hh);
  const proj = makeProj(sc, w, hh, o.inset || { l: 24, r: 24, t: 24, b: 24 });
  drawBackdrop(ctx, w, hh, sc, proj); drawTrail(ctx, sc, proj, sc.tEnd); drawStart(ctx, sc, proj, '');
  if (o.pins !== false) drawPins(ctx, sc, proj, { tHead: sc.tEnd, seen: [], instant: true, still: true, now: 0, focus: -1, hover: -1 });
  return { scene: sc, project: proj };
}

/* ------------------------------------------------------------------ UI */
const IC = {
  flag: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
};

export function showDebrief(opts = {}) {
  ensureCss();
  let lang = opts.lang === 'zh' ? 'zh' : 'en';
  const run = opts.run || {};
  const mount = opts.mount || document.body;
  const t = (k, v) => { let s = (STR[lang] && STR[lang][k]) ?? STR.en[k] ?? k; if (v) for (const x of Object.keys(v)) s = s.replace('{' + x + '}', v[x]); return s; };
  const sc = buildScene(run);
  const root = h('div', { class: 'svd-root', role: 'dialog', 'aria-label': run.title || 'Debrief', lang: lang === 'zh' ? 'zh-CN' : 'en-GB' });
  const canvas = h('canvas', { 'aria-label': 'Route map' });
  const tip = h('div', { class: 'svd-tip', role: 'presentation' });
  const maphd = h('div', { class: 'svd-maphd' });
  const legend = h('div', { class: 'svd-legend' });
  const clockEl = h('span', { class: 'svd-clock' }, '00:00');
  const skipBtn = h('button', { class: 'svd-skip', onclick: () => skip() });
  const barFill = h('b'); const bar = h('div', { class: 'svd-bar' }, barFill);
  const map = h('div', { class: 'svd-map' }, canvas, maphd, legend, h('div', { class: 'svd-mapctl' }, clockEl, skipBtn), bar, tip, h('div', { class: 'svd-map-edge' }));
  const side = h('div', { class: 'svd-side' });
  const toast = h('div', { class: 'svd-toast', role: 'status' });
  root.append(map, side, toast);
  mount.append(root);

  const st = { tHead: sc.t0, seen: [], instant: false, still: false, now: 0, focus: -1, hover: -1 };
  let W = 0, H = 0, ctx = null, proj = null, base = null, baseCtx = null, raf = 0, animStart = 0, progress = 0, alive = true, timers = [];
  const ANIM = 4200;
  const rm = reduced();
  const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

  function layout() {
    const r = map.getBoundingClientRect(); W = Math.max(200, Math.round(r.width)); H = Math.max(200, Math.round(r.height));
    ctx = setupCanvas(canvas, W, H);
    const narrow = W < 520;
    proj = makeProj(sc, W, H, narrow ? { l: 28, r: 28, t: 80, b: 72 } : { l: 56, r: 56, t: 104, b: 92 });
    base = document.createElement('canvas'); baseCtx = setupCanvas(base, W, H);
    drawBackdrop(baseCtx, W, H, sc, proj);
    base._trailDone = false;
  }
  function ensureTrailCache() {
    if (base._trailDone) return;
    drawTrail(baseCtx, sc, proj, sc.tEnd); drawStart(baseCtx, sc, proj, t('start')); base._trailDone = true;
  }
  function render(now) {
    if (!ctx) return;
    st.now = now;
    const dpr = Math.min(2, devicePixelRatio || 1);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (progress >= 1) {
      ensureTrailCache(); ctx.drawImage(base, 0, 0);
    } else {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // backdrop from cache (before trail drawn)
      if (base._trailDone) { drawBackdrop(ctx, W, H, sc, proj); } else ctx.drawImage(base, 0, 0, W, H);
      drawTrail(ctx, sc, proj, st.tHead); drawStart(ctx, sc, proj, t('start')); drawHead(ctx, sc, proj, st.tHead);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawPins(ctx, sc, proj, st);
  }
  function frame(ts) {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    if (!animStart) animStart = ts;
    if (progress < 1) {
      progress = clamp((ts - animStart) / ANIM, 0, 1);
      st.tHead = lerp(sc.t0, sc.tEnd, easeIO(progress));
      if (progress >= 1) { st.tHead = sc.tEnd + 1; finishAnim(); }
      clockEl.textContent = mmss(Math.min(st.tHead, sc.tEnd) - sc.t0) + ' / ' + mmss(sc.tEnd - sc.t0);
      barFill.style.width = (easeIO(progress) * 100).toFixed(1) + '%';
    }
    render(ts);
  }
  function finishAnim() { skipBtn.classList.add('gone'); clockEl.textContent = mmss(sc.tEnd - sc.t0) + ' / ' + mmss(sc.tEnd - sc.t0); barFill.style.width = '100%'; }
  function skip() { if (progress >= 1) return; progress = 1; st.tHead = sc.tEnd + 1; st.instant = true; finishAnim(); render(performance.now()); later(() => { st.instant = false; }, 50); }

  /* pins: hover / click */
  function pinAt(mx, my) {
    let best = -1, bd = 20;
    sc.events.forEach((e, i) => { if (e.t > st.tHead) return; const [x, y] = proj(e.x, e.z); const d = Math.hypot(x - mx, y - my); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  canvas.addEventListener('mousemove', (ev) => {
    const r = canvas.getBoundingClientRect(); const i = pinAt(ev.clientX - r.left, ev.clientY - r.top);
    st.hover = i; canvas.style.cursor = i >= 0 ? 'pointer' : '';
    if (i >= 0) { const e = sc.events[i]; tip.replaceChildren(h('small', null, t('k.' + e.kind)), h('b', null, e.label || ''), e.detail || ''); const [x, y] = proj(e.x, e.z); tip.style.left = clamp(x + 18, 8, r.width - 270) + 'px'; tip.style.top = clamp(y - 24, 8, r.height - 110) + 'px'; tip.classList.add('on'); } else tip.classList.remove('on');
  });
  canvas.addEventListener('mouseleave', () => { st.hover = -1; tip.classList.remove('on'); });
  canvas.addEventListener('click', (ev) => { const r = canvas.getBoundingClientRect(); const i = pinAt(ev.clientX - r.left, ev.clientY - r.top); if (i >= 0) focusEvent(i, true); });

  function focusEvent(i, scrollList) {
    st.focus = i;
    side.querySelectorAll('.svd-ti').forEach((b) => b.classList.toggle('act', Number(b.dataset.i) === i));
    if (scrollList) { const b = side.querySelector(`.svd-ti[data-i="${i}"]`); b && b.scrollIntoView({ block: 'center', behavior: rm ? 'auto' : 'smooth' }); }
    if (progress >= 1 && !alive) render(performance.now());
  }

  /* sections */
  let altTimers = [];
  function buildMapOverlay() {
    maphd.replaceChildren(h('div', { class: 'svd-eyebrow' }, t('map_eyebrow')), h('div', { class: 'svd-maptitle' }, run.title || ''));
    skipBtn.textContent = t('skip');
    const kinds = [...new Set(sc.events.map((e) => e.kind))];
    legend.replaceChildren(...kinds.map((k) => h('span', { style: `--c:${(KIND[k] || KIND.decision).c}` }, h('i'), t('k.' + k))));
  }
  function countUp(el, to, instant) {
    if (instant || rm) { el.textContent = String(Math.round(to)); return; }
    const t0 = performance.now(), d = 1400;
    const step = (ts) => { if (!alive) return; const f = clamp((ts - t0) / d, 0, 1); el.textContent = String(Math.round(to * (1 - Math.pow(1 - f, 3)))); if (f < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function gauge(key, data, instant) {
    const v = clamp(Number(data && data.value) || 0, 0, 100);
    const col = key === 'loss' ? (v <= 0 ? TEAL : v >= 50 ? RED : AMBER) : toneHigh(v);
    const C = 2 * Math.PI * 40, A = C * .75;
    const arc = sv('circle', { class: 'arc', cx: 50, cy: 50, r: 40, transform: 'rotate(135 50 50)', stroke: col, 'stroke-dasharray': `${instant || rm ? A * v / 100 : 0} ${C}` });
    const val = sv('text', { class: 'val', x: 50, y: 56, 'text-anchor': 'middle' }); val.textContent = String(instant || rm ? Math.round(v) : 0);
    const svg = sv('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' });
    const trk = sv('circle', { class: 'trk', cx: 50, cy: 50, r: 40, transform: 'rotate(135 50 50)', 'stroke-dasharray': `${A} ${C}` });
    svg.append(trk, arc, val);
    if (!(instant || rm)) later(() => { arc.setAttribute('stroke-dasharray', `${A * v / 100} ${C}`); countUp(val, v, false); }, 500);
    return h('div', { class: 'svd-g', style: `--gc:${col}`, role: 'img', 'aria-label': `${t('g.' + key)} ${Math.round(v)}` }, svg,
      h('div', { class: 'txt', style: 'display:flex;flex-direction:column;align-items:inherit' }, h('div', { class: 'nm' }, t('g.' + key)), h('div', { class: 'lb' }, (data && data.label) || ''), data && data.sub ? h('div', { class: 'sb' }, data.sub) : null));
  }
  function buildSide(instant) {
    altTimers.forEach(clearTimeout); altTimers = [];
    const oc = OUT[run.outcome] || AMBER; let i = 0; const rise = (el) => { el.classList.add('svd-rise'); if (!instant) el.style.setProperty('--i', i++); else el.style.animation = 'none'; return el; };
    const parts = [];
    // header
    const hd = h('header', null,
      h('div', { style: 'display:flex;align-items:center;gap:12px;flex-wrap:wrap' }, h('span', { class: 'svd-chip', style: `--c:${oc}` }, t('out.' + run.outcome)), h('span', { class: 'svd-eyebrow' }, t('eyebrow'))),
      h('h1', { class: 'svd-title' }, run.title || ''),
      run.firstFlag ? h('div', { class: 'svd-flag' }, h('span', { html: IC.flag }), h('span', null, h('b', null, t('first_flag') + ' · ' + mmss(run.firstFlag.t)), ' — ', run.firstFlag.label || '')) : null);
    parts.push(rise(hd));
    // gauges
    if (run.scores) parts.push(rise(h('section', null, h('h2', { class: 'svd-h' }, t('scores')), h('div', { class: 'svd-gauges' }, ['recognition', 'response', 'loss'].filter((k) => run.scores[k]).map((k) => gauge(k, run.scores[k], instant))))));
    // confidence
    if (run.confidence) {
      const c = run.confidence, b = clamp(c.before, 0, 100), a = clamp(c.after, 0, 100), gap = Math.round(a - b);
      const row = (lb, v, col) => { const fill = h('i', { style: `--bc:${col}` }); if (instant || rm) fill.style.width = v + '%'; else later(() => { fill.style.width = v + '%'; }, 450); return h('div', { class: 'svd-bar-row' }, h('span', { class: 'lb' }, lb), h('span', { class: 'n' }, Math.round(v)), h('div', { class: 'svd-track' }, fill)); };
      parts.push(rise(h('section', null, h('h2', { class: 'svd-h' }, t('confidence')), h('div', { class: 'svd-conf' },
        row(t('before'), b, '#8fb4ff'), row(t('after'), a, toneHigh(a)),
        h('div', { class: 'svd-gap' }, h('span', { class: 'd' }, t('gap', { n: (gap > 0 ? '+' : '−') + Math.abs(gap) })), h('span', null, c.label || ''))))));
    }
    // timeline
    if (sc.events.length) parts.push(rise(h('section', null, h('h2', { class: 'svd-h' }, t('timeline')),
      h('ol', { class: 'svd-tl' }, sc.events.map((e, idx) => {
        const col = (KIND[e.kind] || KIND.decision).c;
        return h('li', null, h('button', { class: 'svd-ti' + (idx === sc.firstIdx ? ' first' : ''), 'data-i': idx, style: `--c:${col}`, onclick: () => focusEvent(idx, false), onmouseenter: () => { st.hover = idx; }, onmouseleave: () => { st.hover = -1; } },
          h('span', { class: 'pin' }, e.n),
          h('span', null, h('span', { class: 'meta' }, t('k.' + e.kind), h('em', null, mmss(e.t))), h('div', { class: 'lb' }, e.label || ''), e.detail ? h('div', { class: 'dt' }, e.detail) : null)));
      })))));
    // alternative
    if (run.alternative) {
      const alt = run.alternative;
      const steps = (alt.steps || []).slice(0, 3).map((s, n) => h('li', null, h('span', { class: 'n' }, n + 1), h('span', { class: 'tx' }, s)));
      const result = h('div', { class: 'svd-result' }, h('b', null, t('lost0')), h('span', null, alt.savedAmount ? alt.savedAmount + ' ' + t('saved') : ''));
      const bar = h('div', { class: 'svd-altbar' }, h('i'));
      const sec = h('section', { class: 'svd-alt' }, h('h2', { class: 'svd-h', style: 'margin-bottom:12px' }, t('alt_h')), h('h3', null, alt.title || ''), h('ol', { class: 'svd-steps' }, steps), result, bar);
      const play = () => {
        altTimers.forEach(clearTimeout); altTimers = [];
        const lis = [...sec.querySelectorAll('.svd-steps li')]; lis.forEach((l) => l.classList.remove('on')); result.classList.remove('on'); bar.classList.remove('go'); void bar.offsetWidth;
        if (rm) { lis.forEach((l) => l.classList.add('on')); result.classList.add('on'); return; }
        bar.classList.add('go');
        lis.forEach((l, n) => altTimers.push(setTimeout(() => l.classList.add('on'), 400 + n * 3000)));
        altTimers.push(setTimeout(() => result.classList.add('on'), 9300));
      };
      sec.append(h('button', { class: 'svd-replay', onclick: play }, t('replay_alt')));
      let started = false; const go = () => { if (started) return; started = true; play(); };
      if (instant) { started = true; sec.querySelectorAll('.svd-steps li').forEach((l) => l.classList.add('on')); result.classList.add('on'); }
      else if ('IntersectionObserver' in window) { const io = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { io.disconnect(); go(); } }, { root: side, threshold: .55 }); io.observe(sec); timers.push({ io }); }
      else later(go, 1200);
      parts.push(rise(sec));
    }
    // help
    if (run.help && run.help.length) parts.push(rise(h('section', null, h('h2', { class: 'svd-h' }, t('help')),
      h('div', { class: 'svd-help' }, run.help.map((c) => h('div', { class: 'svd-hc' }, h('div', { class: 'top' }, h('b', null, c.name), h('span', { class: 'how' }, c.how)), c.detail ? h('p', null, c.detail) : null))))));
    if (run.note) parts.push(rise(h('div', { class: 'svd-note' }, run.note)));
    const dismiss = (fn) => () => { try { fn && fn(); } finally { destroy(); } };
    parts.push(rise(h('div', { class: 'svd-actions' },
      h('button', { class: 'svd-btn pri', onclick: dismiss(opts.onReplay) }, t('replay')),
      h('button', { class: 'svd-btn', onclick: dismiss(opts.onRestart) }, t('restart')),
      h('button', { class: 'svd-btn', onclick: doExport }, t('export')),
      h('button', { class: 'svd-btn ghost', style: 'grid-column:1/-1', onclick: dismiss(opts.onClose) }, t('close')))));
    side.replaceChildren(h('div', { class: 'svd-pad' }, parts));
  }
  function doExport() {
    let txt; try { txt = opts.onExport ? opts.onExport() : null; } catch (e) { txt = null; }
    if (typeof txt !== 'string') txt = JSON.stringify(run, null, 2);
    try {
      const a = h('a', { href: URL.createObjectURL(new Blob([txt], { type: 'application/json' })), download: 'survival-run.json' });
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch (e) { /* ignore */ }
    toast.textContent = t('exported'); toast.classList.add('on'); later(() => toast.classList.remove('on'), 2200);
  }

  function destroy() {
    if (!alive) return; alive = false; cancelAnimationFrame(raf); ro && ro.disconnect();
    timers.forEach((x) => (typeof x === 'object' ? x.io && x.io.disconnect() : clearTimeout(x))); altTimers.forEach(clearTimeout);
    document.removeEventListener('keydown', onKey); root.remove();
  }
  const onKey = (e) => { if (e.key === 'Escape' && alive) { if (progress < 1) skip(); } };
  document.addEventListener('keydown', onKey);

  buildMapOverlay(); buildSide(false);
  layout();
  let ro = null;
  if ('ResizeObserver' in window) { let lastW = 0, lastH = 0; ro = new ResizeObserver(() => { const r = map.getBoundingClientRect(); if (Math.abs(r.width - lastW) > 1 || Math.abs(r.height - lastH) > 1) { lastW = r.width; lastH = r.height; layout(); if (progress >= 1) render(performance.now()); } }); ro.observe(map); }
  if (rm) { progress = 1; st.tHead = sc.tEnd + 1; st.instant = true; st.still = true; finishAnim(); render(0); }
  else raf = requestAnimationFrame(frame);

  return {
    el: root, destroy, skip,
    replayTrail() { progress = 0; animStart = 0; st.seen = []; st.instant = false; st.tHead = sc.t0; skipBtn.classList.remove('gone'); if (base) base._trailDone = false; layout(); },
    focusEvent: (i) => focusEvent(i, true),
    setLang(l) { lang = l === 'zh' ? 'zh' : 'en'; root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en-GB'); buildMapOverlay(); buildSide(true); },
  };
}
