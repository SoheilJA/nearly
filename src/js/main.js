import '@fontsource-variable/fraunces/standard.css';
import '@fontsource-variable/fraunces/standard-italic.css';
import '@fontsource-variable/vazirmatn/wght.css';
import '../styles/main.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CATEGORIES,
  EXPERIENCES,
  PLANNER_STEPS,
  PLANS,
  FAQ,
  ORDER_STATES,
  PP,
  PERSO,
  SIZES,
  RECEIPT,
  OCC_IMG,
  DEF_IMG,
} from './data.js';
import { refreshIcons } from './icons.js';

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const fa = n => Number(n).toLocaleString('fa-IR');
const money = n => fa(n) + ' تومان';
const toEn = s => String(s).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^0-9]/g, '');
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(pointer: fine)').matches;
let preloaderAudioContext;
let preloaderSoundPlayed = false;
let removePreloaderSoundUnlock;

const FALLBACK = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="640"><rect width="900" height="640" fill="#EFE7DC"/><circle cx="430" cy="310" r="15" fill="#C58F94"/><circle cx="470" cy="310" r="15" fill="#D98270"/><text x="450" y="380" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="30" fill="#713E55">nearly</text></svg>`);
document.addEventListener('error', e => {
  if (e.target.tagName === 'IMG' && !e.target.dataset.fb) {
    e.target.dataset.fb = 1;
    e.target.src = FALLBACK;
  }
}, true);

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<i data-lucide="info"></i><span>${msg}</span>`;
  $('#toasts').appendChild(t);
  refreshIcons();
  gsap.fromTo(t, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power3.out' });
  setTimeout(() => gsap.to(t, { y: 16, opacity: 0, duration: .45, onComplete: () => t.remove() }), 3400);
}

function playPreloaderChime(fromGesture = false) {
  if (REDUCED || preloaderSoundPlayed) return true;
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return false;

  preloaderAudioContext ??= new AudioContext();
  const context = preloaderAudioContext;
  if (context.state !== 'running') {
    context.resume().then(() => {
      if (context.state === 'running') playPreloaderChime(true);
    }).catch(() => {
      // Autoplay is blocked until the visitor interacts with the page.
    });
    return false;
  }

  const now = context.currentTime + .04;
  const master = context.createGain();
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2600, now);
  master.gain.setValueAtTime(.0001, now);
  master.gain.exponentialRampToValueAtTime(.42, now + .08);
  master.gain.exponentialRampToValueAtTime(.0001, now + .92);
  filter.connect(master).connect(context.destination);

  [
    [392, 0, .62, .055, 'sine'],
    [523.25, .12, .74, .043, 'sine'],
    [659.25, .24, .86, .03, 'triangle'],
  ].forEach(([frequency, offset, length, volume, type]) => {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const start = now + offset;
    const end = start + length;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    envelope.gain.setValueAtTime(.0001, start);
    envelope.gain.exponentialRampToValueAtTime(volume, start + .045);
    envelope.gain.exponentialRampToValueAtTime(.0001, end);
    oscillator.connect(envelope).connect(filter);
    oscillator.start(start);
    oscillator.stop(end + .04);
  });

  preloaderSoundPlayed = true;
  if (fromGesture) removePreloaderSoundUnlock?.();
  return true;
}

function initPreloaderSound() {
  if (REDUCED) return;
  playPreloaderChime();
  const unlock = () => {
    const preloader = $('#preloader');
    if (!preloader || getComputedStyle(preloader).display === 'none') {
      removePreloaderSoundUnlock?.();
      return;
    }
    playPreloaderChime(true);
  };
  const events = ['pointerdown', 'keydown', 'touchstart'];
  events.forEach(event => window.addEventListener(event, unlock, { once: true, passive: true }));
  removePreloaderSoundUnlock = () => events.forEach(event => window.removeEventListener(event, unlock));
}

/* Custom cursor and magnetic elements run only with a fine pointer. */
(function cursor() {
  if (!FINE || REDUCED) return;
  document.body.classList.add('has-cursor');
  const dot = $('#cursorDot'), ring = $('#cursorRing'), lbl = $('.cursor-label', ring);
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener('mousemove', e => {
    x = e.clientX;
    y = e.clientY;
    const t = e.target.closest('[data-cursor]');
    if (t) {
      ring.classList.add('lbl');
      lbl.textContent = t.dataset.cursor || 'ببین';
    } else ring.classList.remove('lbl');
  });
  (function loop() {
    rx += (x - rx) * .14;
    ry += (y - ry) * .14;
    dot.style.transform = `translate(${x}px,${y}px)`;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(loop);
  })();
})();

function initMagnetic() {
  if (!FINE || REDUCED) return;
  $$('[data-magnetic]').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * .32, y: (e.clientY - r.top - r.height / 2) * .32, duration: .4, ease: 'power3.out' });
    });
    el.addEventListener('mouseleave', () => gsap.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.45)' }));
  });
}

let heroMX = 0, heroMY = 0;
function initHeroParallax() {
  if (!FINE || REDUCED) return;
  const hero = $('#hero');
  if (!hero) return;
  const layers = $$('#hero [data-depth]').map(el => ({ el, d: +el.dataset.depth, cx: 0, cy: 0 }));
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    heroMX = (e.clientX - r.left) / r.width - .5;
    heroMY = (e.clientY - r.top) / r.height - .5;
  });
  (function loop() {
    layers.forEach(l => {
      l.cx += (heroMX * l.d * 46 - l.cx) * .06;
      l.cy += (heroMY * l.d * 46 - l.cy) * .06;
      l.el.style.translate = `${l.cx}px ${l.cy}px`;
    });
    requestAnimationFrame(loop);
  })();
}

