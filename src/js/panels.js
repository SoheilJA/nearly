import '@fontsource-variable/fraunces/standard.css';
import '@fontsource-variable/fraunces/standard-italic.css';
import '@fontsource-variable/vazirmatn/wght.css';
import '../styles/panels.css';
import { refreshIcons } from './icons.js';

const $ = (selector, root = document) => root.querySelector(selector);
const fa = value => Number(value).toLocaleString('fa-IR');
const money = value => `${fa(value)} تومان`;
const dateLabel = (offset = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    timeZone: 'Asia/Tehran', day: 'numeric', month: 'long',
  }).format(date);
};
const todayLabel = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  timeZone: 'Asia/Tehran', weekday: 'long', day: 'numeric', month: 'long',
}).format(new Date());
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));

const roles = {
  customer: {
    label: 'پنل مشتری',
    description: 'برنامه‌ریزی برای عزیزانت',
    person: 'سارا محمدی',
    initials: 'سم',
    city: 'ونکوور، کانادا',
    roleIcon: 'heart',
    greeting: 'سلام سارا،',
    headline: 'یک لحظهٔ قشنگ، در راه است.',
    intro: 'از اینجا می‌توانی برنامه‌هایت را ببینی و قدم‌به‌قدم در جریان هماهنگی بمانی.',
    nav: [
      ['overview', 'نمای کلی', 'layout-dashboard'],
      ['orders', 'برنامه‌های من', 'gift'],
      ['messages', 'پیام‌ها', 'message-circle', '2'],
      ['people', 'اطلاعات عزیزان', 'users-round'],
      ['settings', 'تنظیمات حساب', 'settings'],
    ],
  },
  operations: {
    label: 'پنل عملیات',
    description: 'هماهنگی با دقت، تا آخرین جزئیات',
    person: 'نیلوفر رضایی',
    initials: 'نر',
    city: 'تیم هماهنگی تهران',
    roleIcon: 'list-checks',
    greeting: 'صبح بخیر نیلوفر،',
    headline: 'امروز چند لحظهٔ مهم داریم.',
    intro: 'هماهنگی سفارش‌ها، تأمین‌کننده‌ها و جزئیات اجرا را از یکجا دنبال کن.',
    nav: [
      ['overview', 'نمای کلی', 'layout-dashboard'],
      ['orders', 'سفارش‌ها', 'clipboard-list', '5'],
      ['suppliers', 'تأمین‌کننده‌ها', 'store'],
      ['customers', 'مشتری‌ها', 'users-round'],
      ['messages', 'پیام‌ها', 'message-circle', '3'],
    ],
  },
  supplier: {
    label: 'پنل تأمین‌کننده',
    description: 'همراهِ ساختن تجربه‌های به‌یادماندنی',
    person: 'گلفروشی برگ',
    initials: 'ب',
    city: 'تهران، ایران',
    roleIcon: 'flower-2',
    greeting: 'روزت بخیر،',
    headline: 'سفارش‌های تازه برای رسیدگی.',
    intro: 'درخواست‌های تازه را بررسی کن و زمان آماده‌سازی و تحویل را به تیم اطلاع بده.',
    nav: [
      ['overview', 'نمای کلی', 'layout-dashboard'],
      ['requests', 'درخواست‌ها', 'package', '2'],
      ['deliveries', 'تحویل‌ها', 'truck'],
      ['profile', 'پروفایل کسب‌وکار', 'store'],
      ['messages', 'پیام‌ها', 'message-circle'],
    ],
  },
};

const initialOrders = [
  { id: 'NL-2048', name: 'تولدِ مامان', recipient: 'مریم محمدی', city: 'تهران', date: dateLabel(3), status: 'در انتظار تأیید تأمین‌کننده', amount: 4850000, image: 'photo-1464349095431-e9a21285b5f3', owner: 'customer' },
  { id: 'NL-2039', name: 'سالگردِ رمانتیک', recipient: 'آرمان کاظمی', city: 'اصفهان', date: dateLabel(7), status: 'در حال آماده‌سازی', amount: 7200000, image: 'photo-1464366400600-7168b8af9bc3', owner: 'customer' },
  { id: 'NL-2026', name: 'یک هدیهٔ بی‌بهانه', recipient: 'لیلا رضایی', city: 'شیراز', date: dateLabel(11), status: 'در انتظار تأیید تو', amount: 2350000, image: 'photo-1513885535751-8b9238bd345a', owner: 'customer' },
  { id: 'NL-2051', name: 'جشن کوچکِ تولد', recipient: 'آوا نادری', city: 'تهران', date: dateLabel(4), status: 'در انتظار هماهنگی', amount: 8650000, image: 'photo-1530103862676-de8c9debad1d', owner: 'operations' },
  { id: 'NL-2046', name: 'دسته‌گل و کارت', recipient: 'الهام رستگار', city: 'کرج', date: dateLabel(5), status: 'در انتظار پاسخ تأمین‌کننده', amount: 1850000, image: 'photo-1547514701-42782101795e', owner: 'operations' },
  { id: 'NL-2041', name: 'شامِ بی‌بهانه', recipient: 'نیما اکبری', city: 'تهران', date: dateLabel(6), status: 'هماهنگ‌شده', amount: 3900000, image: 'photo-1517248135467-4c7edcad34c4', owner: 'operations' },
  { id: 'NL-2052', name: 'دسته‌گل هلویی و کارت', recipient: 'برنامهٔ NEARLY', city: 'تهران', date: dateLabel(2), status: 'در انتظار بررسی', amount: 1850000, image: 'photo-1547514701-42782101795e', owner: 'supplier' },
  { id: 'NL-2053', name: 'دسته‌گل جشن خانوادگی', recipient: 'برنامهٔ NEARLY', city: 'کرج', date: dateLabel(5), status: 'در انتظار آماده‌سازی', amount: 2250000, image: 'photo-1513885535751-8b9238bd345a', owner: 'supplier' },
];

const suppliers = [
  { name: 'گلفروشی برگ', category: 'گل و دسته‌گل', city: 'تهران', response: 'پاسخ‌گو', quality: '۴٫۹', initials: 'ب', color: 'bg-rose/20 text-wine' },
  { name: 'شیرینی‌سرای ماه', category: 'کیک و دسر', city: 'تهران', response: 'پاسخ‌گو', quality: '۴٫۸', initials: 'م', color: 'bg-champagne/35 text-wine' },
  { name: 'آتلیه قاب', category: 'عکاسی و فیلم', city: 'اصفهان', response: 'بررسی همکاری', quality: '۴٫۷', initials: 'ق', color: 'bg-peach/35 text-plum' },
  { name: 'خانهٔ آرا', category: 'دکور و چیدمان', city: 'تهران', response: 'پاسخ‌گو', quality: '۴٫۹', initials: 'آ', color: 'bg-cream text-wine' },
];

const activities = [
  { icon: 'message-circle', color: 'bg-rose/20 text-wine', title: 'پیام تازه از نیلوفر', detail: 'دربارهٔ زمان تحویلِ سفارش NL-2048', time: '۱۲ دقیقه پیش' },
  { icon: 'check', color: 'bg-cream text-wine', title: 'جزئیات برنامه تأیید شد', detail: 'سالگردِ رمانتیک · سفارش NL-2039', time: 'دیروز، ۱۶:۴۰' },
  { icon: 'sparkles', color: 'bg-peach/35 text-plum', title: 'یک ایدهٔ تازه آماده است', detail: 'پیشنهاد هدیه بر اساس سلیقهٔ مریم', time: 'دیروز، ۱۰:۱۵' },
];

const state = {
  role: 'customer',
  page: 'overview',
  search: '',
  mobileNav: false,
  roleMenu: false,
  orders: [...initialOrders],
};

