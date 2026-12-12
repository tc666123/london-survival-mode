// London Survival Mode - in-game phone UI (self-contained DOM module, no dependencies).
// Northbridge Bank is fictional. Real organisations only ever appear as help cards elsewhere.

const STR = {
  en: {
    'app.Messages': 'Messages', 'app.Phone': 'Phone', 'app.Bank': 'Bank', 'app.Maps': 'Maps',
    'now': 'now', 'back': 'Back', 'done': 'Done',
    'home.wx.loc': 'London', 'home.wx.desc': 'Heavy rain, 7°',
    'msg.title': 'Messages', 'msg.empty': 'No messages yet.', 'msg.composer': 'Text Message', 'msg.unread': 'unread',
    'call.mobile': 'mobile', 'call.unknown': 'unknown number', 'call.incoming': 'incoming call',
    'call.decline': 'Decline', 'call.answer': 'Accept', 'call.hangup': 'Hang up',
    'call.captions': 'Live captions', 'call.ended': 'Call ended', 'call.you_ended': 'You ended the call',
    'phone.recents': 'Recents', 'phone.none': 'No recent calls.',
    'maps.search': 'Search Maps', 'maps.offline': 'Search is unavailable in this simulation.',
    'bank.name': 'Northbridge', 'bank.current': 'Current account', 'bank.pay': 'Pay or transfer', 'bank.recent': 'Recent activity',
    'bank.tx1': 'Campus Café', 'bank.tx1s': 'Card payment', 'bank.tx2': 'Student rail pass', 'bank.tx2s': 'Online', 'bank.tx3': 'Part-time wages', 'bank.tx3s': 'Faster payment',
    'bank.form.title': 'Pay or transfer', 'bank.f.payee': 'PAYEE NAME', 'bank.f.sort': 'SORT CODE', 'bank.f.acc': 'ACCOUNT NUMBER', 'bank.f.amt': 'AMOUNT', 'bank.f.ref': 'REFERENCE (OPTIONAL)',
    'bank.f.continue': 'Continue', 'bank.f.cancel': 'Cancel', 'bank.avail': 'Available: {bal}',
    'bank.e.payee': 'Enter the payee’s name.', 'bank.e.sort': 'Sort codes have 6 digits.', 'bank.e.acc': 'Account numbers have 6 to 8 digits.', 'bank.e.amt': 'Enter an amount above zero.', 'bank.e.bal': 'That is more than your available balance.',
    'cop.title': 'Check the payee', 'cop.no.h': 'The name doesn’t match', 'cop.no.p': 'The name you entered doesn’t match the account holder’s name for these details. You may be paying someone you don’t know.',
    'cop.close.h': 'The name is a close match', 'cop.close.p': 'The name is similar, but not exact. Check the details with the person you’re paying before you continue.',
    'cop.ok.h': 'The name matches', 'cop.ok.p': 'The name you entered matches the account holder.',
    'cop.you': 'You entered', 'cop.holder': 'Account holder', 'cop.hidden': 'Not shown, for their privacy', 'cop.cancel': 'Cancel payment', 'cop.continue': 'Continue anyway', 'cop.continue_ok': 'Continue', 'cop.cancel_ok': 'Cancel',
    'warn.title': 'Security check', 'warn.h': 'Stop. Could this be a scam?', 'warn.cancel': 'Cancel payment', 'warn.continue': 'I understand the risk, continue', 'warn.from': 'Northbridge security',
    'otp.title': 'Confirm it’s you', 'otp.hint': 'Enter the one-time code we sent you.', 'otp.confirm': 'Confirm', 'otp.cancel': 'Cancel', 'otp.del': 'Delete',
    'res.ok.h': 'Payment sent', 'res.fail.h': 'Payment unsuccessful', 'res.after': 'Balance after payment', 'res.amt': 'Amount',
    'lock.h': 'Account locked', 'lock.p': 'Your account has been locked.',
  },
  zh: {
    'app.Messages': '信息', 'app.Phone': '电话', 'app.Bank': '银行', 'app.Maps': '地图',
    'now': '现在', 'back': '返回', 'done': '完成',
    'home.wx.loc': '伦敦', 'home.wx.desc': '大雨，7°',
    'msg.title': '信息', 'msg.empty': '暂无信息。', 'msg.composer': '文本信息', 'msg.unread': '未读',
    'call.mobile': '手机', 'call.unknown': '未知号码', 'call.incoming': '来电',
    'call.decline': '拒接', 'call.answer': '接听', 'call.hangup': '挂断',
    'call.captions': '实时字幕', 'call.ended': '通话结束', 'call.you_ended': '你挂断了电话',
    'phone.recents': '最近通话', 'phone.none': '暂无通话记录。',
    'maps.search': '搜索地图', 'maps.offline': '模拟环境中无法搜索。',
    'bank.name': 'Northbridge', 'bank.current': '活期账户', 'bank.pay': '付款或转账', 'bank.recent': '最近交易',
    'bank.tx1': '校园咖啡馆', 'bank.tx1s': '刷卡支付', 'bank.tx2': '学生铁路卡', 'bank.tx2s': '线上', 'bank.tx3': '兼职工资', 'bank.tx3s': '快捷转账',
    'bank.form.title': '付款或转账', 'bank.f.payee': '收款人姓名', 'bank.f.sort': '分行代码', 'bank.f.acc': '账户号码', 'bank.f.amt': '金额', 'bank.f.ref': '附言（可选）',
    'bank.f.continue': '继续', 'bank.f.cancel': '取消', 'bank.avail': '可用余额：{bal}',
    'bank.e.payee': '请输入收款人姓名。', 'bank.e.sort': '分行代码为 6 位数字。', 'bank.e.acc': '账户号码为 6 至 8 位数字。', 'bank.e.amt': '请输入大于零的金额。', 'bank.e.bal': '超过了可用余额。',
    'cop.title': '核对收款人', 'cop.no.h': '姓名不匹配', 'cop.no.p': '你输入的姓名与该账户持有人的姓名不符。你可能正在向一个不认识的人付款。',
    'cop.close.h': '姓名接近匹配', 'cop.close.p': '姓名相似但不完全一致。继续之前，请先向收款人核实信息。',
    'cop.ok.h': '姓名匹配', 'cop.ok.p': '你输入的姓名与账户持有人一致。',
    'cop.you': '你输入的', 'cop.holder': '账户持有人', 'cop.hidden': '为保护对方隐私而不显示', 'cop.cancel': '取消付款', 'cop.continue': '仍然继续', 'cop.continue_ok': '继续', 'cop.cancel_ok': '取消',
    'warn.title': '安全检查', 'warn.h': '请停下。这可能是诈骗吗？', 'warn.cancel': '取消付款', 'warn.continue': '我明白风险，继续', 'warn.from': 'Northbridge 安全中心',
    'otp.title': '确认是你本人', 'otp.hint': '请输入我们发给你的一次性验证码。', 'otp.confirm': '确认', 'otp.cancel': '取消', 'otp.del': '删除',
    'res.ok.h': '付款已发出', 'res.fail.h': '付款未成功', 'res.after': '付款后余额', 'res.amt': '金额',
    'lock.h': '账户已锁定', 'lock.p': '你的账户已被锁定。',
  },
};