function buildMosaic() {
  const box = $('#mosaic');
  box.innerHTML = CATEGORIES.map((c, i) => `
    <article class="tile ${c.cls}" data-cat="${i}" data-cursor="ببین" tabindex="0" role="button" aria-label="${c.fa}">
      <div class="img-w"><img src="${c.img}" alt="${c.fa}" loading="lazy" class="img-warm"></div>
      <div class="tile-tag">
        <small>${c.en} — ${fa(i + 1).padStart(2, '۰')}</small>
        <b>${c.fa}<em>${c.en}</em></b>
      </div>
    </article>`).join('');
  $$('.tile', box).forEach(t => {
    const open = () => openDrawer(+t.dataset.cat);
    t.addEventListener('click', open);
    t.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });
}

function buildExperiences() {
  $('#expTrack').innerHTML = EXPERIENCES.map((x, i) => `
    <article class="exp-card ${x.featured ? 'featured' : ''}" data-exp="${i}" data-cursor="ساخت همین" tabindex="0" role="button" aria-label="${x.fa}">
      <img src="${x.img}" alt="${x.fa}" loading="lazy">
      <span class="exp-tag-demo">ایدهٔ نمونه</span>
      <div class="exp-info">
        <h3>${x.fa}</h3><p>${x.desc}</p>
        <div class="exp-meta">${x.meta.map(m => `<span>${m}</span>`).join('')}</div>
      </div>
    </article>`).join('');
  $$('.exp-card').forEach(c => {
    const go = () => {
      const x = EXPERIENCES[+c.dataset.exp];
      openPlanner({ preset: x.preset, src: x.fa });
    };
    c.addEventListener('click', go);
    c.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        go();
      }
    });
  });
}