function icon(name, classes = 'size-5') {
  return `<i data-lucide="${name}" class="${classes}" aria-hidden="true"></i>`;
}

function toast(message) {
  const node = document.createElement('div');
  node.className = 'pointer-events-auto flex items-center gap-3 rounded-2xl border border-plum/10 bg-ivory px-4 py-3 text-sm font-medium text-plum shadow-xl shadow-plum/10';
  node.innerHTML = `${icon('info', 'size-4 shrink-0 text-coral')}<span>${escapeHtml(message)}</span>`;
  $('#toast-root').append(node);
  window.setTimeout(() => node.remove(), 3200);
}

function statusClass(status) {
  if (/آماده|هماهنگ|تأیید شد|تکمیل/.test(status)) return 'bg-emerald-50 text-emerald-800 ring-emerald-700/10';
  if (/در انتظار تأیید تو/.test(status)) return 'bg-rose/15 text-wine ring-wine/10';
  if (/پاسخ/.test(status)) return 'bg-amber-50 text-amber-800 ring-amber-700/10';
  return 'bg-cream text-wine ring-wine/10';
}

function statusBadge(status) {
  return `<span class="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${statusClass(status)}"><span class="size-1.5 rounded-full bg-current"></span>${escapeHtml(status)}</span>`;
}

function visibleOrders() {
  const query = state.search.trim().toLocaleLowerCase('fa-IR');
  return state.orders.filter(order => {
    const matchesRole = state.role === 'customer'
      ? order.owner === 'customer'
      : state.role === 'supplier'
        ? order.owner === 'supplier'
        : true;
    const matchesSearch = !query || [order.id, order.name, order.recipient, order.city, order.status].some(value => value.toLocaleLowerCase('fa-IR').includes(query));
    return matchesRole && matchesSearch;
  });
}

function navLink([key, label, symbol, count]) {
  const active = state.page === key;
  return `<button class="sidebar-link flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-start text-sm font-semibold text-wine/75 transition hover:bg-cream/80 hover:text-plum ${active ? 'active' : ''}" data-page="${key}" aria-current="${active ? 'page' : 'false'}">
    ${icon(symbol, 'size-[18px] shrink-0')}
    <span class="flex-1">${label}</span>
    ${count ? `<span class="grid size-5 place-items-center rounded-full bg-coral text-[10px] font-bold text-white">${count}</span>` : ''}
  </button>`;
}

function roleOptions() {
  return Object.entries(roles).map(([key, role]) => `<button data-role="${key}" class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition hover:bg-cream ${key === state.role ? 'bg-cream/70' : ''}">
    <span class="grid size-9 place-items-center rounded-xl bg-plum text-peach">${icon(role.roleIcon, 'size-4')}</span>
    <span class="min-w-0 flex-1"><b class="block text-sm text-plum">${role.label}</b><small class="block truncate text-xs text-taupe">${role.description}</small></span>
    ${key === state.role ? icon('check', 'size-4 text-wine') : ''}
  </button>`).join('');
}

function sidebar(role) {
  const nav = role.nav.map(navLink).join('');
  return `<aside class="fixed inset-y-0 right-0 z-40 flex w-[min(84vw,290px)] flex-col border-l border-plum/10 bg-ivory px-5 pb-5 pt-5 transition-transform duration-300 lg:translate-x-0 ${state.mobileNav ? 'translate-x-0' : 'translate-x-full'}" id="sidebar" aria-label="ناوبری پنل">
    <a href="../index.html" class="flex h-12 items-center gap-3 px-2" aria-label="بازگشت به صفحهٔ اصلی NEARLY">
      <span class="relative grid size-9 place-items-center rounded-full bg-plum"><i class="absolute left-[9px] size-2 rounded-full bg-rose"></i><i class="absolute right-[9px] size-2 rounded-full bg-coral"></i></span>
      <span class="font-display text-[1.75rem] italic leading-none text-plum">nearly</span>
      <span class="mr-auto rounded-full border border-plum/10 px-2 py-0.5 text-[9px] font-bold tracking-[.12em] text-taupe">PANEL</span>
    </a>

    <div class="relative mt-7">
      <button id="role-toggle" class="flex w-full items-center gap-3 rounded-2xl border border-plum/10 bg-white/55 p-3 text-start transition hover:border-rose/50 hover:bg-white" aria-expanded="${state.roleMenu}" aria-haspopup="true">
        <span class="grid size-10 shrink-0 place-items-center rounded-xl bg-plum text-peach">${icon(role.roleIcon, 'size-[18px]')}</span>
        <span class="min-w-0 flex-1"><b class="block truncate text-sm text-plum">${role.label}</b><small class="block truncate text-[11px] text-taupe">نمایش دمو · ${role.description}</small></span>
        ${icon('chevron-down', `size-4 text-taupe transition ${state.roleMenu ? 'rotate-180' : ''}`)}
      </button>
      ${state.roleMenu ? `<div class="absolute inset-x-0 top-[calc(100%+8px)] z-50 rounded-2xl border border-plum/10 bg-ivory p-2 shadow-2xl shadow-plum/10"><p class="px-2 pb-1 pt-1 text-[10px] font-bold tracking-wider text-taupe">نمایش پنل به‌عنوان</p>${roleOptions()}</div>` : ''}
    </div>

    <div class="mt-8 flex items-center justify-between px-2 text-[10px] font-bold tracking-[.15em] text-taupe"><span>فضای کاری</span><span class="font-display text-xs italic tracking-normal">NEARLY</span></div>
    <nav class="panel-scrollbar mt-3 grid gap-1 overflow-y-auto">${nav}</nav>

    <div class="mt-auto pt-5">
      <div class="panel-grid relative overflow-hidden rounded-2xl bg-plum p-4 text-ivory">
        <div class="relative z-10">
          <span class="mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold text-peach">${icon('sparkles', 'size-3.5')} با دقت، از دور</span>
          <p class="text-sm font-bold leading-7">فاصله را نمی‌شود برداشت؛<br>ولی می‌شود پر کرد.</p>
          <span class="mt-3 block font-display text-xs italic text-ivory/45">Love, delivered thoughtfully.</span>
        </div>
        <span class="absolute -bottom-12 -left-3 font-display text-8xl italic text-white/[.045]">n</span>
      </div>
      <button data-action="support" class="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-wine/75 transition hover:bg-cream/80">${icon('circle-help', 'size-[18px]')} پشتیبانی <span class="mr-auto text-[10px] font-normal text-taupe">به‌زودی</span></button>
    </div>
  </aside>`;
}