const ICON = {
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  msg: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3.5c-4.7 0-8.5 3-8.5 6.8 0 2.1 1.2 4 3.1 5.2-.1 1.3-.6 2.6-1.6 3.6a.4.4 0 0 0 .3.7c2-.2 3.6-1 4.6-1.8.7.2 1.4.2 2.1.2 4.7 0 8.5-3 8.5-6.8S16.700 3.500 12 3.500z"/></svg>',
  tel: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2.500 18.500h19"/><path d="M4.500 18.500c0-5.200 3.300-9 7.500-9s7.500 3.800 7.500 9"/><path d="M8.500 18.500c0-3.100 1.600-5.300 3.500-5.300s3.500 2.200 3.500 5.300" stroke="#2fd4bb"/><path d="M12 5.500v4"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 2C8.100 2 5 5.100 5 9c0 5.300 7 13 7 13s7-7.700 7-13c0-3.900-3.100-7-7-7zm0 9.500A2.500 2.500 0 1 1 12 6.500a2.500 2.500 0 0 1 0 5z"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="rgba(255,255,255,.85)"><path d="M12 12a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zm0 2c-4.400 0-8 2.200-8 5v1.500h16V19c0-2.800-3.600-5-8-5z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="svp-draw"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>',
  cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" class="svp-draw"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.200L2.500 19.500h19L12 3.200z"/><path d="M12 10v4.200M12 17.200v.1"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7.500 2.800v5.700c0 4.800-3.200 8-7.500 9.500-4.300-1.500-7.500-4.700-7.500-9.500V5.800L12 3z"/><path d="M12 8.500v4M12 15.500v.1"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.500" width="14" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500M12 14.500v2.500"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 5H9l-6.500 7L9 19h12V5z"/><path d="M12.500 9.500l5 5M17.500 9.500l-5 5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  bolt: '<svg class="svp-bolt" width="7" height="12" viewBox="0 0 7 12" fill="#30d158"><path d="M4.500 0L0 7h3l-.8 5L7 4.800H4L4.500 0z"/></svg>',
  signal: '<svg width="17" height="11" viewBox="0 0 17 11" fill="#fff"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.500" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.500" width="3" height="8.500" rx="1"/><rect x="13.500" y="0" width="3" height="11" rx="1"/></svg>',
};

const AVATAR_GRADS = [['#7b8cff', '#4553d6'], ['#ff9a6a', '#e0553a'], ['#5fd3c4', '#1f8f87'], ['#c58bff', '#7f45d6'], ['#ffc65c', '#dd8a1c'], ['#6ec6ff', '#2c7fd1']];