function buildFaq() {
  const box = $('#faqAcc');
  box.innerHTML = FAQ.map((q, i) => `
    <div class="acc-item">
      <button class="acc-btn" aria-expanded="false">
        <span class="acc-num">${fa(i + 1).padStart(2, '۰')}</span><b>${q[0]}</b>
        <span class="acc-icon"><i data-lucide="plus"></i></span>
      </button>
      <div class="acc-panel"><div><p>${q[1]}</p></div></div>
    </div>`).join('');
  $$('.acc-item', box).forEach(item => {
    const btn = $('.acc-btn', item);
    btn.addEventListener('click', () => {
      const open = item.classList.contains('open');
      $$('.acc-item.open', box).forEach(o => {
        o.classList.remove('open');
        $('.acc-btn', o).setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

let currentCat = 0;
function openDrawer(i) {
  currentCat = i;
  const c = CATEGORIES[i];
  $('#drLatin').innerHTML = `<span class="motif"><i></i><i></i></span>${c.en}`;
  $('#drTitle').textContent = c.fa;
  $('#drImg').src = c.img;
  $('#drImg').alt = c.fa;
  $('#drList').innerHTML = c.items.map(it => `<li><i data-lucide="check"></i><span>${it}</span></li>`).join('');
  refreshIcons();
  document.body.classList.add('drawer-open', 'locked');
  $('#drClose').focus();
}
function closeDrawer() {
  document.body.classList.remove('drawer-open', 'locked');
}
$('#drawerBg').addEventListener('click', closeDrawer);
$('#drClose').addEventListener('click', closeDrawer);

function typeLine(el, text) {
  if (REDUCED) {
    el.textContent = text;
    return;
  }
  el.textContent = '';
  gsap.fromTo(el, {}, {
    duration: 0, onComplete() {
      let i = 0;
      (function tick() {
        el.textContent = text.slice(0, ++i);
        if (i < text.length) setTimeout(tick, 14);
      })();
    }
  });
}
function initPlanPreview() {
  let idx = 0;
  const chips = $$('#ppChips .pp-chip');
  const apply = v => {
    const d = PP[v];
    if (!d) return;
    $('#ppImg').src = d.img;
    typeLine($('#ppLine'), d.txt);
    $('#ppBar').style.width = (25 + Math.min(idx, 3) * 25) + '%';
  };
  chips.forEach(ch => ch.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('on'));
    ch.classList.add('on');
    idx++;
    apply(ch.dataset.pp);
    gsap.fromTo('#ppImg', { opacity: .35, scale: 1.05 }, { opacity: 1, scale: 1, duration: .7, ease: 'power2.out' });
  }));
  setTimeout(() => apply('تولد'), 1600);
}

let pMood = 'roman', pSize = 'std';
function renderPerso() {
  const card = $('#persoCard'), m = PERSO[pMood];
  card.style.setProperty('--pc-accent', m.accent);
  $('#pcTitle').textContent = m.titles[pSize];
  $('#pcMood').textContent = m.mood;
  $('#pcSize').textContent = SIZES[pSize].label;
  $('#pcItems').innerHTML = SIZES[pSize].items.map(it => `<li><i data-lucide="check"></i><span>${it}</span></li>`).join('');
  refreshIcons();
  if (!REDUCED) gsap.fromTo('#pcItems li', { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: .5, stagger: .06, ease: 'power2.out' });
}
function initPerso() {
  const wire = (id, key) => $$(`#${id} button`).forEach(b => b.addEventListener('click', () => {
    $$(`#${id} button`).forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    if (key === 'mood') pMood = b.dataset.v;
    else pSize = b.dataset.v;
    renderPerso();
  }));
  wire('segMood', 'mood');
  wire('segSize', 'size');
  renderPerso();
}

let rcOn = new Set();
let rcShownTotal = 0;
function renderReceipt() {
  const rows = $('#rcRows');
  rows.innerHTML = RECEIPT.items.map((it, i) => `
    <div class="rc-row" data-r="${i}">
      <button class="rc-row-head" aria-expanded="false">
        <span class="n"><i data-lucide="chevron-down"></i>${it[0]}</span><span class="p">${money(it[1])}</span>
      </button>
      <div class="rc-note"><div><p>${it[2]}</p></div></div>
    </div>`).join('')
    + `<div class="rc-sep" style="margin:6px 0"></div>`
    + RECEIPT.addons.map((ad, i) => `
    <div class="rc-add ${rcOn.has(i) ? 'on' : ''}" data-a="${i}" role="switch" aria-checked="${rcOn.has(i)}" tabindex="0">
      <span class="n"><i data-lucide="plus"></i>${ad[0]} <small style="color:var(--taupe)">(افزودنی)</small></span>
      <span style="display:flex;align-items:center;gap:12px"><span class="p">${money(ad[1])}</span><span class="rc-toggle"></span></span>
    </div>`).join('');
  refreshIcons();
  $$('.rc-row-head', rows).forEach(b => b.addEventListener('click', () => {
    const row = b.closest('.rc-row');
    row.classList.toggle('open');
    b.setAttribute('aria-expanded', row.classList.contains('open'));
  }));
  $$('.rc-add', rows).forEach(a => {
    const t = () => {
      const i = +a.dataset.a;
      rcOn.has(i) ? rcOn.delete(i) : rcOn.add(i);
      renderReceipt();
    };
    a.addEventListener('click', t);
    a.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        t();
      }
    });
  });
  $('#rcFee').textContent = money(RECEIPT.fee);
  const total = RECEIPT.items.reduce((s, x) => s + x[1], 0) + RECEIPT.addons.reduce((s, x, i) => s + (rcOn.has(i) ? x[1] : 0), 0) + RECEIPT.fee;
  const el = $('#rcTotal'), obj = { v: rcShownTotal || total };
  rcShownTotal = total;
  if (REDUCED) {
    el.textContent = money(total);
    return;
  }
  gsap.to(obj, { v: total, duration: .7, ease: 'power2.out', onUpdate: () => el.textContent = money(Math.round(obj.v)) });
}

const state = { step: 0, answers: {}, addons: {}, plan: null, preset: null, view: 'chat' };
const DKEY = 'nearly-draft';
const saveDraft = () => {
  try {
    localStorage.setItem(DKEY, JSON.stringify({
      step: state.step,
      answers: state.answers,
      addons: state.addons,
      plan: state.plan,
    }, (_, value) => value instanceof Set ? [...value] : value));
  } catch (e) { }
};
const loadDraft = () => {
  try {
    const draft = JSON.parse(localStorage.getItem(DKEY));
    if (!draft) return null;
    // Older drafts stored Sets as {}, so only saved arrays can restore selections.
    draft.addons = Object.fromEntries(Object.entries(draft.addons || {}).map(([id, selected]) => [
      id, new Set(Array.isArray(selected) ? selected : []),
    ]));
    return draft;
  } catch (e) {
    return null;
  }
};

function openPlanner(opt = {}) {
  if (opt.preset) {
    state.preset = opt.preset;
    state.srcName = opt.src;
    if (opt.preset.occasion && state.answers.occasion === undefined) state.answers.occasion = opt.preset.occasion;
    if (opt.preset.mood && state.answers.mood === undefined) state.answers.mood = opt.preset.mood;
    if (state.step === 0 && opt.preset.occasion) state.step = 1;
  }
  state.view = 'chat';
  $('#plannerOverlay').classList.add('open');
  document.body.classList.add('locked');
  buildProgress();
  renderChat();
  refreshIcons();
  $('#plClose').focus();
  const d = loadDraft();
  if (d && d.step > 0 && !opt.preset && !state._resumed) {
    state._resumed = true;
    toast('پیش‌نویس قبلی‌ات بازیابی شد؛ از همان‌جا ادامه بده.');
  }
}
function closePlanner() {
  $('#plannerOverlay').classList.remove('open');
  document.body.classList.remove('locked');
}

function buildProgress() {
  const n = PLANNER_STEPS.length, box = $('#plProgress');
  box.innerHTML = '';
  for (let i = 0; i < n; i++) {
    const d = document.createElement('span');
    d.className = 'dot';
    d.dataset.d = i;
    box.appendChild(d);
    if (i < n - 1) {
      const l = document.createElement('span');
      l.className = 'ln';
      l.innerHTML = '<i></i>';
      l.dataset.l = i;
      box.appendChild(l);
    }
  }
}
function updateProgress() {
  $$('#plProgress .dot').forEach(d => {
    const i = +d.dataset.d;
    d.classList.toggle('done', i < state.step);
    d.classList.toggle('now', i === state.step);
  });
  $$('#plProgress .ln').forEach(l => l.classList.toggle('done', +l.dataset.l < state.step));
  $('#plStepNum').textContent = state.step >= PLANNER_STEPS.length ? 'پیشنهادهای تو' : `گام ${fa(state.step + 1)} از ${fa(PLANNER_STEPS.length)}`;
  const img = state.answers.occasion && OCC_IMG[state.answers.occasion] || DEF_IMG;
  if ($('#plVisImg').getAttribute('src') !== img) $('#plVisImg').src = img;
  const vm = $('#plVisChips');
  vm.innerHTML = PLANNER_STEPS.filter(s => state.answers[s.key] !== undefined)
    .map(s => `<span class="vm-chip">${[].concat(state.answers[s.key]).join(' · ')}</span>`).join('')
    + (state.plan ? `<span class="vm-chip" style="background:var(--wine)">برنامه: ${state.plan.name}</span>` : '');
}

function renderChat() {
  const chat = $('#plChat');
  chat.innerHTML = '';
  updateProgress();
  if (state.view === 'review') { renderReview(chat); return; }
  if (state.view === 'submit') { renderSubmit(chat); return; }
  if (state.view === 'done') { renderDone(chat); return; }

  const col = document.createElement('div');
  col.className = 'chat-col';
  PLANNER_STEPS.forEach((st, i) => {
    if (i > state.step) return;
    col.insertAdjacentHTML('beforeend',
      `<div class="bubble-q"><span class="pp-avatar"><span class="motif"><i></i><i></i></span></span>
        <div class="bub"><b>${st.title}</b><small>${st.hint}</small></div></div>`);
    if (i < state.step && state.answers[st.key] !== undefined) {
      const a = [].concat(state.answers[st.key]).join(' · ');
      col.insertAdjacentHTML('beforeend', `<div class="bubble-a"><div class="bub">${a}</div></div>`);
    }
    if (i === state.step && state.step < PLANNER_STEPS.length) col.appendChild(inputBlock(st));
  });
  if (state.step >= PLANNER_STEPS.length) renderResults(col);
  chat.appendChild(col);
  refreshIcons();
  chat.scrollTop = chat.scrollHeight;
}

function inputBlock(st) {
  const w = document.createElement('div');
  w.className = 'pl-input';
  const chips = document.createElement('div');
  chips.className = 'pl-chips';
  let picked = new Set();

  if (st.type !== 'textarea') {
    st.options.forEach(o => {
      const v = typeof o === 'string' ? o : o.v, ic = typeof o === 'string' ? null : o.i;
      const b = document.createElement('button');
      b.className = 'pl-chip';
      b.innerHTML = (ic ? `<i data-lucide="${ic}"></i>` : '') + `<span>${v}</span>`;
      b.dataset.v = v;
      b.addEventListener('click', () => {
        if (st.type === 'chips') { answer(st, v); return; }
        if (st.type === 'chips-multi') {
          b.classList.toggle('on');
          picked.has(v) ? picked.delete(v) : picked.add(v);
          toggleReady();
          return;
        }
        chips.querySelectorAll('.pl-chip').forEach(c => c.classList.remove('on'));
        b.classList.add('on');
        picked = new Set([v]);
        const ti = w.querySelector('input');
        if (ti) ti.value = '';
        toggleReady();
      });
      chips.appendChild(b);
    });
    w.appendChild(chips);
  }
  if (st.type === 'chips+text' || st.type === 'chips+num') {
    const ti = document.createElement('input');
    ti.placeholder = st.ph || '';
    ti.setAttribute('aria-label', st.title);
    if (st.type === 'chips+num') ti.inputMode = 'numeric';
    ti.addEventListener('input', toggleReady);
    w.appendChild(ti);
  }
  if (st.type === 'textarea') {
    const ta = document.createElement('textarea');
    ta.placeholder = st.ph || '';
    ta.setAttribute('aria-label', st.title);
    ta.addEventListener('input', toggleReady);
    w.appendChild(ta);
  }
  const foot = document.createElement('div');
  foot.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap';
  const back = document.createElement('button');
  back.className = 'btn btn-ghost';
  back.style.padding = '9px 18px';
  back.innerHTML = '<i data-lucide="arrow-right"></i> قبلی';
  back.addEventListener('click', goBack);
  const cont = document.createElement('button');
  cont.className = 'btn btn-primary pl-continue';
  cont.style.padding = '10px 22px';
  cont.innerHTML = 'ادامه <i data-lucide="arrow-left"></i>';
  cont.addEventListener('click', () => {
    const ti = w.querySelector('input,textarea');
    if (st.type === 'chips+text' || st.type === 'chips+num') {
      const custom = (ti && ti.value.trim()) || null;
      if (st.type === 'chips+num' && custom) { answer(st, money(+toEn(custom))); return; }
      if (custom) { answer(st, custom); return; }
      if (picked.size) answer(st, [...picked][0]);
      return;
    }
    if (st.type === 'textarea') { answer(st, (ti && ti.value.trim()) || 'چیزی اضافه نکردم'); return; }
    if (st.type === 'chips-multi') answer(st, [...picked]);
  });
  foot.appendChild(back);
  if (st.type !== 'chips') foot.appendChild(cont);
  else foot.insertAdjacentHTML('beforeend', '<span class="pl-note"><i data-lucide="info"></i> با انتخاب هر گزینه، خودش جلو می‌رود</span>');
  w.appendChild(foot);
  back.style.visibility = state.step === 0 ? 'hidden' : 'visible';
  function toggleReady() {
    const ti = w.querySelector('input,textarea');
    const ok = picked.size > 0 || (ti && ti.value.trim().length > 0) || st.type === 'textarea';
    cont.classList.toggle('ready', !!ok);
  }
  toggleReady();
  return w;
}

function answer(st, v) {
  state.answers[st.key] = v;
  state.step++;
  saveDraft();
  renderChat();
}
function goBack() {
  if (state.step === 0) return;
  state.step--;
  delete state.answers[PLANNER_STEPS[state.step].key];
  saveDraft();
  renderChat();
}

/* All prices come from the sample catalog. */
function planTotal(p) {
  const on = state.addons[p.id] || new Set();
  const items = p.items.reduce((s, x) => s + x[1], 0);
  const adds = p.addons.reduce((s, x, i) => s + (on.has(i) ? x[1] : 0), 0);
  return items + adds + p.fee;
}
function renderResults(col) {
  const mood = [].concat(state.answers.mood || []);
  const scores = PLANS.map(p => p.mood.filter(m => mood.includes(m)).length);
  const best = scores.indexOf(Math.max(...scores));
  col.insertAdjacentHTML('beforeend',
    `<div class="bubble-q"><span class="pp-avatar"><span class="motif"><i></i><i></i></span></span>
      <div class="bub"><b>این‌ها را برایت چیدیم</b><small>بر اساس پاسخ‌هایت — همه «پیشنهادِ نمونه»‌اند، نه سفارش تأییدشده.</small></div></div>`);
  PLANS.forEach((p, i) => {
    const on = state.addons[p.id] || new Set();
    state.addons[p.id] = on;
    const card = document.createElement('div');
    card.className = 'result-card';
    card.dataset.plan = p.id;
    card.innerHTML = `
      <div class="rc2-head"><img src="${p.img}" alt="${p.name}" loading="lazy">
        ${i === best ? '<span class="rc2-badge">نزدیک‌ترین به سلیقهٔ تو</span>' : '<span class="rc2-badge" style="background:var(--taupe)">پیشنهاد نمونه</span>'}</div>
      <div class="rc2-body">
        <h3>${p.name}</h3><p>${p.desc}</p>
        <div class="rc2-items">${p.items.map(x => `<div class="rc2-row"><span>${x[0]}</span><span>${money(x[1])}</span></div>`).join('')}</div>
        <div class="rc2-adds">${p.addons.map((x, j) => `
          <div class="rc2-add ${on.has(j) ? 'on' : ''}" data-j="${j}" role="switch" aria-checked="${on.has(j)}" tabindex="0">
            <span class="lbl"><i data-lucide="plus" style="width:14px;height:14px;color:var(--coral)"></i>${x[0]} <small style="color:var(--taupe)">(اختیاری)</small></span>
            <span style="display:flex;align-items:center;gap:10px"><span class="p">${money(x[1])}</span><span class="rc-toggle"></span></span>
          </div>`).join('')}</div>
        <div class="rc2-total"><span>جمع پیش‌فاکتور <small>(شامل هزینهٔ هماهنگیِ ${money(p.fee)})</small></span><span class="tval">${money(planTotal(p))}</span></div>
        <div class="rc2-actions">
          <button class="btn btn-primary" data-pick style="padding:11px 22px;font-size:.93rem">ادامه با این برنامه <i data-lucide="arrow-left"></i></button>
          <span class="pl-note"><i data-lucide="info"></i> قیمت‌ها نمایشی‌اند</span>
        </div>
      </div>`;
    col.appendChild(card);
    $$('.rc2-add', card).forEach(a => {
      const t = () => {
        const j = +a.dataset.j;
        on.has(j) ? on.delete(j) : on.add(j);
        saveDraft();
        a.classList.toggle('on', on.has(j));
        a.setAttribute('aria-checked', on.has(j));
        const tv = $('.tval', card), obj = { v: 0 };
        gsap.fromTo(obj, { v: 0 }, { v: 1, duration: .5, onUpdate: () => tv.textContent = money(Math.round(planTotal(p) * obj.v)) });
        if (REDUCED) tv.textContent = money(planTotal(p));
      };
      a.addEventListener('click', t);
      a.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          t();
        }
      });
    });
    $('[data-pick]', card).addEventListener('click', () => {
      state.plan = p;
      state.view = 'review';
      saveDraft();
      renderChat();
    });
  });
  const backRow = document.createElement('div');
  backRow.className = 'pl-input';
  backRow.innerHTML = '<button class="btn btn-ghost" style="padding:9px 18px"><i data-lucide="arrow-right"></i> تغییر پاسخ‌ها</button>';
  $('button', backRow).addEventListener('click', () => {
    state.step = PLANNER_STEPS.length - 1;
    renderChat();
  });
  col.appendChild(backRow);
}