function header(role) {
  return `<header class="sticky top-0 z-30 flex h-[76px] items-center gap-3 border-b border-plum/10 bg-ivory/90 px-4 backdrop-blur-xl sm:px-7 lg:px-10">
    <button id="mobile-menu" class="grid size-10 shrink-0 place-items-center rounded-xl border border-plum/10 text-plum lg:hidden" aria-label="باز کردن منو">${icon('menu', 'size-5')}</button>
    <div class="hidden min-w-0 items-center gap-2 text-xs text-taupe sm:flex"><span>NEARLY</span><span class="text-rose">/</span><span class="truncate font-semibold text-plum">${role.label}</span><span class="text-rose">/</span><span class="truncate">${pageLabel(role)}</span></div>
    <label class="relative mr-auto hidden w-full max-w-[300px] md:block">
      <span class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-taupe">${icon('search', 'size-4')}</span>
      <input id="global-search" type="search" value="${escapeHtml(state.search)}" placeholder="جست‌وجوی سفارش یا نام…" class="w-full rounded-xl border border-plum/10 bg-white/65 py-2.5 pe-10 ps-4 text-xs text-plum placeholder:text-taupe/75 focus:border-rose focus:bg-white" aria-label="جست‌وجو" />
      <kbd class="absolute left-2.5 top-1/2 hidden -translate-y-1/2 rounded-md border border-plum/10 px-1.5 py-0.5 text-[9px] text-taupe xl:block">⌘ K</kbd>
    </label>
    <button class="relative grid size-10 shrink-0 place-items-center rounded-xl border border-plum/10 bg-white/55 text-wine transition hover:bg-white" data-action="notifications" aria-label="اعلان‌ها">${icon('bell', 'size-[18px]')}<span class="absolute right-2 top-2 size-1.5 rounded-full bg-coral ring-2 ring-ivory"></span></button>
    <span class="hidden h-8 w-px bg-plum/10 sm:block"></span>
    <button class="flex min-w-0 items-center gap-2.5 rounded-xl p-1.5 text-start transition hover:bg-cream/70" data-action="profile">
      <span class="grid size-9 shrink-0 place-items-center rounded-xl bg-cream text-xs font-extrabold text-plum">${role.initials}</span>
      <span class="hidden min-w-0 lg:block"><b class="block max-w-32 truncate text-xs text-plum">${role.person}</b><small class="block max-w-32 truncate text-[10px] text-taupe">${role.city}</small></span>
      ${icon('chevron-down', 'hidden size-3.5 text-taupe lg:block')}
    </button>
  </header>`;
}

function pageLabel(role) {
  return role.nav.find(([key]) => key === state.page)?.[1] || 'نمای کلی';
}

function pageHeading(role) {
  const content = {
    overview: [role.greeting, role.headline, role.intro],
    orders: ['پیگیری با خیالِ راحت،', role.nav.find(([key]) => key === 'orders')?.[1] || role.nav.find(([key]) => key === 'requests')?.[1], 'همه‌چیز، از آخرین وضعیت تا قدم بعدی، همین‌جاست.'],
    requests: ['درخواست‌های تازه،', 'با دقت بررسی کن.', 'جزئیات سفارش‌ها و زمان موردنیاز را ببین و وضعیت را به تیم اطلاع بده.'],
    deliveries: ['روز اجرا،', 'همه‌چیز سرِ وقت.', 'تحویل‌های پیش رو و آخرین هماهنگی‌ها را مرور کن.'],
    messages: ['یک گفت‌وگوی روشن،', 'نیمی از مسیر است.', 'پیام‌های مربوط به هماهنگی را از اینجا دنبال کن.'],
    suppliers: ['همراه‌های محلی،', 'برای لحظه‌های مهم.', 'وضعیت همکاری و دسته‌بندی خدمت‌رسان‌ها را مرور کن.'],
    customers: ['آدم‌های پشتِ هر برنامه،', 'همیشه مهم‌اند.', 'اطلاعات هماهنگی و برنامه‌های در حال پیگیری را یکجا ببین.'],
    people: ['جزئیاتِ شخصی،', 'تجربه را نزدیک‌تر می‌کند.', 'سلیقه‌ها و یادداشت‌های عزیزانت را برای برنامه‌های بعدی نگه دار.'],
    profile: ['پروفایل تو،', 'برای هماهنگی بهتر.', 'اطلاعات کسب‌وکار و محدودهٔ خدماتت را مرور کن.'],
    settings: ['تنظیمات حساب،', 'به سلیقهٔ خودت.', 'اطلاعات نمایشی حساب و تنظیمات اعلان را مدیریت کن.'],
  };
  return content[state.page] || content.overview;
}

function statCard({ label, value, note, icon: symbol, accent, trend }) {
  return `<article class="rounded-2xl border border-plum/[.08] bg-white/75 p-4 shadow-[0_8px_30px_-25px_rgba(68,38,56,.45)] sm:p-5">
    <div class="flex items-start justify-between gap-3"><div><p class="text-xs font-semibold text-taupe">${label}</p><p class="mt-2 font-display text-[2rem] font-medium leading-none tracking-tight text-plum">${value}</p></div><span class="grid size-10 place-items-center rounded-xl ${accent}">${icon(symbol, 'size-[18px]')}</span></div>
    <div class="mt-4 flex items-center justify-between gap-2"><span class="text-[11px] text-taupe">${note}</span><span class="rounded-full bg-cream/80 px-2 py-1 text-[10px] font-bold text-wine">${trend}</span></div>
  </article>`;
}

function metricCards(role) {
  if (state.role === 'customer') return [
    statCard({ label: 'برنامه‌های فعال', value: '۰۳', note: 'در حال هماهنگی', icon: 'gift', accent: 'bg-rose/15 text-wine', trend: 'همهٔ جزئیات' }),
    statCard({ label: 'قدم بعدی', value: '۰۱', note: 'تأیید یک پیشنهاد', icon: 'check', accent: 'bg-peach/30 text-plum', trend: 'نیاز به توجه' }),
    statCard({ label: 'پیام تازه', value: '۰۲', note: 'از تیم هماهنگی', icon: 'message-circle', accent: 'bg-champagne/30 text-wine', trend: 'پاسخ‌گو هستیم' }),
  ].join('');
  if (state.role === 'operations') return [
    statCard({ label: 'در جریان هماهنگی', value: '۱۲', note: 'همهٔ شهرها', icon: 'clipboard-list', accent: 'bg-rose/15 text-wine', trend: '+۳ امروز' }),
    statCard({ label: 'منتظر پاسخ', value: '۰۵', note: 'تأمین‌کننده یا مشتری', icon: 'clock-3', accent: 'bg-peach/30 text-plum', trend: '۲ فوری' }),
    statCard({ label: 'اجرای این هفته', value: '۰۸', note: 'در ۳ شهر', icon: 'calendar-days', accent: 'bg-champagne/30 text-wine', trend: 'برنامه‌ریزی‌شده' }),
  ].join('');
  return [
    statCard({ label: 'درخواست تازه', value: '۰۲', note: 'نیازمند بررسی', icon: 'package', accent: 'bg-rose/15 text-wine', trend: 'تازه رسیده' }),
    statCard({ label: 'تحویل این هفته', value: '۰۶', note: 'در شهر تهران', icon: 'truck', accent: 'bg-peach/30 text-plum', trend: 'زمان‌بندی‌شده' }),
    statCard({ label: 'امتیاز همکاری', value: '۴٫۹', note: 'از ۵ · نمونه', icon: 'sparkles', accent: 'bg-champagne/30 text-wine', trend: 'عالیه' }),
  ].join('');
}

function orderRow(order, actions = false) {
  return `<tr class="group border-t border-plum/[.07] transition hover:bg-cream/40" data-order-row>
    <td class="px-4 py-4"><div class="flex min-w-[190px] items-center gap-3"><img src="${new URL(`../assets/images/${order.image}.webp`, import.meta.url).href}" alt="" class="size-11 rounded-xl object-cover" loading="lazy"><span><b class="block text-xs font-bold text-plum">${escapeHtml(order.name)}</b><small class="mt-0.5 block text-[10px] text-taupe">${escapeHtml(order.id)} · ${escapeHtml(order.recipient)}</small></span></div></td>
    <td class="whitespace-nowrap px-4 py-4 text-xs text-wine/80">${escapeHtml(order.city)}</td>
    <td class="whitespace-nowrap px-4 py-4 text-xs text-wine/80">${escapeHtml(order.date)}</td>
    <td class="min-w-[150px] px-4 py-4">${statusBadge(order.status)}</td>
    ${state.role !== 'supplier' ? `<td class="whitespace-nowrap px-4 py-4 text-xs font-bold text-plum">${money(order.amount)}</td>` : ''}
    <td class="whitespace-nowrap px-4 py-4 text-left"><button class="rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-wine transition hover:bg-plum hover:text-ivory" data-order="${escapeHtml(order.id)}" data-order-action="${actions ? 'advance' : 'detail'}">${actions ? 'بررسی' : 'جزئیات'}</button></td>
  </tr>`;
}