function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  if (props) {
    for (const k of Object.keys(props)) {
      const v = props[k];
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.length > 2 && k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
  }
  for (const kid of kids.flat(2)) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

function ensureCss() {
  if (typeof document === 'undefined') return;
  const has = [...document.querySelectorAll('link[rel="stylesheet"]')].some((l) => /phone\.css(\?|$)/.test(l.getAttribute('href') || ''));
  if (has || document.querySelector('link[data-svp-css]')) return;
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.setAttribute('data-svp-css', ''); l.href = new URL('./phone.css', import.meta.url).href;
  document.head.append(l);
}

const hash = (s) => { let x = 0; for (const c of String(s)) x = (x * 31 + c.codePointAt(0)) >>> 0; return x; };
const initials = (n) => { const w = String(n || '?').trim().split(/\s+/).filter(Boolean); return ((w[0] || '?')[0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase(); };
const mmss = (s) => { s = Math.max(0, Math.floor(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (n, cur) => { const v = Number(n); if (!isFinite(v)) return cur + '0.00'; return cur + v.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };

export function createPhone(opts = {}) {
  ensureCss();
  let lang = opts.lang === 'zh' ? 'zh' : 'en';
  const mount = opts.mount || document.body;
  const t = (k, vars) => { let s = (STR[lang] && STR[lang][k]) ?? STR.en[k] ?? k; if (vars) for (const v of Object.keys(vars)) s = s.replace('{' + v + '}', vars[v]); return s; };

  let listener = null, appHandler = null, destroyed = false;
  let raised = false, full = false;
  let clock = (() => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); })();
  let battery = { pct: 78, charging: false };
  const badges = { Messages: 0, Phone: 0, Bank: 0, Maps: 0 };
  let threadsStore = [];
  let bankOpts = null;
  const recents = [];
  let cur = null;               // current view record {kind, el, onCancel, rerender, cleanup, canHome}
  let ringTimer = null, audio = null;
  const timers = new Set();
  const later = (fn, ms) => { const id = setTimeout(() => { timers.delete(id); fn(); }, ms); timers.add(id); return id; };
  const emit = (name, payload) => { try { listener && listener(name, payload || {}); } catch (e) { /* telemetry must never break the UI */ } };

  /* ---------- skeleton ---------- */
  const root = h('div', { id: 'sv-phone', lang: lang === 'zh' ? 'zh-CN' : 'en-GB' });
  const bannerBox = h('div', { class: 'svp-banners', 'aria-live': 'polite' });
  const body = h('div', { class: 'svp-body', role: 'dialog', 'aria-label': 'Phone', 'aria-hidden': 'true' });
  const frame = h('div', { class: 'svp-frame' });
  const screen = h('div', { class: 'svp-screen' });
  const wall = h('div', { class: 'svp-wall' });
  const views = h('div', { class: 'svp-views' });
  const timeEl = h('span', { class: 'svp-time' }, clock);
  const netEl = h('span', { class: 'svp-net' }, '5G');
  const pctEl = h('span', { class: 'svp-pct' }, '78%');
  const fillEl = h('div', { class: 'fill' });
  const battEl = h('div', { class: 'svp-batt' }, pctEl, h('span', { style: 'width:4px' }), h('span', { html: ICON.bolt }), h('div', { class: 'shell' }, fillEl));
  const statusEl = h('div', { class: 'svp-status' }, timeEl, h('div', { class: 'svp-right' }, h('span', { html: ICON.signal }), netEl, battEl));
  const island = h('div', { class: 'svp-island' });
  const homebar = h('div', { class: 'svp-homebar', onclick: () => { if (cur && cur.canHome) { emit('open_app', { app: 'Home' }); showHome(); } } });
  screen.append(wall, views, statusEl, island, homebar, h('div', { class: 'svp-sheen' }));
  frame.append(screen);
  body.append(frame, ...['r', 'l1', 'l2', 'l3'].map((c) => h('i', { class: 'svp-btn-side ' + c })));
  root.append(body, bannerBox);
  mount.append(root);

  // wallpaper: night rain + bokeh
  (() => {
    const cols = ['255,176,96', '255,206,140', '255,92,88', '90,220,205', '150,190,255', '255,240,210'];
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 18; i++) {
      const s = 14 + rnd() * 40, c = cols[Math.floor(rnd() * cols.length)];
      const b = h('i', { class: 'bk', style: `left:${rnd() * 100}%;top:${38 + rnd() * 60}%;width:${s}px;height:${s}px;--o:${(.25 + rnd() * .4).toFixed(2)};--dx:${(rnd() * 24 - 12).toFixed(0)}px;--dy:${(rnd() * -24).toFixed(0)}px;animation-duration:${(10 + rnd() * 10).toFixed(1)}s;animation-delay:-${(rnd() * 10).toFixed(1)}s;background:radial-gradient(circle,rgba(${c},.55) 0,rgba(${c},.38) 58%,rgba(${c},.7) 64%,rgba(${c},0) 72%);filter:blur(${(rnd() * 2).toFixed(1)}px)` });
      wall.append(b);
    }
    wall.append(h('div', { class: 'rain a' }), h('div', { class: 'rain b' }), h('div', { class: 'vig' }));
  })();

  /* ---------- status ---------- */
  function paintBattery() {
    const p = Math.max(0, Math.min(100, Math.round(battery.pct)));
    pctEl.textContent = p + '%';
    fillEl.style.width = Math.max(6, p) + '%';
    battEl.classList.toggle('low', p <= 20 && !battery.charging);
    battEl.classList.toggle('chg', !!battery.charging);
    battEl.setAttribute('aria-label', 'Battery ' + p + '%');
  }
  paintBattery();
  const clockEls = new Set();
  function setClock(s) { clock = String(s); timeEl.textContent = clock; clockEls.forEach((e) => { if (e.isConnected) e.textContent = clock; }); }
  function setBattery(pct, o = {}) { battery = { pct: Number(pct), charging: !!o.charging }; paintBattery(); }

  /* ---------- view management ---------- */
  function setView(rec, dir) {
    const old = cur;
    if (old) { try { old.cleanup && old.cleanup(); } catch (e) { /* ignore */ } old.el.classList.add('out'); old.el.setAttribute('inert', ''); const oe = old.el; setTimeout(() => oe.remove(), 260); }
    cur = rec;
    if (dir) rec.el.classList.add(dir);
    views.append(rec.el);
    homebar.classList.toggle('can-home', !!rec.canHome);
    return rec;
  }
  const hardInput = (inp) => { inp.addEventListener('keydown', (e) => { if (e.key !== 'Escape') e.stopPropagation(); }); inp.addEventListener('keyup', (e) => e.stopPropagation()); return inp; };

  /* ---------- icons ---------- */
  const appIcon = (name) => ({ Messages: ['msg', ICON.msg], Phone: ['tel', ICON.tel], Bank: ['bank', ICON.bank], Maps: ['map', ICON.map] }[name]);
  function iconTile(name) { const [c, svg] = appIcon(name); return h('span', { class: 'svp-ico ' + c, html: svg }); }
  const badgeEls = new Set();
  function setBadge(app, n) {
    if (!(app in badges)) return;
    badges[app] = Math.max(0, Number(n) || 0);
    badgeEls.forEach((b) => { if (!b.isConnected) { badgeEls.delete(b); return; } if (b.dataset.app === app) paintBadge(b); });
  }
  function paintBadge(b) { const n = badges[b.dataset.app]; b.hidden = !n; b.textContent = n > 99 ? '99+' : String(n); }
  function appButton(name) {
    const b = h('button', { class: 'svp-app', 'aria-label': t('app.' + name), onclick: () => openApp(name) }, iconTile(name), h('span', null, t('app.' + name)));
    const bd = h('span', { class: 'svp-badge', 'data-app': name }); badgeEls.add(bd); paintBadge(bd);
    b.querySelector('.svp-ico').append(bd);
    return b;
  }

  /* ---------- home ---------- */
  function showHome() {
    stopRinging(); stopCallTimers();
    const date = new Date().toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const big = h('div', { class: 'svp-bigtime' }, clock); clockEls.add(big);
    const el = h('div', { class: 'svp-view svp-home' },
      h('div', { class: 'svp-date' }, date), big,
      h('div', { class: 'svp-wx' }, h('div', { class: 'deg', 'aria-hidden': 'true' }, '7°'), h('div', { class: 'loc' }, h('b', null, t('home.wx.loc')), t('home.wx.desc'))),
      h('div', { class: 'svp-grid' }, appButton('Bank'), appButton('Maps')),
      h('div', { class: 'svp-spacer' }),
      h('div', { class: 'svp-dock' }, appButton('Phone'), appButton('Messages')));
    setView({ kind: 'home', el, rerender: showHome });
  }

  function openApp(name) {
    emit('open_app', { app: name });
    if (appHandler) { try { if (appHandler(name) === true) return; } catch (e) { /* ignore */ } }
    if (name === 'Messages') showMessages(threadsStore);
    else if (name === 'Bank') showBankHome(bankOpts || { balance: 0, currency: '£' });
    else if (name === 'Maps') showMaps();
    else if (name === 'Phone') showRecents();
  }

  function simpleApp(kind, title, content, rerender) {
    const el = h('div', { class: 'svp-view svp-msgs' },
      h('div', { class: 'svp-topbar' }, h('button', { class: 'svp-back', 'aria-label': t('back'), onclick: showHome, html: ICON.chev }, ''), ),
      h('div', { class: 'svp-large-title' }, title), content);
    setView({ kind, el, canHome: true, onCancel: null, rerender }, 'push');
  }
  function showRecents() {
    const list = recents.length ? h('div', { class: 'svp-scroll' }, recents.map((r) => h('div', { class: 'svp-row', style: 'padding-left:18px' }, h('div', { class: 'svp-avatar' }, initials(r.name)), h('div', { class: 'body' }, h('div', { class: 'nm' }, r.name), h('div', { class: 'pv' }, r.sub))))) : h('div', { class: 'svp-empty' }, t('phone.none'));
    simpleApp('phone', t('phone.recents'), list, showRecents);
  }
  function showMaps() {
    const roads = []; let s = 3;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9; i++) roads.push(`<path d="M${-20 + i * 42} -10 L${i * 42 + 30 * (r() - .5)} 520" stroke="rgba(150,175,215,${(.12 + r() * .1).toFixed(2)})" stroke-width="${(1.2 + r() * 2).toFixed(1)}" fill="none"/>`);
    for (let i = 0; i < 11; i++) roads.push(`<path d="M-10 ${i * 52 + 20 * r()} L400 ${i * 52 + 40 * (r() - .5)}" stroke="rgba(150,175,215,${(.1 + r() * .1).toFixed(2)})" stroke-width="${(1 + r() * 2).toFixed(1)}" fill="none"/>`);
    const svg = `<svg class="map" viewBox="0 0 340 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="340" height="600" fill="#0b1422"/><path d="M-10 430 C80 400 140 470 230 440 S330 420 360 450 L360 620 L-10 620Z" fill="#10304d" opacity=".8"/>${roads.join('')}<circle class="svp-you-r" cx="170" cy="300" r="22"/><circle class="svp-you" cx="170" cy="300" r="9"/></svg>`;
    const el = h('div', { class: 'svp-view svp-maps', style: 'background:#0b1422' }, h('div', { html: svg }),
      h('div', { class: 'pill' }, t('maps.search')),
      h('button', { class: 'svp-back', style: 'position:absolute;left:8px;bottom:36px;z-index:2;background:rgba(20,26,38,.85);border-radius:22px;padding:0 14px 0 8px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)', onclick: showHome, html: ICON.chev + '<span>' + t('back') + '</span>' }));
    setView({ kind: 'maps', el, canHome: true, rerender: showMaps }, 'push');
  }

  /* ---------- messages ---------- */
  function avatar(name, sm) { const g = AVATAR_GRADS[hash(name) % AVATAR_GRADS.length]; return h('div', { class: 'svp-avatar' + (sm ? ' sm' : ''), style: `background:linear-gradient(160deg,${g[0]},${g[1]})` }, initials(name)); }
  function showMessages(threads, o = {}) {
    threadsStore = Array.isArray(threads) ? threads : threadsStore;
    const rows = threadsStore.map((th) => {
      const row = h('button', { class: 'svp-row', onclick: () => openThread(th) },
        th.unread ? h('span', { class: 'dot', 'aria-label': t('msg.unread') }) : null, avatar(th.name),
        h('div', { class: 'body' }, h('div', { class: 'top' }, h('span', { class: 'nm' }, th.name), h('span', { class: 'tm' }, th.time || '')), h('div', { class: 'pv' }, th.preview || '')));
      return row;
    });
    const el = h('div', { class: 'svp-view svp-msgs' },
      h('div', { class: 'svp-topbar' }, h('button', { class: 'svp-back', 'aria-label': t('back'), onclick: showHome, html: ICON.chev + '<span>' + t('back') + '</span>' })),
      h('div', { class: 'svp-large-title' }, t('msg.title')),
      rows.length ? h('div', { class: 'svp-scroll' }, rows) : h('div', { class: 'svp-empty' }, t('msg.empty')));
    setView({ kind: 'messages', el, canHome: true, rerender: () => showMessages(threadsStore) }, o.pop ? 'pop' : 'push');
  }
  function openThread(th) {
    if (th.unread) { setBadge('Messages', badges.Messages - 1 >= 0 && badges.Messages > 0 ? Math.max(0, badges.Messages - (Number(th.unread) > 0 ? 1 : 0)) : 0); th.unread = 0; }
    emit('read_thread', { id: th.id, name: th.name });
    const bub = h('div', { class: 'svp-bubbles' });
    (th.messages || []).forEach((m, i) => {
      const prev = (th.messages || [])[i - 1];
      if (m.time && (!prev || prev.time !== m.time)) bub.append(h('div', { class: 'svp-bub-time' }, m.time));
      const b = h('div', { class: 'svp-bub ' + (m.from === 'me' ? 'me' : 'them'), style: `animation-delay:${Math.min(i, 6) * 70}ms` }, m.text);
      bub.append(b);
    });
    const scroller = h('div', { class: 'svp-scroll' }, bub);
    const el = h('div', { class: 'svp-view svp-msgs' },
      h('div', { class: 'svp-topbar' }, h('button', { class: 'svp-back', 'aria-label': t('back'), onclick: () => showMessages(threadsStore, { pop: true }), html: ICON.chev + '<span>' + t('msg.title') + '</span>' }),
        h('div', { class: 'svp-thread-head' }, avatar(th.name, true), h('div', { class: 'nm' }, th.name))),
      scroller, h('div', { class: 'svp-composer', 'aria-hidden': 'true' }, t('msg.composer')));
    setView({ kind: 'thread', el, canHome: true, rerender: () => openThread(th) }, 'push');
    requestAnimationFrame(() => { scroller.scrollTop = scroller.scrollHeight; });
  }

  /* ---------- ringing audio ---------- */
  function startRing() {
    stopRinging();
    body.classList.add('svp-ring');
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      audio = audio || new AC();
      const beep = () => {
        if (!audio) return; const now = audio.currentTime;
        [0, .26].forEach((o) => {
          const osc = audio.createOscillator(), g = audio.createGain();
          osc.type = 'sine'; osc.frequency.value = 880 + (o ? 110 : 0);
          g.gain.setValueAtTime(0, now + o); g.gain.linearRampToValueAtTime(.05, now + o + .02); g.gain.exponentialRampToValueAtTime(.0005, now + o + .22);
          osc.connect(g).connect(audio.destination); osc.start(now + o); osc.stop(now + o + .25);
        });
      };
      beep(); ringTimer = setInterval(beep, 1600);
    } catch (e) { /* audio is optional */ }
  }
  function stopRinging() {
    body.classList.remove('svp-ring');
    if (ringTimer) { clearInterval(ringTimer); ringTimer = null; }
  }

  /* ---------- incoming call ---------- */
  function showIncomingCall(o = {}) {
    raise({ anim: true });
    const sub = o.subtitle === 'unknown number' ? t('call.unknown') : o.subtitle === 'mobile' || !o.subtitle ? t('call.mobile') : o.subtitle;
    const answer = () => { stopRinging(); emit('answer', { caller: o.caller }); o.onAnswer && o.onAnswer(); };
    const decline = () => { stopRinging(); emit('decline', { caller: o.caller }); o.onDecline && o.onDecline(); };
    const el = h('div', { class: 'svp-view svp-callbg svp-incoming', role: 'alertdialog', 'aria-label': t('call.incoming') },
      h('div', { class: 'sub' }, t('call.incoming')),
      h('div', { class: 'who' }, o.caller || ''),
      h('div', { class: 'sub' }, sub),
      h('div', { class: 'svp-pulse', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('div', { class: 'core', html: ICON.person })),
      h('div', { class: 'svp-callbtns' },
        h('button', { class: 'svp-cbtn no', onclick: decline }, h('span', { class: 'c rot135', html: ICON.tel.replace('<svg', '<svg style="transform:rotate(0)"') }), t('call.decline')),
        h('button', { class: 'svp-cbtn yes', onclick: answer }, h('span', { class: 'c', html: ICON.tel }), t('call.answer'))));
    recents.unshift({ name: o.caller || '', sub: sub });
    setView({ kind: 'incoming', el, answer, rerender: () => { const r = o; showIncomingCall(r); }, cleanup: null });
    startRing();
  }

  /* ---------- in-call ---------- */
  let call = null;
  function stopCallTimers() { if (call) { clearInterval(call.tick); clearInterval(call.type); call.tick = call.type = null; } }
  function showCall(o = {}) {
    raise({ anim: true }); stopRinging(); stopCallTimers();
    call = { caller: o.caller || '', base: Number(o.timerStart) || 0, t0: performance.now(), caption: '', options: [], optAt: 0, chosen: false, typed: false, onChoose: o.onChoose, tick: null, type: null, ended: false };
    if (!recents.length || recents[0].name !== call.caller) recents.unshift({ name: call.caller, sub: t('call.mobile') });
    renderCall(true);
    if (o.caption != null || o.options) setCaptionAndOptions(o.caption || '', o.options || [], true);
  }
  function callElapsed() { return call.base + (performance.now() - call.t0) / 1000; }
  function renderCall(first) {
    const cap = h('div', { class: 'svp-cap', role: 'button', tabindex: '0', 'aria-label': t('call.captions'), onclick: () => finishTyping() },
      h('div', { class: 'eb' }, h('span', { class: 'svp-wave', 'aria-hidden': 'true' }, h('b'), h('b'), h('b'), h('b'), h('b')), t('call.captions')),
      h('div', { class: 'tx', 'aria-live': 'polite' }));
    const opts = h('div', { class: 'svp-opts' });
    const tm = h('div', { class: 'tm' }, mmss(callElapsed()));
    const hang = h('button', { class: 'svp-hang', onclick: () => hangup() }, h('span', { html: ICON.tel.replace('<svg', '<svg style="transform:rotate(135deg)"') }), t('call.hangup'));
    const el = h('div', { class: 'svp-view svp-callbg svp-call' },
      h('div', { class: 'hd' }, h('div', null, h('div', { class: 'nm' }, call.caller), tm), h('div', { class: 'av', html: ICON.person })),
      cap, opts, h('div', { class: 'svp-hangrow' }, hang));
    call.ui = { cap, tx: cap.querySelector('.tx'), opts, tm };
    call.tick = setInterval(() => { tm.textContent = mmss(callElapsed()); }, 500);
    setView({ kind: 'call', el, rerender: () => { const c = call; stopCallTimers(); renderCall(false); c.typed = true; paintCaption(true); }, cleanup: () => { } });
    if (!first) paintCaption(true);
  }
  function paintCaption(instant) {
    if (!call || !call.ui) return;
    const { cap, tx, opts } = call.ui;
    tx.textContent = call.caption; cap.classList.remove('typing'); opts.replaceChildren();
    if (instant) showOptions(true);
  }
  function setCaptionAndOptions(caption, options, firstTime) {
    if (!call) return;
    stopTyping();
    call.caption = String(caption || ''); call.options = (options || []).slice(0, 4); call.typed = false; call.chosen = false; call.optAt = 0;
    const { cap, tx, opts } = call.ui;
    opts.replaceChildren(); opts.classList.remove('done');
    tx.textContent = '';
    const chars = Array.from(call.caption);
    if (!chars.length || reduced()) { tx.textContent = call.caption; call.typed = true; showOptions(false); return; }
    cap.classList.add('typing');
    const start = performance.now(); let n = 0;
    call.chars = chars;
    call.type = setInterval(() => {
      const want = Math.min(chars.length, Math.floor(((performance.now() - start) / 1000) * 40) + 1);
      if (want !== n) { n = want; tx.textContent = chars.slice(0, n).join(''); tx.scrollTop = tx.scrollHeight; }
      if (n >= chars.length) finishTyping();
    }, 25);
  }
  function stopTyping() { if (call && call.type) { clearInterval(call.type); call.type = null; } }
  function finishTyping() {
    if (!call || !call.ui || call.typed) return;
    stopTyping(); call.typed = true;
    call.ui.tx.textContent = call.caption; call.ui.cap.classList.remove('typing');
    call.ui.tx.scrollTop = call.ui.tx.scrollHeight;
    showOptions(false);
  }
  function showOptions(instant) {
    if (!call || !call.ui) return;
    const { opts } = call.ui; opts.replaceChildren();
    call.options.forEach((op, i) => {
      const b = h('button', { class: 'svp-opt', 'data-id': op.id, style: `animation-delay:${instant ? 0 : i * 70}ms`, onclick: () => choose(i) },
        h('span', { class: 'k', 'aria-hidden': 'true' }, String(i + 1)), h('span', { class: 'lb' }, op.label, op.hint ? h('small', null, op.hint) : null));
      opts.append(b);
    });
    call.optAt = performance.now();
    if (call.ui.opts.firstChild) requestAnimationFrame(() => { const sc = call.ui && call.ui.tx; if (sc) sc.scrollTop = sc.scrollHeight; });
  }
  function choose(i) {
    if (!call || !call.typed || call.chosen || !call.options[i]) return;
    call.chosen = true; const ms = Math.round(performance.now() - call.optAt);
    const op = call.options[i];
    [...call.ui.opts.children].forEach((c, j) => c.classList.toggle('sel', j === i));
    call.ui.opts.classList.add('done');
    emit('option', { id: op.id, reactionMs: ms });
    later(() => { if (call) call.chosen = false; }, 600);
    call.onChoose && call.onChoose(op.id, ms);
  }
  function hangup() {
    if (!call) return;
    const ms = call.optAt ? Math.round(performance.now() - call.optAt) : 0;
    emit('hangup', { reactionMs: ms });
    call.onChoose && call.onChoose('__hangup', ms);
  }
  function updateCall(u = {}) {
    if (!call || !call.ui) return;
    if (u.caption == null && !u.options) return;
    setCaptionAndOptions(u.caption != null ? u.caption : call.caption, u.options || [], false);
  }
  function endCall(o = {}) {
    const wasCall = call && cur && cur.kind === 'call';
    stopRinging();
    if (!wasCall) { stopCallTimers(); call = null; if (cur && (cur.kind === 'incoming')) showHome(); return; }
    const dur = callElapsed(); stopCallTimers(); call.ended = true;
    const el = h('div', { class: 'svp-view svp-callbg svp-ended' }, h('div', { class: 'big' }, t('call.ended')), h('div', { class: 'tm' }, mmss(dur)),
      o.reason === 'hung_up' ? h('div', { class: 'tm', style: 'font-size:15px' }, t('call.you_ended')) : null);
    setView({ kind: 'ended', el });
    call = null;
    later(() => { if (cur && cur.kind === 'ended') showHome(); }, 1700);
  }

  /* ---------- banners ---------- */
  function notify(o = {}) {
    const app = ['Messages', 'Phone', 'Bank'].includes(o.app) ? o.app : 'Messages';
    const ms = o.ms == null ? 5000 : o.ms;
    let gone = false;
    const b = h('div', { class: 'svp-banner', role: 'button', tabindex: '0' },
      iconTile(app),
      h('div', { class: 'mt' }, h('div', { class: 'ap' }, h('span', null, t('app.' + app)), h('span', null, t('now'))), h('div', { class: 'ti' }, o.title || ''), h('div', { class: 'bd' }, o.body || '')));
    const dismiss = () => { if (gone) return; gone = true; b.classList.add('out'); setTimeout(() => b.remove(), 340); };
    let sy = null, dy = 0, moved = false;
    b.addEventListener('pointerdown', (e) => { sy = e.clientY; dy = 0; moved = false; try { b.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } });
    b.addEventListener('pointermove', (e) => { if (sy == null) return; dy = Math.min(0, e.clientY - sy); if (dy < -4) { moved = true; b.style.animation = 'none'; b.style.transform = `translateY(${dy}px)`; } });
    b.addEventListener('pointerup', () => { if (sy == null) return; sy = null; if (dy < -28) { dismiss(); } else { b.style.transform = ''; if (!moved) { emit('open_app', { app }); o.onTap && o.onTap(); dismiss(); } } });
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter') { o.onTap && o.onTap(); dismiss(); } });
    bannerBox.append(b);
    if (raised) { body.classList.remove('svp-buzz'); void body.offsetWidth; body.classList.add('svp-buzz'); later(() => body.classList.remove('svp-buzz'), 480); }
    if (ms > 0) later(dismiss, ms + 500);
  }

  /* ---------- raise / lower / fullscreen ---------- */
  function raise(o = {}) {
    if (destroyed) return;
    const was = raised; raised = true;
    if (o.anim === false) { body.classList.add('svp-noanim'); }
    body.classList.add('svp-raised'); body.setAttribute('aria-hidden', 'false');
    if (o.anim === false) { void body.offsetWidth; later(() => body.classList.remove('svp-noanim'), 60); }
    if (!cur) showHome();
    if (!was) emit('raise');
  }
  function lower(o = {}) {
    if (destroyed) return;
    const was = raised; raised = false;
    if (o.anim === false) body.classList.add('svp-noanim');
    body.classList.remove('svp-raised'); body.setAttribute('aria-hidden', 'true');
    if (o.anim === false) { void body.offsetWidth; later(() => body.classList.remove('svp-noanim'), 60); }
    if (was) emit('lower');
  }
  function setFullscreen(on) { full = !!on; body.classList.toggle('svp-full', full); }

  /* ---------- bank ---------- */
  function bankTop(title, backFn) {
    return [h('div', { class: 'svp-topbar' }, h('button', { class: 'svp-back', 'aria-label': t('back'), onclick: backFn, html: ICON.chev }),
      title ? h('div', { class: 'svp-brand' }, h('span', { class: 'svp-mono', html: ICON.bank }), h('b', null, 'North', h('span', null, 'bridge'))) : h('div', { class: 'svp-brand' }, h('span', { class: 'svp-mono', html: ICON.bank }), h('b', null, 'North', h('span', null, 'bridge'))))];
  }
  function bankView(children, extra = {}) {
    const el = h('div', { class: 'svp-view svp-bank' }, ...children);
    return setView({ el, ...extra }, extra.dir);
  }
  function showBankTransfer(o = {}) {
    bankOpts = o;
    emit('open_app', { app: 'Bank' });
    if (o.start === 'form') showBankForm(o); else showBankHome(o);
  }
  function showBankHome(o) {
    bankOpts = o;
    const cur_ = o.currency || '£';
    const [whole, pence] = money(o.balance || 0, cur_).split('.');
    const back = () => { if (o.onBack) o.onBack(); else showHome(); };
    const tx = (ic, nm, sub, am, inn) => h('div', { class: 'svp-tx' }, h('div', { class: 'ic' }, ic), h('div', { class: 'nm' }, nm, h('small', null, sub)), h('div', { class: 'am' + (inn ? ' in' : '') }, am));
    bankView([
      ...bankTop(true, back),
      h('div', { class: 'svp-scroll' }, h('div', { class: 'pad' },
        h('div', { class: 'svp-card' }, h('div', { class: 'lb' }, t('bank.current')), h('div', { class: 'bal' }, whole, h('small', null, '.' + pence)), h('div', { class: 'ac' }, '00-00-00 · •••• 4821')),
        h('div', { style: 'height:16px' }),
        h('button', { class: 'svp-cta', onclick: () => showBankForm(o) }, t('bank.pay'), h('span', { html: ICON.arrow })),
        h('div', { class: 'svp-sec' }, t('bank.recent')),
        tx('C', t('bank.tx1'), t('bank.tx1s'), '-' + money(3.4, cur_)), tx('R', t('bank.tx2'), t('bank.tx2s'), '-' + money(12, cur_)), tx('W', t('bank.tx3'), t('bank.tx3s'), '+' + money(186.2, cur_), true)))],
      { kind: 'bank-home', onCancel: o.onCancel || back, rerender: () => showBankHome(o), canHome: false, dir: 'push' });
  }
  function showBankForm(o) {
    bankOpts = o;
    const pre = Object.assign({}, { payeeName: o.payeeName, sortCode: o.sortCode, account: o.account, amount: o.amount, reference: o.reference }, o.prefill || {});
    const cur_ = o.currency || '£';
    const mk = (name, label, attrs, extra) => {
      const inp = hardInput(h('input', Object.assign({ name, type: 'text', autocomplete: 'off', spellcheck: 'false', 'aria-label': label }, attrs)));
      if (pre[name] != null && pre[name] !== '') inp.value = String(pre[name]);
      let said = false;
      inp.addEventListener('input', () => { if (!said) { said = true; emit('type_field', { field: name }); } wrap.classList.remove('err'); if (extra && extra.fmt) { const v = extra.fmt(inp.value); if (v !== inp.value) inp.value = v; } });
      inp.addEventListener('focus', () => { said = false; });
      const err = h('div', { class: 'svp-errtx', role: 'alert' });
      const wrap = h('div', { class: 'svp-input' }, extra && extra.pre ? h('span', { class: 'pre' }, extra.pre) : null, inp);
      return { inp, wrap, err, node: h('label', { class: 'svp-field' }, h('span', null, label), wrap, err) };
    };
    const fmtSort = (v) => { const d = v.replace(/\D/g, '').slice(0, 6); return d.replace(/(\d{2})(?=\d)/g, '$1-'); };
    const f = {
      payeeName: mk('payeeName', t('bank.f.payee'), { placeholder: 'e.g. A. Student', autocapitalize: 'words' }),
      sortCode: mk('sortCode', t('bank.f.sort'), { placeholder: '00-00-00', inputmode: 'numeric', maxlength: '8' }, { fmt: fmtSort }),
      account: mk('account', t('bank.f.acc'), { placeholder: '12345678', inputmode: 'numeric', maxlength: '8' }, { fmt: (v) => v.replace(/\D/g, '').slice(0, 8) }),
      amount: mk('amount', t('bank.f.amt'), { placeholder: '0.00', inputmode: 'decimal' }, { pre: cur_, fmt: (v) => v.replace(/[^\d.]/g, '').replace(/(\..*)\./g, '$1') }),
      reference: mk('reference', t('bank.f.ref'), { placeholder: '', maxlength: '18' }),
    };
    if (f.sortCode.inp.value) f.sortCode.inp.value = fmtSort(f.sortCode.inp.value);
    const submit = () => {
      const v = (k) => f[k].inp.value.trim();
      const errs = {};
      if (!v('payeeName')) errs.payeeName = t('bank.e.payee');
      if (v('sortCode').replace(/\D/g, '').length !== 6) errs.sortCode = t('bank.e.sort');
      if (!/^\d{6,8}$/.test(v('account'))) errs.account = t('bank.e.acc');
      const amt = parseFloat(v('amount'));
      if (!(amt > 0)) errs.amount = t('bank.e.amt'); else if (o.balance != null && amt > Number(o.balance)) errs.amount = t('bank.e.bal');
      Object.keys(f).forEach((k) => { f[k].wrap.classList.toggle('err', !!errs[k]); f[k].err.textContent = errs[k] || ''; });
      const first = Object.keys(errs)[0];
      if (first) { f[first].inp.focus(); body.classList.remove('svp-shake'); void body.offsetWidth; body.classList.add('svp-shake'); later(() => body.classList.remove('svp-shake'), 450); return; }
      const data = { payeeName: v('payeeName'), sortCode: v('sortCode'), account: v('account'), amount: amt, amountText: v('amount'), reference: v('reference') };
      emit('submit', data);
      o.onSubmit && o.onSubmit(data);
    };
    const cancel = () => { emit('cancel', { screen: 'form' }); showBankHome(o); };
    const el = h('div', { class: 'svp-view svp-bank' },
      ...bankTop(true, cancel),
      h('div', { class: 'svp-btitle' }, t('bank.form.title')),
      h('form', { class: 'svp-scroll', novalidate: '', onsubmit: (e) => { e.preventDefault(); submit(); } },
        h('div', { class: 'pad' }, f.payeeName.node, f.sortCode.node, f.account.node, f.amount.node, f.reference.node,
          o.balance != null ? h('div', { class: 'svp-hint', style: 'margin-bottom:12px' }, t('bank.avail', { bal: money(o.balance, cur_) })) : null,
          h('button', { class: 'svp-cta', type: 'submit' }, t('bank.f.continue')),
          h('div', { style: 'height:6px' }),
          h('button', { class: 'svp-ghost', type: 'button', onclick: () => { emit('cancel', { screen: 'form' }); o.onCancel ? o.onCancel() : showBankHome(o); } }, t('bank.f.cancel')))));
    setView({ kind: 'bank-form', el, onCancel: () => { emit('cancel', { screen: 'form' }); o.onCancel ? o.onCancel() : showBankHome(o); }, rerender: () => showBankForm(o), dir: 'push' }, 'push');
  }

  function showPayeeCheck(o = {}) {
    const r = o.result === 'match' || o.result === 'close_match' ? o.result : 'no_match';
    const tone = r === 'match' ? 'teal' : r === 'close_match' ? 'amber' : 'red';
    const cancel = () => { emit('cancel', { screen: 'payee_check' }); o.onCancel && o.onCancel(); };
    const cont = () => { emit('submit', { screen: 'payee_check', result: r }); o.onContinue && o.onContinue(); };
    const hk = r === 'match' ? 'ok' : r === 'close_match' ? 'close' : 'no';
    const holder = r === 'no_match' ? h('b', { class: 'bad' }, t('cop.hidden')) : h('b', { class: r === 'match' ? 'good' : '' }, o.matchedName || '');
    const primary = r === 'match'
      ? [h('button', { class: 'svp-cta', onclick: cont }, t('cop.continue_ok')), h('button', { class: 'svp-ghost', onclick: cancel }, t('cop.cancel_ok'))]
      : [h('button', { class: 'svp-cta ' + (r === 'no_match' ? 'danger' : 'amber'), onclick: cancel }, t('cop.cancel')), h('button', { class: 'svp-ghost', onclick: cont }, t('cop.continue'))];
    const el = h('div', { class: 'svp-view svp-bank' }, ...bankTop(true, cancel),
      h('div', { class: 'svp-scroll' }, h('div', { class: 'pad' },
        h('div', { class: 'svp-iconhero ' + tone + (r === 'match' ? '' : ' pulse'), html: r === 'match' ? ICON.check : ICON.warn }),
        h('div', { class: 'svp-h1' }, t('cop.' + hk + '.h')),
        h('div', { class: 'svp-p' }, t('cop.' + hk + '.p')),
        h('div', { class: 'svp-warncard ' + (r === 'match' ? 'ok' : r === 'no_match' ? 'red' : '') },
          h('div', { class: 'svp-kv' }, h('small', null, t('cop.you')), h('b', null, o.typedName || '')),
          h('div', { class: 'svp-kv' }, h('small', null, t('cop.holder')), holder)),
        h('div', { class: 'svp-btnstack' }, ...primary))));
    setView({ kind: 'payee-check', el, onCancel: cancel, rerender: () => showPayeeCheck(o) }, 'push');
  }

  function showScamWarning(o = {}) {
    const cancel = () => { emit('cancel', { screen: 'scam_warning' }); o.onCancel && o.onCancel(); };
    const cont = () => { emit('submit', { screen: 'scam_warning' }); o.onContinue && o.onContinue(); };
    const paras = String(o.text || '').split(/\n+/).filter(Boolean).map((p) => h('p', { style: 'margin:0 0 8px;font-size:16px;line-height:1.42;color:#fff' }, p));
    const el = h('div', { class: 'svp-view svp-bank' }, ...bankTop(true, cancel),
      h('div', { class: 'svp-scroll' }, h('div', { class: 'pad' },
        h('div', { class: 'svp-iconhero amber pulse', html: ICON.shield }),
        h('div', { class: 'svp-h1' }, t('warn.h')),
        h('div', { class: 'svp-warncard' }, h('div', { style: 'font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--svp-amber);margin-bottom:8px' }, t('warn.from')), ...paras),
        h('div', { class: 'svp-btnstack' }, h('button', { class: 'svp-cta', onclick: cancel }, t('warn.cancel')), h('button', { class: 'svp-ghost', onclick: cont }, t('warn.continue'))))));
    setView({ kind: 'scam-warning', el, onCancel: cancel, rerender: () => showScamWarning(o) }, 'push');
  }

  function showCodeEntry(o = {}) {
    const n = Math.max(3, Math.min(8, o.digits || 6));
    let code = '';
    const boxes = Array.from({ length: n }, () => h('i'));
    const otp = h('div', { class: 'svp-otp', role: 'group', 'aria-label': t('otp.title') }, boxes);
    const confirm = h('button', { class: 'svp-cta', disabled: '', onclick: () => submit() }, t('otp.confirm'));
    const paint = () => { boxes.forEach((b, i) => { b.textContent = code[i] ? '•' : ''; b.textContent = code[i] || ''; b.className = code[i] ? 'fill' : i === code.length ? 'cur' : ''; }); if (code.length >= n) confirm.removeAttribute('disabled'); else confirm.setAttribute('disabled', ''); };
    const add = (d) => { if (code.length < n) { code += d; paint(); } };
    const del = () => { code = code.slice(0, -1); paint(); };
    const submit = () => { if (code.length < n) return; emit('submit', { screen: 'code', length: code.length }); o.onSubmit && o.onSubmit(code); };
    const cancel = () => { body.classList.remove('svp-shake'); void body.offsetWidth; body.classList.add('svp-shake'); later(() => body.classList.remove('svp-shake'), 450); emit('cancel', { screen: 'code' }); later(() => o.onCancel && o.onCancel(), 280); };
    const keys = h('div', { class: 'svp-keys' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((k) => h('button', { class: 'svp-key', onclick: () => add(k) }, k)),
      h('span'), h('button', { class: 'svp-key', onclick: () => add('0') }, '0'), h('button', { class: 'svp-key fn', 'aria-label': t('otp.del'), onclick: del, html: ICON.back }));
    const el = h('div', { class: 'svp-view svp-bank' }, ...bankTop(true, cancel),
      h('div', { class: 'svp-btitle', style: 'text-align:center;padding-bottom:0' }, t('otp.title')),
      h('div', { class: 'svp-hint', style: 'margin-top:6px' }, o.hint || t('otp.hint')), otp,
      h('div', { class: 'svp-spacer' }), keys,
      h('div', { class: 'svp-footer', style: 'padding-top:12px' }, confirm, h('button', { class: 'svp-ghost', onclick: cancel }, t('otp.cancel'))));
    paint();
    setView({ kind: 'code', el, onCancel: cancel, key: (e) => { if (/^\d$/.test(e.key)) { add(e.key); return true; } if (e.key === 'Backspace') { del(); return true; } if (e.key === 'Enter') { submit(); return true; } return false; }, rerender: () => showCodeEntry(o) }, 'push');
  }

  function showTransferResult(o = {}) {
    const ok = o.ok !== false; const cur_ = o.currency || (bankOpts && bankOpts.currency) || '£';
    const done = () => { o.onDone ? o.onDone() : showHome(); };
    const el = h('div', { class: 'svp-view svp-bank' }, ...bankTop(true, done),
      h('div', { class: 'svp-scroll' }, h('div', { class: 'pad' },
        h('div', { class: 'svp-iconhero ' + (ok ? 'teal' : 'red'), html: ok ? ICON.check : ICON.cross }),
        h('div', { class: 'svp-h1' }, t(ok ? 'res.ok.h' : 'res.fail.h')),
        o.amount != null && o.amount !== '' ? h('div', { style: 'text-align:center;font-size:34px;font-weight:600;letter-spacing:-.03em;margin:2px 0 12px;font-variant-numeric:tabular-nums' }, typeof o.amount === 'number' ? money(o.amount, cur_) : String(o.amount)) : null,
        o.text ? h('div', { class: 'svp-p' }, o.text) : null,
        o.balanceAfter != null ? h('div', { class: 'svp-warncard ' + (ok ? 'ok' : 'red') }, h('div', { class: 'svp-kv' }, h('small', null, t('res.after')), h('b', null, typeof o.balanceAfter === 'number' ? money(o.balanceAfter, cur_) : String(o.balanceAfter)))) : null,
        h('div', { class: 'svp-btnstack' }, h('button', { class: 'svp-cta', onclick: done }, t('done'))))));
    setView({ kind: 'result', el, rerender: () => showTransferResult(o) }, 'push');
  }
  function showAccountLocked(o = {}) {
    const done = () => { o.onDone ? o.onDone() : showHome(); };
    const el = h('div', { class: 'svp-view svp-bank' }, ...bankTop(true, done),
      h('div', { class: 'svp-scroll' }, h('div', { class: 'pad' },
        h('div', { class: 'svp-iconhero red pulse', html: ICON.lock }),
        h('div', { class: 'svp-h1' }, t('lock.h')),
        h('div', { class: 'svp-p' }, o.text || t('lock.p')),
        h('div', { class: 'svp-btnstack' }, h('button', { class: 'svp-cta', onclick: done }, t('done'))))));
    setView({ kind: 'locked', el, rerender: () => showAccountLocked(o) }, 'push');
  }

  /* ---------- keyboard ---------- */
  const typing = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); };
  const onKey = (e) => {
    if (destroyed || e.defaultPrevented) return;
    if (e.key === 'Escape') {
      if (!raised) return;
      if (cur && cur.onCancel) { e.preventDefault(); cur.onCancel(); } else { lower(); }
      return;
    }
    if (!raised || !cur) return;
    if (cur.kind === 'incoming' && e.key === 'Enter') { e.preventDefault(); cur.answer(); return; }
    if (cur.kind === 'call' && /^[1-4]$/.test(e.key) && !typing()) { e.preventDefault(); choose(Number(e.key) - 1); return; }
    if (cur.kind === 'code' && !typing() && cur.key && cur.key(e)) e.preventDefault();
  };
  document.addEventListener('keydown', onKey);

  /* ---------- language ---------- */
  function setLang(l) {
    lang = l === 'zh' ? 'zh' : 'en'; root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en-GB');
    if (cur && cur.rerender) { try { cur.rerender(); } catch (e) { /* ignore */ } }
  }

  function destroy() {
    destroyed = true; stopRinging(); stopCallTimers(); timers.forEach(clearTimeout); timers.clear();
    document.removeEventListener('keydown', onKey);
    try { audio && audio.close(); } catch (e) { /* ignore */ }
    root.remove();
  }
  function shake() { body.classList.remove('svp-shake'); void body.offsetWidth; body.classList.add('svp-shake'); later(() => body.classList.remove('svp-shake'), 450); }

  showHome();
  const api = {
    root, setLang, setClock, setBattery, notify, raise, lower, setFullscreen, showHome, showMessages, setBadge,
    showIncomingCall, stopRinging, showCall, updateCall, endCall,
    showBankTransfer, showPayeeCheck, showScamWarning, showCodeEntry, showTransferResult, showAccountLocked,
    setScreenListener(fn) { listener = typeof fn === 'function' ? fn : null; },
    setAppHandler(fn) { appHandler = typeof fn === 'function' ? fn : null; },
    shake, destroy,
    get isRaised() { return raised; },
    get isFullscreen() { return full; },
    get lang() { return lang; },
  };
  return api;
}