function renderReview(chat) {
  const p = state.plan || PLANS[0];
  if (!state.plan) state.plan = p;
  const A = state.answers, on = state.addons[p.id] || new Set();
  const wrap = document.createElement('div');
  wrap.className = 'review-wrap';
  const row = (k, v) => `<div class="rv-row"><span>${k}</span><span>${v || '—'}</span></div>`;
  wrap.innerHTML = `
    <div>
      <span class="overline"><span class="motif"><i></i><i></i></span>Plan Review</span>
      <h2 class="h-2" style="margin-top:10px">خلاصهٔ برنامهٔ تو</h2>
      <p class="lead" style="margin-top:8px;font-size:.95rem">یک نگاه به همه‌چیز؛ هر بخش را می‌توانی برگردانی و تغییر بدهی.</p>
    </div>
    <div class="rv-sec">
      <div class="rv-sec-head"><span>او و مناسبت</span><button class="rv-edit" data-go="0"><i data-lucide="pen-line"></i>ویرایش</button></div>
      <div class="rv-rows">
        ${row('مناسبت', A.occasion)}${row('برای', A.recipient)}${row('شهر', A.city)}${row('زمان', A.time)}
        ${row('بودجه', A.budget)}${row('حال‌وهوا', [].concat(A.mood || []).join(' · '))}
        ${A.notes ? row('یادداشت تو', A.notes) : ''}
      </div>
    </div>
    <div class="rv-sec">
      <div class="rv-sec-head"><span>برنامه: ${p.name}</span><button class="rv-edit" data-go="${PLANNER_STEPS.length}"><i data-lucide="pen-line"></i>تغییر برنامه</button></div>
      <div class="rv-rows">
        ${p.items.map(x => row(x[0], money(x[1]))).join('')}
        ${p.addons.map((x, j) => on.has(j) ? row(x[0] + ' (افزودنی)', money(x[1])) : '').join('')}
        ${row('هزینهٔ هماهنگی (نمونه)', money(p.fee))}
      </div>
      <div class="rc2-total" style="border-radius:0"><span>جمع پیش‌فاکتور <small>(نمونه)</small></span><span>${money(planTotal(p))}</span></div>
    </div>
    <div class="rv-warn"><i data-lucide="info"></i><span>این یک <b>پیش‌نویس نمایشی</b> است؛ هیچ سفارشی ثبت نشده، قیمت‌ها قطعی نیستند و همه‌چیز پس از گفت‌وگو و تأیید تو نهایی می‌شود.</span></div>
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <button class="btn btn-primary" id="rvGoSubmit">ادامه به ثبت (نمایشی) <i data-lucide="arrow-left"></i></button>
      <button class="btn btn-ghost" id="rvBackRes">بازگشت به پیشنهادها</button>
    </div>`;
  chat.appendChild(wrap);
  refreshIcons();
  $$('.rv-edit', wrap).forEach(b => b.addEventListener('click', () => {
    state.view = 'chat';
    state.step = Math.min(+b.dataset.go, PLANNER_STEPS.length);
    renderChat();
  }));
  $('#rvBackRes').addEventListener('click', () => { state.view = 'chat'; renderChat(); });
  $('#rvGoSubmit').addEventListener('click', () => { state.view = 'submit'; renderChat(); });
  chat.scrollTop = 0;
}