function ordersTable(orders, { actions = false, compact = false } = {}) {
  const shown = compact ? orders.slice(0, 3) : orders;
  return `<div class="panel-scrollbar overflow-x-auto">
    <table class="w-full min-w-[700px] border-separate border-spacing-0 text-right ${state.role === 'supplier' ? 'min-w-[610px]' : ''}">
      <thead><tr class="text-[10px] font-bold tracking-wide text-taupe"><th class="px-4 pb-3 text-right">${state.role === 'supplier' ? 'درخواست' : 'برنامه'}</th><th class="px-4 pb-3 text-right">${state.role === 'supplier' ? 'منطقه' : 'شهر'}</th><th class="px-4 pb-3 text-right">${state.role === 'supplier' ? 'زمان آماده‌سازی' : 'تاریخ اجرا'}</th><th class="px-4 pb-3 text-right">وضعیت</th>${state.role !== 'supplier' ? '<th class="px-4 pb-3 text-right">مبلغ نمونه</th>' : ''}<th class="px-4 pb-3 text-left">${actions ? 'اقدام' : 'پیگیری'}</th></tr></thead>
      <tbody>${shown.length ? shown.map(order => orderRow(order, actions)).join('') : `<tr><td colspan="6" class="border-t border-plum/[.07] py-12 text-center text-sm text-taupe">موردی با این جست‌وجو پیدا نشد.</td></tr>`}</tbody>
    </table>
  </div>`;
}

function sectionCard(title, subtitle, content, action = '') {
  return `<section class="overflow-hidden rounded-2xl border border-plum/[.08] bg-white/75 shadow-[0_8px_30px_-25px_rgba(68,38,56,.45)]">
    <div class="flex flex-wrap items-center justify-between gap-3 px-4 pb-4 pt-5 sm:px-5"><div><h2 class="text-sm font-extrabold text-plum">${title}</h2><p class="mt-1 text-[11px] text-taupe">${subtitle}</p></div>${action}</div>
    ${content}
  </section>`;
}

function activityList() {
  return `<div class="grid divide-y divide-plum/[.07] px-4 sm:px-5">${activities.map(item => `<div class="flex gap-3 py-4"><span class="grid size-9 shrink-0 place-items-center rounded-xl ${item.color}">${icon(item.icon, 'size-4')}</span><div class="min-w-0 flex-1"><p class="text-xs font-bold text-plum">${item.title}</p><p class="mt-1 truncate text-[11px] text-taupe">${item.detail}</p></div><time class="whitespace-nowrap text-[10px] text-taupe">${item.time}</time></div>`).join('')}</div>`;
}

function journeyCard() {
  const stages = [
    ['جزئیات برنامه', 'تأیید شده', true],
    ['هماهنگی محلی', 'در حال پیگیری', true],
    ['تأیید نهایی', 'قدم بعدی', false],
    ['روزِ غافلگیری', '۲۴ آبان', false],
  ];
  return `<div class="px-4 pb-5 sm:px-5"><div class="relative grid grid-cols-4 gap-2 before:absolute before:right-[12%] before:left-[12%] before:top-3 before:h-px before:bg-plum/10 sm:before:right-[13%] sm:before:left-[13%]">${stages.map(([title, subtitle, done]) => `<div class="relative z-10 flex flex-col items-center text-center"><span class="grid size-6 place-items-center rounded-full ${done ? 'bg-plum text-peach' : 'border border-plum/15 bg-ivory text-taupe'}">${done ? icon('check', 'size-3.5') : '<span class="size-1.5 rounded-full bg-current"></span>'}</span><b class="mt-2 text-[10px] leading-5 text-plum sm:text-xs">${title}</b><small class="mt-0.5 text-[9px] text-taupe sm:text-[10px]">${subtitle}</small></div>`).join('')}</div></div>`;
}

function supplierStack() {
  return `<div class="grid gap-3 px-4 pb-5 sm:grid-cols-2 sm:px-5">${suppliers.slice(0, 3).map(vendor => `<div class="flex items-center gap-3 rounded-xl border border-plum/[.07] bg-ivory/60 p-3"><span class="grid size-10 shrink-0 place-items-center rounded-xl ${vendor.color} text-sm font-extrabold">${vendor.initials}</span><span class="min-w-0 flex-1"><b class="block truncate text-xs text-plum">${vendor.name}</b><small class="mt-1 block truncate text-[10px] text-taupe">${vendor.category} · ${vendor.city}</small></span><span class="text-[10px] font-bold text-emerald-800">${vendor.response}</span></div>`).join('')}</div>`;
}

function attentionCard() {
  if (state.role === 'customer') {
    const nextOrder = state.orders.find(order => order.id === 'NL-2048');
    return `<div class="flex h-full flex-col overflow-hidden rounded-2xl bg-plum p-5 text-ivory shadow-[0_20px_45px_-32px_rgba(68,38,56,.75)] sm:p-6"><div class="flex items-center justify-between"><span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.06] px-3 py-1.5 text-[10px] font-semibold text-ivory/80">${icon('sparkles', 'size-3.5 text-peach')} لحظهٔ بعدی</span><span class="font-display text-xs italic text-ivory/45">01 / 03</span></div><h2 class="mt-5 text-xl font-extrabold">تولدِ مامان</h2><p class="mt-1 text-xs text-ivory/60">یک دسته‌گل و کیک با سلیقهٔ خودش</p><div class="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.055] p-3"><span class="grid size-10 place-items-center rounded-xl bg-peach/15 text-peach">${icon('calendar-days', 'size-5')}</span><span><b class="block text-sm">${nextOrder?.date || dateLabel(3)}</b><small class="text-[10px] text-ivory/55">تهران · زمان محلی</small></span><span class="mr-auto text-xs font-semibold text-peach">۳ روز مانده</span></div><div class="mt-auto pt-5"><button data-order="NL-2048" data-order-action="detail" class="flex w-full items-center justify-between rounded-xl bg-peach px-4 py-3 text-xs font-extrabold text-plum transition hover:bg-ivory"><span>دیدنِ جزئیات برنامه</span>${icon('arrow-left', 'size-4')}</button><p class="mt-3 text-center text-[10px] text-ivory/40">هر مرحله را شفاف با تو در میان می‌گذاریم.</p></div></div>`;
  }
  if (state.role === 'operations') return `<div class="overflow-hidden rounded-2xl border border-plum/[.08] bg-white/75"><div class="flex items-center justify-between px-4 pb-3 pt-5"><div><h2 class="text-sm font-extrabold text-plum">نیازمند توجه</h2><p class="mt-1 text-[11px] text-taupe">اولویت‌های نزدیکِ امروز</p></div><span class="grid size-8 place-items-center rounded-xl bg-coral/10 text-coral">${icon('bell', 'size-4')}</span></div><div class="grid divide-y divide-plum/[.07] px-4 pb-1">${[['clock', 'پاسخِ شیرینی‌سرای ماه', 'سفارش NL-2051 · تا ۱۲:۳۰', 'bg-peach/30 text-plum'], ['message-circle', 'تأیید جزئیات از مشتری', 'سفارش NL-2046 · ۲ ساعت', 'bg-rose/15 text-wine'], ['map-pin', 'بررسی محدودهٔ ارسال', 'سفارش NL-2041 · امروز', 'bg-champagne/30 text-wine']].map(([i, title, note, color]) => `<button data-action="attention" class="flex w-full items-center gap-3 py-3 text-start transition hover:bg-cream/40"><span class="grid size-9 shrink-0 place-items-center rounded-xl ${color}">${icon(i, 'size-4')}</span><span class="min-w-0 flex-1"><b class="block truncate text-[11px] text-plum">${title}</b><small class="mt-1 block truncate text-[10px] text-taupe">${note}</small></span>${icon('arrow-left', 'size-3.5 text-taupe')}</button>`).join('')}</div></div>`;
  return `<div class="overflow-hidden rounded-2xl border border-plum/[.08] bg-white/75"><div class="flex items-center justify-between px-4 pb-3 pt-5"><div><h2 class="text-sm font-extrabold text-plum">روزهای شلوغِ پیش رو</h2><p class="mt-1 text-[11px] text-taupe">تحویل‌های هفتهٔ جاری</p></div><span class="grid size-8 place-items-center rounded-xl bg-peach/30 text-wine">${icon('calendar-days', 'size-4')}</span></div><div class="grid grid-cols-7 gap-1 px-4 pb-3">${['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((day, index) => `<div class="flex flex-col items-center gap-2 rounded-xl py-2 ${index === 3 ? 'bg-plum text-ivory' : 'text-taupe'}"><span class="text-[9px]">${day}</span><b class="text-xs">${fa(index + 21)}</b>${[1, 3, 5].includes(index) ? '<span class="size-1 rounded-full bg-coral"></span>' : '<span class="size-1 rounded-full bg-transparent"></span>'}</div>`).join('')}</div><div class="mx-4 mb-4 flex items-center gap-2 rounded-xl bg-cream/60 px-3 py-2.5 text-[10px] text-wine">${icon('info', 'size-3.5 shrink-0')} ۶ تحویل تا پایان هفته در انتظار هماهنگی</div></div>`;
}

function dashboard(role) {
  const orders = visibleOrders();
  const action = `<button data-page="${state.role === 'customer' ? 'orders' : state.role === 'supplier' ? 'requests' : 'orders'}" class="inline-flex items-center gap-1 text-[11px] font-bold text-wine transition hover:text-coral">دیدن همه ${icon('arrow-left', 'size-3.5')}</button>`;
  const title = state.role === 'supplier' ? 'درخواست‌های تازه' : state.role === 'operations' ? 'سفارش‌های در جریان' : 'برنامه‌های اخیرت';
  const subtitle = state.role === 'supplier' ? 'درخواست‌های هم‌خوان با خدمات تو' : 'وضعیت آخرین برنامه‌ها را یک‌جا ببین';
  const table = sectionCard(title, subtitle, ordersTable(orders, { actions: state.role !== 'customer', compact: true }), action);
  return `<div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">${metricCards(role)}</div>
    <div class="mt-5 grid gap-4 xl:grid-cols-[minmax(0,1.45fr)_minmax(285px,.75fr)]">
      <div class="grid content-start gap-4">${table}${sectionCard('تازه چه خبر؟', 'آخرین اتفاق‌های برنامه‌های تو', activityList())}</div>
      <div class="grid content-start gap-4">${attentionCard()}${state.role === 'operations' ? sectionCard('تأمین‌کننده‌های همراه', 'وضعیت شبکهٔ محلی', supplierStack(), `<button data-page="suppliers" class="text-[11px] font-bold text-wine">همه</button>`) : state.role === 'customer' ? sectionCard('مسیرِ غافلگیری', 'تولدِ مامان · سفارش NL-2048', journeyCard()) : sectionCard('امتیازهای مشتری‌ها', 'آخرین بازخوردهای ثبت‌شده · نمونه', `<div class="px-5 pb-5"><div class="flex items-center gap-3 rounded-xl bg-cream/60 p-3"><span class="font-display text-3xl text-plum">۴٫۹</span><span><span class="block text-xs font-bold text-plum">همکاریِ دلگرم‌کننده</span><small class="text-[10px] text-taupe">بر پایهٔ ۲۴ بازخورد نمونه</small></span><span class="mr-auto text-champagne">★★★★★</span></div></div>`)}</div>
    </div>`;
}

function fullOrdersPage(role) {
  let orders = visibleOrders();
  return `<div class="mb-5 flex flex-wrap items-center justify-between gap-3"><div class="flex flex-wrap gap-2"><button class="rounded-full bg-plum px-3.5 py-2 text-[11px] font-bold text-ivory" data-filter="all">همه</button><button class="rounded-full border border-plum/10 bg-white/70 px-3.5 py-2 text-[11px] font-semibold text-wine" data-filter="pending">نیازمند اقدام</button><button class="rounded-full border border-plum/10 bg-white/70 px-3.5 py-2 text-[11px] font-semibold text-wine" data-filter="active">در جریان</button></div>${state.role === 'customer' ? '<button data-action="new-plan" class="inline-flex items-center gap-2 rounded-xl bg-plum px-4 py-2.5 text-xs font-bold text-ivory shadow-lg shadow-plum/10 transition hover:bg-wine"><i data-lucide="plus" class="size-4"></i> برنامهٔ تازه</button>' : ''}</div>
    <div id="filter-summary" class="mb-3 hidden rounded-xl border border-plum/10 bg-white/65 px-4 py-3 text-xs text-wine"></div>
    ${sectionCard(state.role === 'supplier' ? 'درخواست‌های قابل بررسی' : role.nav.find(([key]) => key === state.page)?.[1] || 'سفارش‌ها', 'اطلاعات و مبالغ این صفحه صرفاً برای نمایش هستند.', ordersTable(orders, { actions: state.role !== 'customer' }))}`;
}

function messagesPage() {
  return `<div class="grid gap-4 lg:grid-cols-[.85fr_1.4fr]">
    <section class="overflow-hidden rounded-2xl border border-plum/[.08] bg-white/75"><div class="border-b border-plum/[.07] p-4"><p class="text-sm font-extrabold text-plum">گفت‌وگوها</p><p class="mt-1 text-[11px] text-taupe">پیام‌های مرتبط با برنامه‌ها</p></div>${[['ن', 'نیلوفر · تیم هماهنگی', 'برای انتخاب گل، عکس‌ها را فرستادم.', '۱۲ دقیقه', true], ['م', 'مریم · عزیزت', 'چه روز قشنگی بود…', 'دیروز', false], ['ب', 'گلفروشی برگ', 'زمان آماده‌سازی تأیید شد.', '۲ روز', false]].map(([initials, name, text, time, unread]) => `<button data-message="${escapeHtml(name)}" class="flex w-full items-center gap-3 border-b border-plum/[.06] px-4 py-4 text-start transition hover:bg-cream/40"><span class="grid size-10 shrink-0 place-items-center rounded-xl ${unread ? 'bg-plum text-peach' : 'bg-cream text-wine'} text-xs font-bold">${initials}</span><span class="min-w-0 flex-1"><b class="block truncate text-xs text-plum">${name}</b><small class="mt-1 block truncate text-[10px] text-taupe">${text}</small></span><span class="self-start text-[9px] text-taupe">${time}</span>${unread ? '<i class="size-1.5 rounded-full bg-coral"></i>' : ''}</button>`).join('')}</section>
    <section class="flex min-h-[440px] flex-col overflow-hidden rounded-2xl border border-plum/[.08] bg-white/75"><div class="flex items-center gap-3 border-b border-plum/[.07] p-4"><span class="grid size-10 place-items-center rounded-xl bg-plum text-peach">${icon(state.role === 'supplier' ? 'users-round' : 'message-circle', 'size-5')}</span><span><b class="block text-xs text-plum">گفت‌وگو دربارهٔ NL-2048</b><small class="text-[10px] text-taupe">هماهنگیِ تولدِ مامان</small></span><span class="mr-auto">${statusBadge('پاسخ‌گو')}</span></div><div class="flex-1 space-y-4 p-4 sm:p-6"><div class="max-w-[85%] rounded-2xl rounded-tr-sm bg-cream/70 p-3.5 text-xs leading-7 text-wine">برای دسته‌گل، رنگ‌های گرم و گل‌های فصلی را در نظر گرفتیم. عکس‌های نمونه را هم فرستادم تا انتخاب راحت‌تر باشد.<small class="mt-2 block text-left text-[9px] text-taupe">دیروز · ۱۶:۴۰</small></div><div class="mr-auto max-w-[85%] rounded-2xl rounded-tl-sm bg-plum p-3.5 text-xs leading-7 text-ivory">چه خوب! رزهای هلویی را بیشتر دوست دارد. لطفاً همان را در نظر بگیرید.<small class="mt-2 block text-left text-[9px] text-ivory/50">دیروز · ۱۷:۱۲</small></div><div class="max-w-[85%] rounded-2xl rounded-tr-sm bg-cream/70 p-3.5 text-xs leading-7 text-wine">حتماً سارا جان؛ این سلیقه را برای هماهنگی ثبت کردم.<small class="mt-2 block text-left text-[9px] text-taupe">امروز · ۰۹:۲۶</small></div></div><form id="message-form" class="flex items-center gap-2 border-t border-plum/[.07] p-3 sm:p-4"><input name="message" required placeholder="پیامت را بنویس…" class="min-w-0 flex-1 rounded-xl border border-plum/10 bg-ivory px-4 py-3 text-xs placeholder:text-taupe/75" /><button class="grid size-11 shrink-0 place-items-center rounded-xl bg-plum text-ivory transition hover:bg-wine" aria-label="ارسال پیام">${icon('send', 'size-4')}</button></form></section>
  </div>`;
}