function renderSubmit(chat) {
  const wrap = document.createElement('div');
  wrap.className = 'submit-wrap';
  wrap.innerHTML = `
    <div>
      <span class="overline"><span class="motif"><i></i><i></i></span>Demo Checkout</span>
      <h2 class="h-2" style="margin-top:10px">ثبت نمایشیِ برنامه</h2>
      <p class="lead" style="margin-top:8px;font-size:.95rem">این مرحله <b>شبیه‌سازی</b> است؛ هیچ پرداختی انجام نمی‌شود و سفارشی در سیستم واقعی ثبت نمی‌شود.</p>
    </div>
    <div class="pl-field"><label for="sbName">اسم تو</label>
      <input id="sbName" type="text" placeholder="مثلاً: سارا"><span class="err">لطفاً اسمت را بنویس.</span></div>
    <div class="pl-field"><label for="sbContact">ایمیل یا واتساپ</label>
      <input id="sbContact" type="text" placeholder="برای پیگیریِ نمایشی"><span class="err">یک راه ارتباطی معتبر وارد کن.</span></div>
    <label class="consent"><input type="checkbox" id="sbOk"><span>می‌دانم این یک ثبتِ نمایشی است و هیچ سفارش یا پرداخت واقعی انجام نمی‌شود.</span></label>
    <div style="display:flex;gap:12px;flex-wrap:wrap">
      <button class="btn btn-primary" id="sbSubmit">ثبت نمایشی <i data-lucide="send"></i></button>
      <button class="btn btn-ghost" id="sbBack">بازگشت</button>
    </div>`;
  chat.appendChild(wrap);
  refreshIcons();
  $('#sbBack').addEventListener('click', () => { state.view = 'review'; renderChat(); });
  $('#sbSubmit').addEventListener('click', () => {
    let ok = true;
    const f1 = $('#sbName').closest('.pl-field'), f2 = $('#sbContact').closest('.pl-field');
    f1.classList.toggle('bad', !$('#sbName').value.trim());
    ok &&= !!$('#sbName').value.trim();
    const c = $('#sbContact').value.trim();
    f2.classList.toggle('bad', c.length < 5);
    ok &&= c.length >= 5;
    if (!$('#sbOk').checked) {
      toast('لطفاً تأیید نمایشی‌بودن را تیک بزن.');
      ok = false;
    }
    if (!ok) return;
    const btn = $('#sbSubmit');
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> در حال ثبتِ نمایشی…';
    setTimeout(() => { state.view = 'done'; renderChat(); }, 1000);
  });
  chat.scrollTop = 0;
}