function directoryPage() {
  if (state.page === 'suppliers') return sectionCard('شبکهٔ تأمین‌کننده‌ها', 'همکارهای محلی بر اساس دسته‌بندی و شهر', `<div class="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3 sm:p-5">${suppliers.map(vendor => `<article class="rounded-2xl border border-plum/[.08] bg-ivory/70 p-4"><div class="flex items-center gap-3"><span class="grid size-11 place-items-center rounded-xl ${vendor.color} text-sm font-extrabold">${vendor.initials}</span><span class="min-w-0 flex-1"><b class="block truncate text-sm text-plum">${vendor.name}</b><small class="text-[10px] text-taupe">${vendor.category}</small></span><span class="text-xs font-bold text-champagne">★ ${vendor.quality}</span></div><div class="mt-4 flex items-center justify-between border-t border-plum/[.07] pt-3 text-[10px]"><span class="inline-flex items-center gap-1.5 text-wine">${icon('map-pin', 'size-3.5')}${vendor.city}</span><span class="text-emerald-800">${vendor.response}</span></div></article>`).join('')}</div>`);
  const people = [['مریم محمدی', 'مامان · تهران', 'عاشقِ رزهای هلویی و یادداشت‌های دست‌نویس', 'م'], ['آرمان کاظمی', 'شریک زندگی · اصفهان', 'علاقه‌مند به تجربه‌های دونفره و موسیقی زنده', 'آ'], ['لیلا رضایی', 'دوست · شیراز', 'گل‌های مینیمال و کتاب‌های شعر', 'ل']];
  return sectionCard(state.page === 'customers' ? 'مشتری‌های در جریان' : 'عزیزانت', state.page === 'customers' ? 'اطلاعات تماس در نسخهٔ واقعی محافظت می‌شود.' : 'سلیقه‌هایی که برای نزدیک‌تر شدن، به یاد می‌مانند.', `<div class="grid divide-y divide-plum/[.07] px-4 sm:px-5">${people.map(([name, relation, note, initials]) => `<article class="flex flex-wrap items-center gap-3 py-4"><span class="grid size-11 shrink-0 place-items-center rounded-xl bg-cream text-sm font-bold text-plum">${initials}</span><span class="min-w-0 flex-1"><b class="block text-xs text-plum">${name}</b><small class="mt-1 block text-[10px] text-taupe">${relation}</small></span><span class="w-full text-[11px] text-wine/80 sm:w-auto sm:max-w-[280px]">${note}</span><button data-action="edit" class="rounded-lg px-3 py-2 text-[10px] font-bold text-wine hover:bg-cream">ویرایش</button></article>`).join('')}</div>`, `<button data-action="new-person" class="inline-flex items-center gap-1 text-[11px] font-bold text-wine">${icon('plus', 'size-3.5')} افزودن</button>`);
}

function settingsPage(role) {
  return `<div class="grid gap-4 lg:grid-cols-[1.25fr_.75fr]">
    ${sectionCard('اطلاعات پایه', 'نمایش اطلاعات ساختگی برای معرفی تجربهٔ پنل', `<form id="profile-form" class="grid gap-4 p-4 sm:grid-cols-2 sm:p-5"><label class="grid gap-1.5 text-[11px] font-bold text-wine">نام نمایشی<input name="name" value="${role.person}" class="rounded-xl border border-plum/10 bg-ivory px-3 py-2.5 text-xs font-normal text-plum" /></label><label class="grid gap-1.5 text-[11px] font-bold text-wine">ایمیل<input name="email" value="sara@example.com" type="email" class="rounded-xl border border-plum/10 bg-ivory px-3 py-2.5 text-xs font-normal text-plum" /></label><label class="grid gap-1.5 text-[11px] font-bold text-wine">شهر یا موقعیت<input name="city" value="${role.city}" class="rounded-xl border border-plum/10 bg-ivory px-3 py-2.5 text-xs font-normal text-plum" /></label><label class="grid gap-1.5 text-[11px] font-bold text-wine">زبان پنل<select class="rounded-xl border border-plum/10 bg-ivory px-3 py-2.5 text-xs font-normal text-plum"><option>فارسی</option><option>English · به‌زودی</option></select></label><div class="sm:col-span-2"><button class="rounded-xl bg-plum px-4 py-2.5 text-xs font-bold text-ivory transition hover:bg-wine">ذخیرهٔ نمایشی</button></div></form>`)}
    ${sectionCard('اعلان‌ها', 'انتخاب نوع به‌روزرسانی‌ها', `<div class="grid gap-4 p-4 sm:p-5">${[['به‌روزرسانی سفارش', 'تغییر وضعیت برنامه‌ها'], ['پیام تازه', 'پیام تیم و تأمین‌کننده‌ها'], ['پیشنهادهای شخصی', 'ایده‌های مناسبتی برای عزیزانت']].map(([title, note], index) => `<label class="flex cursor-pointer items-start gap-3"><input type="checkbox" ${index < 2 ? 'checked' : ''} class="mt-1 accent-[#442638]" /><span><b class="block text-xs text-plum">${title}</b><small class="mt-1 block text-[10px] text-taupe">${note}</small></span></label>`).join('')}</div>`)}
  </div>`;
}

function profilePage(role) {
  return `<div class="grid gap-4 xl:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
    <section class="rounded-2xl border border-plum/[.08] bg-white/75 p-5 sm:p-7"><div class="flex items-center gap-4"><span class="grid size-16 place-items-center rounded-2xl bg-plum text-lg font-bold text-peach">${role.initials}</span><span><b class="block text-lg text-plum">${role.person}</b><small class="mt-1 block text-xs text-taupe">${role.label} · ${role.city}</small></span></div><div class="mt-6 border-t border-plum/[.07] pt-5"><span class="text-[10px] font-bold text-taupe">وضعیت حساب نمایشی</span><div class="mt-2 flex items-center gap-2 text-xs font-bold text-emerald-800">${icon('check', 'size-4')} آمادهٔ نمایش</div><p class="mt-4 text-xs leading-7 text-taupe">اطلاعات این پنل ساختگی است و فقط برای نمایش تجربهٔ کاربری استفاده می‌شود.</p></div><button data-action="edit" class="mt-5 w-full rounded-xl border border-plum/10 bg-ivory py-2.5 text-xs font-bold text-wine transition hover:bg-cream">ویرایش اطلاعات</button></section>
    ${sectionCard('پروفایل کسب‌وکار', 'اطلاعات نمایشی برای هماهنگی خدمات محلی', `<div class="grid gap-4 p-5 sm:grid-cols-2"><div><small class="text-[10px] text-taupe">نام مجموعه</small><b class="mt-1 block text-xs text-plum">گلفروشی برگ</b></div><div><small class="text-[10px] text-taupe">دسته‌بندی</small><b class="mt-1 block text-xs text-plum">گل و دسته‌گل</b></div><div><small class="text-[10px] text-taupe">شهرهای تحت پوشش</small><b class="mt-1 block text-xs text-plum">تهران، کرج</b></div><div><small class="text-[10px] text-taupe">ساعات پاسخ‌گویی</small><b class="mt-1 block text-xs text-plum">شنبه تا پنج‌شنبه · ۹ تا ۱۸</b></div><div class="sm:col-span-2"><small class="text-[10px] text-taupe">معرفی</small><b class="mt-1 block text-xs leading-6 text-plum">دسته‌گل‌های فصلی با بسته‌بندی و کارت‌های شخصی‌سازی‌شده.</b></div></div>`, `<button data-action="edit" class="text-[11px] font-bold text-wine">ویرایش</button>`)}
  </div>`;
}

function pageContent(role) {
  if (state.page === 'overview') return dashboard(role);
  if (['orders', 'requests', 'deliveries'].includes(state.page)) return fullOrdersPage(role);
  if (state.page === 'messages') return messagesPage();
  if (['suppliers', 'customers', 'people'].includes(state.page)) return directoryPage();
  if (state.page === 'settings') return settingsPage(role);
  if (state.page === 'profile') return profilePage(role);
  return dashboard(role);
}

function orderDialog() {
  return `<dialog id="order-dialog" class="demo-dialog m-auto w-[min(94vw,560px)] rounded-[26px] border border-plum/10 bg-ivory p-0 text-plum shadow-2xl shadow-charcoal/20">
    <form id="new-order-form" class="p-5 sm:p-7"><div class="flex items-start justify-between gap-4"><div><span class="inline-flex items-center gap-1.5 text-[10px] font-bold text-wine">${icon('sparkles', 'size-3.5')} شروع یک لحظهٔ قشنگ</span><h2 class="mt-2 text-xl font-extrabold">برنامهٔ تازه بساز</h2><p class="mt-1 text-xs text-taupe">این فرم فقط یک نمونهٔ نمایشی در مرورگر ایجاد می‌کند.</p></div><button type="button" data-close-dialog class="grid size-9 place-items-center rounded-xl border border-plum/10 text-taupe hover:bg-cream" aria-label="بستن">${icon('x', 'size-4')}</button></div><div class="mt-6 grid gap-4 sm:grid-cols-2"><label class="grid gap-1.5 text-[11px] font-bold text-wine">برای چه مناسبتی؟<select name="occasion" required class="rounded-xl border border-plum/10 bg-white px-3 py-3 text-xs text-plum"><option>تولد</option><option>سالگرد</option><option>تشکر و قدردانی</option><option>فقط دلم برایش تنگ شده</option></select></label><label class="grid gap-1.5 text-[11px] font-bold text-wine">نام عزیزت<input name="recipient" required placeholder="مثلاً: مامان" class="rounded-xl border border-plum/10 bg-white px-3 py-3 text-xs text-plum placeholder:text-taupe/60" /></label><label class="grid gap-1.5 text-[11px] font-bold text-wine">شهر اجرا<select name="city" required class="rounded-xl border border-plum/10 bg-white px-3 py-3 text-xs text-plum"><option>تهران</option><option>اصفهان</option><option>شیراز</option><option>مشهد</option></select></label><label class="grid gap-1.5 text-[11px] font-bold text-wine">زمان تقریبی<input name="date" type="text" required placeholder="مثلاً: هفتهٔ آینده" class="rounded-xl border border-plum/10 bg-white px-3 py-3 text-xs text-plum placeholder:text-taupe/60" /></label><label class="grid gap-1.5 text-[11px] font-bold text-wine sm:col-span-2">یادداشت دلخواه<textarea name="note" rows="3" placeholder="سلیقه، رنگ یا یک نکتهٔ مهم…" class="resize-y rounded-xl border border-plum/10 bg-white px-3 py-3 text-xs text-plum placeholder:text-taupe/60"></textarea></label></div><div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-plum/10 pt-4"><span class="inline-flex items-center gap-1.5 text-[10px] text-taupe">${icon('info', 'size-3.5')} هنوز هیچ سفارشی ثبت نمی‌شود.</span><button class="rounded-xl bg-plum px-5 py-3 text-xs font-bold text-ivory transition hover:bg-wine">ذخیرهٔ پیش‌نویس نمونه</button></div></form>
  </dialog>
  <dialog id="detail-dialog" class="demo-dialog m-auto w-[min(94vw,500px)] rounded-[26px] border border-plum/10 bg-ivory p-0 text-plum shadow-2xl shadow-charcoal/20"><div id="detail-content" class="p-5 sm:p-7"></div></dialog>`;
}

function render() {
  const role = roles[state.role];
  const [eyebrow, title, intro] = pageHeading(role);
  $('#app').innerHTML = `${state.mobileNav ? '<button id="nav-backdrop" class="fixed inset-0 z-30 bg-charcoal/35 backdrop-blur-[2px] lg:hidden" aria-label="بستن منو"></button>' : ''}
    ${sidebar(role)}
    <main class="min-h-screen transition-[margin] duration-300 lg:mr-[290px]">
      ${header(role)}
      <div class="mx-auto max-w-[1500px] px-4 pb-12 pt-7 sm:px-7 sm:pt-9 lg:px-10 lg:pt-10">
        <div class="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-7"><div class="max-w-3xl"><span class="inline-flex items-center gap-2 text-[10px] font-bold tracking-wider text-wine"><span class="size-1.5 rounded-full bg-coral"></span>${eyebrow}</span><h1 class="mt-2 text-[1.65rem] font-black leading-[1.55] tracking-tight text-plum sm:text-3xl">${title}</h1><p class="mt-1 max-w-2xl text-xs leading-6 text-taupe sm:text-sm">${intro}</p></div><div class="hidden items-center gap-2 rounded-xl border border-plum/10 bg-white/55 px-3 py-2 text-[10px] text-taupe sm:flex">${icon('calendar-days', 'size-4 text-wine')} امروز، ${todayLabel} <span class="mx-1 h-4 w-px bg-plum/10"></span><span class="font-display text-xs italic text-plum">Tehran · IRST</span></div></div>
        ${state.page === 'overview' ? `<div class="mb-4 flex items-center gap-2 rounded-xl border border-champagne/30 bg-champagne/10 px-3.5 py-2.5 text-[10px] leading-5 text-wine sm:text-[11px]">${icon('info', 'size-4 shrink-0 text-coral')}<span><b>پیش‌نمایش تعاملی:</b> اطلاعات و وضعیت‌ها نمونه هستند؛ هیچ پرداخت یا هماهنگی واقعی انجام نمی‌شود.</span></div>` : ''}
        ${pageContent(role)}
        <footer class="mt-9 flex flex-wrap items-center justify-between gap-2 border-t border-plum/10 pt-4 text-[10px] text-taupe"><span>© ۱۴۰۵ NEARLY · طراحی و توسعه توسط سهیل احمدی</span><span>پیش‌نمایش نمایشی پنل‌های کاربری</span><a class="font-semibold text-wine hover:text-coral" href="../index.html">بازگشت به سایت عمومی</a></footer>
      </div>
    </main>
    ${orderDialog()}`;
  refreshIcons();
  bindEvents();
}