function renderDone(chat) {
  const wrap = document.createElement('div');
  wrap.className = 'done-wrap';
  wrap.style.textAlign = 'center';
  wrap.innerHTML = `
    <div class="done-check"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path class="ck" d="M4.5 12.5l5 5 10-11"/></svg></div>
    <div>
      <h2 class="h-2">برنامهٔ نمونه‌ات ذخیره شد!</h2>
      <p class="lead" style="margin:10px auto 0;font-size:.95rem">این یک شبیه‌سازی کامل بود — در نسخهٔ واقعی، تیم ما از همین‌جا با تو در تماس می‌شد.</p>
    </div>
    <div class="rv-sec" style="text-align:start">
      <div class="rv-sec-head"><span>خط زمان وضعیت (نمونه)</span><span class="rc-demo">نمایشی</span></div>
      <div class="rv-rows"><div class="track-list">
        <div class="tk past"><b>پیش‌نویس</b><small>— ساخته شد</small></div>
        <div class="tk now"><b>در انتظار بررسی</b><small>— در نسخهٔ واقعی همین‌جا به‌روز می‌شود</small></div>
        ${ORDER_STATES.slice(2, 7).map(s => `<div class="tk"><b>${s.trim()}</b></div>`).join('')}
      </div></div>
    </div>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <button class="btn btn-primary" id="dnNew">ساخت برنامهٔ دیگر <i data-lucide="rotate-ccw"></i></button>
      <button class="btn btn-ghost" id="dnClose">بستن</button>
    </div>`;
  chat.appendChild(wrap);
  refreshIcons();
  if (!REDUCED) gsap.to('.done-check .ck', { strokeDashoffset: 0, duration: .8, delay: .2, ease: 'power2.inOut' });
  else $('.done-check .ck').style.strokeDashoffset = 0;
  $('#dnNew').addEventListener('click', () => resetPlanner(true));
  $('#dnClose').addEventListener('click', closePlanner);
  chat.scrollTop = 0;
}