function openDetail(orderId) {
  const order = state.orders.find(item => item.id === orderId);
  if (!order) return;
  const dialog = $('#detail-dialog');
  $('#detail-content').innerHTML = `<div class="flex items-start justify-between gap-4"><div><span class="text-[10px] font-bold tracking-wider text-wine">${escapeHtml(order.id)} · پیش‌نمایش سفارش</span><h2 class="mt-2 text-xl font-extrabold">${escapeHtml(order.name)}</h2><p class="mt-1 text-xs text-taupe">برای ${escapeHtml(order.recipient)} · ${escapeHtml(order.city)}</p></div><button data-close-dialog class="grid size-9 place-items-center rounded-xl border border-plum/10 text-taupe hover:bg-cream" aria-label="بستن">${icon('x', 'size-4')}</button></div><img class="mt-5 h-40 w-full rounded-2xl object-cover" src="${new URL(`../assets/images/${order.image}.webp`, import.meta.url).href}" alt="" /><div class="mt-5 grid gap-3 rounded-2xl bg-cream/55 p-4"><div class="flex items-center justify-between gap-3 text-xs"><span class="text-taupe">وضعیت فعلی</span>${statusBadge(order.status)}</div><div class="flex items-center justify-between text-xs"><span class="text-taupe">تاریخ اجرا</span><b>${escapeHtml(order.date)}</b></div><div class="flex items-center justify-between text-xs"><span class="text-taupe">مبلغ نمونه</span><b>${money(order.amount)}</b></div></div><p class="mt-4 text-[10px] leading-6 text-taupe">این سفارش نمایشی است. اطلاعات شخصی، زمان‌بندی و مبلغ به سرور ارسال نمی‌شوند.</p>`;
  refreshIcons();
  dialog.showModal();
}

function advanceOrder(orderId) {
  const order = state.orders.find(item => item.id === orderId);
  if (!order) return;
  if (state.role === 'operations') order.status = order.status.includes('تأمین‌کننده') ? 'در انتظار تأیید تو' : 'هماهنگ‌شده';
  else order.status = 'پاسخ تأمین‌کننده ثبت شد';
  toast(`وضعیت نمایشی ${order.id} به‌روزرسانی شد.`);
  render();
}

function bindEvents() {
  $('#role-toggle').addEventListener('click', () => {
    state.roleMenu = !state.roleMenu;
    render();
  });
  document.querySelectorAll('[data-role]').forEach(button => button.addEventListener('click', () => {
    state.role = button.dataset.role;
    state.roleMenu = false;
    state.page = 'overview';
    state.mobileNav = false;
    state.search = '';
    render();
  }));
  document.querySelectorAll('[data-page]').forEach(button => button.addEventListener('click', () => {
    state.page = button.dataset.page;
    state.mobileNav = false;
    render();
  }));
  $('#mobile-menu').addEventListener('click', () => {
    state.mobileNav = true;
    render();
  });
  $('#nav-backdrop')?.addEventListener('click', () => {
    state.mobileNav = false;
    render();
  });
  $('#global-search').addEventListener('input', event => {
    state.search = event.target.value;
    const focused = event.target.selectionStart;
    render();
    const input = $('#global-search');
    input.focus();
    input.setSelectionRange(focused, focused);
  });
  document.querySelectorAll('[data-order]').forEach(button => button.addEventListener('click', () => {
    if (button.dataset.orderAction === 'advance') advanceOrder(button.dataset.order);
    else openDetail(button.dataset.order);
  }));
  document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
    const messages = {
      support: 'بخش پشتیبانی در نسخهٔ نمایشی در حال آماده‌سازی است.',
      notifications: 'اعلان تازه‌ای برای نمایش وجود ندارد.',
      profile: 'پروفایل نمایشی حساب کاربری.',
      attention: 'جزئیات این هماهنگی در نسخهٔ نمایشی ثبت شده است.',
      edit: 'ویرایش اطلاعات در این پیش‌نمایش نمایشی است.',
      'new-person': 'افزودن عزیزان در نسخهٔ نمایشی به‌زودی فعال می‌شود.',
    };
    if (button.dataset.action === 'new-plan') $('#order-dialog').showModal();
    else toast(messages[button.dataset.action] || 'این بخش در نسخهٔ نمایشی است.');
  }));
  document.querySelectorAll('[data-close-dialog]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
  document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  }));
  $('#new-order-form').addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const next = String(2052 + state.orders.filter(order => order.owner === 'customer').length);
    const entry = {
      id: `NL-${next}`,
      name: `${form.get('occasion')}ِ ${form.get('recipient')}`,
      recipient: String(form.get('recipient')),
      city: String(form.get('city')),
      date: String(form.get('date')),
      status: 'پیش‌نویس نمایشی',
      amount: 0,
      image: 'photo-1549465220-1a8b9238cd48',
      owner: 'customer',
    };
    state.orders.unshift(entry);
    event.currentTarget.closest('dialog').close();
    state.page = 'orders';
    state.search = '';
    render();
    toast('پیش‌نویس نمایشی ساخته شد؛ هنوز سفارشی ثبت نشده است.');
  });
  $('#profile-form')?.addEventListener('submit', event => {
    event.preventDefault();
    toast('تغییرات نمایشی ذخیره شد.');
  });
  $('#message-form')?.addEventListener('submit', event => {
    event.preventDefault();
    event.currentTarget.reset();
    toast('پیامت در نسخهٔ نمایشی ارسال شد.');
  });
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const summary = $('#filter-summary');
    const orders = visibleOrders();
    const key = button.dataset.filter;
    const matches = key === 'all' ? orders : orders.filter(order => key === 'pending' ? /در انتظار|پیش‌نویس/.test(order.status) : /آماده|هماهنگ/.test(order.status));
    const section = $('tbody');
    section.innerHTML = matches.length ? matches.map(order => orderRow(order, state.role !== 'customer')).join('') : '<tr><td colspan="6" class="border-t border-plum/[.07] py-12 text-center text-sm text-taupe">موردی در این دسته نیست.</td></tr>';
    section.querySelectorAll('[data-order]').forEach(action => action.addEventListener('click', () => action.dataset.orderAction === 'advance' ? advanceOrder(action.dataset.order) : openDetail(action.dataset.order)));
    summary.classList.remove('hidden');
    summary.textContent = `${fa(matches.length)} مورد در این دسته${key === 'pending' ? ' نیازمند اقدام هستند.' : key === 'active' ? ' در جریان‌اند.' : ' نمایش داده می‌شود.'}`;
    document.querySelectorAll('[data-filter]').forEach(item => item.className = `rounded-full px-3.5 py-2 text-[11px] font-semibold ${item === button ? 'bg-plum font-bold text-ivory' : 'border border-plum/10 bg-white/70 text-wine'}`);
  }));
  document.querySelectorAll('[data-message]').forEach(button => button.addEventListener('click', () => toast(`گفت‌وگوی ${button.dataset.message} انتخاب شد.`)));
}

document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    $('#global-search')?.focus();
  }
  if (event.key === 'Escape' && state.mobileNav) {
    state.mobileNav = false;
    render();
  }
});

render();