function resetPlanner(rerender) {
  state.step = 0;
  state.answers = {};
  state.addons = {};
  state.plan = null;
  state.view = 'chat';
  state.preset = null;
  state._resumed = true;
  try { localStorage.removeItem(DKEY); } catch (e) { }
  if (rerender) renderChat();
}

$('#plClose').addEventListener('click', closePlanner);
$('#plRestart').addEventListener('click', () => { resetPlanner(true); toast('برنامه‌ریز از نو شروع شد.'); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if ($('#plannerOverlay').classList.contains('open')) closePlanner();
    else if (document.body.classList.contains('drawer-open')) closeDrawer();
    else if (document.body.classList.contains('menu-open')) toggleMenu(false);
  }
});

(function resume() {
  const d = loadDraft();
  if (d && d.step > 0) {
    state.step = d.step;
    state.answers = d.answers || {};
    state.addons = d.addons || {};
    state.plan = d.plan || null;
  }
})();

function initHeader() {
  const h = $('#siteHeader'), bar = $('#scrollProgress');
  const onScroll = () => {
    h.classList.toggle('scrolled', scrollY > 50);
    const p = scrollY / (document.documentElement.scrollHeight - innerHeight);
    bar.style.transform = `scaleX(${Math.min(1, p)})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
function toggleMenu(open) {
  const m = $('#mobileMenu');
  document.body.classList.toggle('menu-open', open);
  document.body.classList.toggle('locked', open);
  m.setAttribute('aria-hidden', !open);
  if (REDUCED) {
    m.style.visibility = open ? 'visible' : 'hidden';
    m.style.clipPath = open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)';
    return;
  }
  gsap.to(m, { clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)', visibility: open ? 'visible' : 'hidden', duration: .7, ease: 'power4.inOut' });
  if (open) gsap.fromTo('#mobileMenu .mm-links a', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .07, delay: .3, ease: 'power3.out' });
}
$('#burgerBtn').addEventListener('click', () => toggleMenu(true));
$('#mmClose').addEventListener('click', () => toggleMenu(false));
$$('#mobileMenu .mm-links a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

$$('[data-lang="en"]').forEach(b => b.addEventListener('click', () => toast('نسخهٔ انگلیسی در حال آماده‌سازی است؛ فعلاً فارسی خدمتت هستیم.')));
$$('[data-soon]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  toast('این بخش به‌زودی اضافه می‌شود؛ فعلاً از برنامه‌ریز شروع کن.');
}));
$$('[data-open-planner]').forEach(b => b.addEventListener('click', () => {
  closeDrawer();
  const opt = {};
  if (b.id === 'drCta') {
    opt.preset = { occasion: null };
    opt.src = CATEGORIES[currentCat].fa;
  }
  openPlanner(opt);
}));

function preloaderIntro() {
  const pre = $('#preloader');
  initPreloaderSound();
  if (REDUCED) { pre.remove(); return; }
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.pl-motif i', { scale: 0, duration: .5, stagger: .1 })
    .to('.pl-motif i', { x: i => i ? -34 : 34, duration: .9, ease: 'power2.inOut' }, '-=.1')
    .from('.pl-word', { y: 26, opacity: 0, duration: .8 }, '-=.5')
    .to('.pl-tag', { opacity: 1, duration: .5 }, '-=.3')
    .to('.pl-line i', { scaleX: 1, duration: .7, ease: 'power2.inOut' }, '-=.4')
    .to(pre, { yPercent: -100, duration: .9, ease: 'power4.inOut', delay: .1 })
    .set(pre, { display: 'none' })
    .add(() => removePreloaderSoundUnlock?.())
    .add(heroEntrance, '-=.55');
}
function heroEntrance() {
  const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  tl.from('.hero-overline', { y: 20, opacity: 0, duration: .7 })
    .from('.hv-main .hv-clip', { clipPath: 'inset(100% 0 0 0)', duration: 1.2 }, '-=.5')
    .from('.line-mask>span', { yPercent: 120, duration: 1.1, stagger: .13 }, '-=.9')
    .from('.hero-sub', { y: 26, opacity: 0, duration: .8 }, '-=.6')
    .from('.hero-ctas', { y: 26, opacity: 0, duration: .8 }, '-=.6')
    .from('.hv-sub', { y: 50, opacity: 0, rotate: 3, duration: 1 }, '-=.8')
    .from('.hv-card', { y: 50, opacity: 0, rotate: 9, duration: 1 }, '-=.75')
    .from('.hv-chip', { scale: .5, opacity: 0, duration: .7, stagger: .1 }, '-=.7')
    .from('.hv-caption,.scroll-cue', { opacity: 0, duration: .8 }, '-=.4')
    .to('.hl-underline path', { strokeDasharray: 1, strokeDashoffset: 0, duration: .8, ease: 'power2.inOut' }, '-=.8')
    .from('.hero-meta', { opacity: 0, duration: .7 }, '-=.5');
  gsap.set('.hl-underline path', { strokeDasharray: 1, strokeDashoffset: 1 });
}

function initScrollAnimations() {
  if (REDUCED) {
    $$('[data-step]').forEach(s => s.classList.add('active'));
    $$('.words-scrub .w').forEach(w => w.style.opacity = 1);
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.to('.hero-copy', {
      yPercent: -14, opacity: .25, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'bottom 80%', end: 'bottom 20%', scrub: true }
    });
    gsap.to('.hero-visual', {
      yPercent: -6, ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'bottom 80%', end: 'bottom 20%', scrub: true }
    });
  });

  $$('.rv-up').forEach(el => gsap.from(el, {
    y: 36, opacity: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%', once: true }
  }));

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const st = { trigger: '#distance', start: 'top 60%', end: 'bottom 70%', scrub: 1 };
    gsap.to('#distA', { scale: .88, opacity: .35, ease: 'none', scrollTrigger: st });
    gsap.fromTo('#distB', { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)', ease: 'none',
      scrollTrigger: { trigger: '#distB', start: 'top 95%', end: 'top 35%', scrub: 1 }
    });
    gsap.from('.dist-line', { scaleY: 0, transformOrigin: 'top', ease: 'none', scrollTrigger: st });
  });

  $$('#mosaic .tile').forEach((t, i) => gsap.from(t, {
    y: 44, opacity: 0, duration: .9, delay: (i % 3) * .08, ease: 'power3.out',
    scrollTrigger: { trigger: t, start: 'top 92%', once: true }
  }));
  $$('#mosaic .tile img').forEach(im => gsap.fromTo(im, { scale: 1.18 }, {
    scale: 1.02, ease: 'none',
    scrollTrigger: { trigger: im.closest('.tile'), start: 'top bottom', end: 'bottom top', scrub: true }
  }));

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.to('#howFill', {
      scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: '.how-wrap', start: 'top 65%', end: 'bottom 60%', scrub: .6 }
    });
    $$('[data-step]').forEach(s => ScrollTrigger.create({
      trigger: s, start: 'top 62%',
      onEnter: () => s.classList.add('active'), onLeaveBack: () => s.classList.remove('active')
    }));
  });

  mm.add('(min-width:1024px) and (prefers-reduced-motion: no-preference)', () => {
    const track = $('#expTrack'), pin = $('#expPin');
    gsap.to(track, {
      x: () => track.scrollWidth - pin.clientWidth + 40, ease: 'none',
      scrollTrigger: {
        trigger: pin, pin: true, scrub: 1, invalidateOnRefresh: true,
        end: () => '+=' + (track.scrollWidth - pin.clientWidth),
        onUpdate: s => { $('#expBar').style.transform = `scaleX(${s.progress})`; }
      }
    });
  });

  $$('.words-scrub').forEach(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(w => `<span class="w" style="opacity:.14">${w}</span>`).join(' ');
    gsap.to($$('.w', el), {
      opacity: 1, stagger: .06, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'top 45%', scrub: true }
    });
  });
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo('.s-quote .bg', { yPercent: -10 }, {
      yPercent: 10, ease: 'none',
      scrollTrigger: { trigger: '.s-quote', start: 'top bottom', end: 'bottom top', scrub: true }
    });
  });

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    $$('[data-prlx]').forEach(im => gsap.fromTo(im, { yPercent: -8 }, {
      yPercent: 8, ease: 'none',
      scrollTrigger: { trigger: im.closest('div'), start: 'top bottom', end: 'bottom top', scrub: true }
    }));
    gsap.fromTo('.final-word', { yPercent: 20 }, {
      yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: '#cta-final', start: 'top bottom', end: 'bottom bottom', scrub: true }
    });
    gsap.timeline({ scrollTrigger: { trigger: '#cta-final', start: 'top 70%', end: 'center center', scrub: 1 } })
      .fromTo('#fd1', { x: 120 }, { x: 0 }, 0).fromTo('#fd2', { x: -120 }, { x: 0 }, 0);
  });

  ScrollTrigger.refresh();
}

function init() {
  buildMosaic();
  buildExperiences();
  buildFaq();
  renderReceipt();
  initPerso();
  initPlanPreview();
  initHeader();
  initMagnetic();
  initHeroParallax();
  const mq = $('#marqueeInner');
  mq.innerHTML += mq.innerHTML + mq.innerHTML;
  refreshIcons();
  preloaderIntro();
  initScrollAnimations();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
else init();
