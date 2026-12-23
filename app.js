const KEY = 'forma_money_v5';

const ICON_PATHS = {
  home: '<path d="m3 10 9-7 9 7"/><path d="M5 9v12h14V9"/><path d="M9 21v-7h6v7"/>',
  chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
  wallet: '<rect x="3" y="5" width="18" height="15" rx="2"/><path d="M3 9h18"/><path d="M16 14h2"/><path d="M7 5V3h11"/>',
  receipt: '<path d="M5 3h14v18l-3-2-4 2-4-2-3 2z"/><path d="M8 8h8M8 12h8M8 16h4"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  'arrow-down-left': '<path d="M17 7 7 17"/><path d="M7 8v9h9"/>',
  'chart-column': '<path d="M4 20V10h4v10zM10 20V4h4v16zM16 20v-7h4v7z"/>',
  settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/><path d="m19.4 15 .1.1a1.8 1.8 0 0 1-2.5 2.5l-.1-.1a1.8 1.8 0 0 0-3 .9v.2a1.8 1.8 0 0 1-3.6 0v-.2a1.8 1.8 0 0 0-3-.9l-.1.1a1.8 1.8 0 0 1-2.5-2.5l.1-.1a1.8 1.8 0 0 0-.9-3h-.2a1.8 1.8 0 0 1 0-3.6h.2a1.8 1.8 0 0 0 .9-3l-.1-.1a1.8 1.8 0 0 1 2.5-2.5l.1.1a1.8 1.8 0 0 0 3-.9v-.2a1.8 1.8 0 0 1 3.6 0v.2a1.8 1.8 0 0 0 3 .9l.1-.1a1.8 1.8 0 0 1 2.5 2.5l-.1.1a1.8 1.8 0 0 0 .9 3h.2a1.8 1.8 0 0 1 0 3.6h-.2a1.8 1.8 0 0 0-.9 3z"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  moon: '<path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.7 8.7 0 1 0 20.5 14.2z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  arrowUpRight: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
  arrowDownLeft: '<path d="M17 7 7 17"/><path d="M7 8v9h9"/>',
  banknote: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 9h.01M18 15h.01"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  sparkles: '<path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4z"/><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7z"/>'
};
function icon(name, size = 18) {
  const body = ICON_PATHS[name] || ICON_PATHS.info;
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" focusable="false" aria-hidden="true">${body}</svg>`;
}
function hydrateIcons() {
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon, 18); });
}
function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}
function shake(el) {
  if (!el) return;
  el.classList.remove('is-shaking');
  void el.offsetWidth;
  el.classList.add('is-shaking');
  setTimeout(() => el.classList.remove('is-shaking'), 420);
}
function celebrate() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.getElementById('celebrationLayer');
  if (!layer) return;
  layer.innerHTML = '';
  const colors = ['#41664f', '#c88775', '#d4a66c', '#78967d', '#7c91bb'];
  for (let i = 0; i < 42; i++) {
    const bit = document.createElement('i');
    bit.style.setProperty('--x', `${(Math.random() - .5) * 92}vw`);
    bit.style.setProperty('--r', `${Math.random() * 720 - 360}deg`);
    bit.style.setProperty('--d', `${Math.random() * 260}ms`);
    bit.style.setProperty('--c', colors[i % colors.length]);
    bit.className = 'confetti-bit';
    layer.appendChild(bit);
  }
  layer.classList.add('active');
  setTimeout(() => { layer.classList.remove('active'); layer.innerHTML = ''; }, 1500);
}


function localDateString(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}
function today() { return localDateString(); }
function datePlus(n) { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return localDateString(d); }
function uid() { return (crypto.randomUUID ? crypto.randomUUID() : String(Date.now() + Math.random())); }

const demoSeed = {
  isDemo: true,
  accounts: [
    { id: 'a1', name: 'Main bank', type: 'Bank', opening: 45000 },
    { id: 'a2', name: 'Everyday cash', type: 'Cash', opening: 4200 }
  ],
  transactions: [
    { id: 't1', type: 'income', amount: 25000, category: 'Allowance', description: 'Monthly allowance', account: 'a1', date: datePlus(-2) },
    { id: 't2', type: 'expense', amount: 420, category: 'Food', description: 'Lunch & coffee', account: 'a2', date: datePlus(-1) },
    { id: 't3', type: 'expense', amount: 260, category: 'Transport', description: 'Auto & bus pass', account: 'a2', date: today() },
    { id: 't4', type: 'expense', amount: 1250, category: 'Books', description: 'Reference textbook', account: 'a1', date: today() },
    { id: 't5', type: 'expense', amount: 680, category: 'Food', description: 'Dinner with friends', account: 'a1', date: datePlus(-3) }
  ],
  budgets: [
    { id: 'b1', category: 'Food', amount: 6000 },
    { id: 'b2', category: 'Transport', amount: 2000 },
    { id: 'b3', category: 'Books', amount: 3000 },
    { id: 'b4', category: 'Fun', amount: 2500 }
  ],
  bills: [
    { id: 'bi1', name: 'Hostel mess', amount: 3500, due: datePlus(3), status: 'Upcoming' },
    { id: 'bi2', name: 'Mobile recharge', amount: 299, due: datePlus(6), status: 'Upcoming' },
    { id: 'bi3', name: 'Internet', amount: 599, due: datePlus(9), status: 'Upcoming' }
  ],
  goals: [
    { id: 'g1', name: 'Emergency fund', target: 25000, saved: 11500, due: datePlus(90) },
    { id: 'g2', name: 'New laptop', target: 65000, saved: 18000, due: datePlus(210) }
  ],
  debts: [
    { id: 'd1', name: 'Education loan', original: 120000, remaining: 98000, apr: 8.5, monthly: 4500 }
  ],
  settings: { theme: 'light', currency: 'INR', reserve: 5000 }
};

function blankWorkspace() {
  return {
    isDemo: false,
    accounts: [{ id: uid(), name: 'Main bank', type: 'Bank', opening: 0 }],
    transactions: [],
    budgets: [],
    bills: [],
    goals: [],
    debts: [],
    settings: { theme: data?.settings?.theme || 'light', currency: data?.settings?.currency || 'INR', reserve: 0 }
  };
}

let data = load();
let page = 'overview';

function load() {
  try {
    const raw = [KEY, 'forma_money_v4', 'forma_money_v3', 'forma_money_v2']
      .map(key => localStorage.getItem(key))
      .find(Boolean);
    if (!raw) return structuredClone(demoSeed);
    const x = JSON.parse(raw);
    // Merge missing fields without deleting or rewriting any existing stored records.
    return { ...structuredClone(demoSeed), ...x, settings: { ...demoSeed.settings, ...(x.settings || {}) } };
  } catch {
    return structuredClone(demoSeed);
  }
}

function money(n) {
  const cur = data.settings.currency || 'INR';
  try {
    return new Intl.NumberFormat(cur === 'INR' ? 'en-IN' : undefined, {
      style: 'currency', currency: cur, maximumFractionDigits: 0
    }).format(+n || 0);
  } catch {
    return '₹' + Math.round(+n || 0);
  }
}

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function toast(msg, kind = 'success') {
  const e = document.getElementById('toast');
  const message = document.getElementById('toastMessage');
  const glyph = document.getElementById('toastIcon');
  if (!e || !message || !glyph) return;
  message.textContent = msg;
  glyph.innerHTML = icon(kind === 'error' ? 'info' : kind === 'success' ? 'check' : 'sparkles', 16);
  e.dataset.kind = kind;
  e.classList.remove('show');
  void e.offsetWidth;
  e.classList.add('show');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => e.classList.remove('show'), 2600);
}

function monthTx() {
  const m = today().slice(0, 7);
  return data.transactions.filter(t => t.date && t.date.slice(0, 7) === m);
}

function recompute() {
  data.accounts.forEach(a => a.balance = +a.opening || 0);
  data.transactions.forEach(t => {
    const amt = +t.amount || 0;
    if (t.type === 'income' || t.type === 'expense') {
      const a = data.accounts.find(x => x.id === t.account);
      if (a) a.balance += t.type === 'income' ? amt : -amt;
    } else if (t.type === 'transfer') {
      const a = data.accounts.find(x => x.id === t.from);
      const b = data.accounts.find(x => x.id === t.to);
      if (a) a.balance -= amt;
      if (b) b.balance += amt;
    }
  });
}

function stats() {
  recompute();
  const tx = monthTx();
  const income = tx.filter(t => t.type === 'income').reduce((a, t) => a + (+t.amount || 0), 0);
  const expense = tx.filter(t => t.type === 'expense').reduce((a, t) => a + (+t.amount || 0), 0);
  const bal = data.accounts.reduce((a, x) => a + x.balance, 0);
  const billsDue = data.bills.filter(b => b.status !== 'Paid').reduce((a, b) => a + (+b.amount || 0), 0);
  const reserve = +data.settings.reserve || 0;
  return { income, expense, net: income - expense, bal, bills: billsDue, reserve, safe: bal - billsDue - reserve };
}

function spent(cat) {
  return monthTx().filter(t => t.type === 'expense' && t.category === cat).reduce((a, t) => a + (+t.amount || 0), 0);
}

function save(msg) {
  let persisted = true;
  try { localStorage.setItem(KEY, JSON.stringify(data)); }
  catch { persisted = false; }
  render();
  if (!persisted) toast('Could not save: browser storage may be full');
  else if (msg) toast(msg);
}

function nav(p) {
  page = p === 'more' ? 'settings' : p;
  render();
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}

function head(t, s, a = '') {
  return `<div class="panel-head"><div><h3>${t}</h3><p>${s}</p></div>${a}</div>`;
}

function txRow(t) {
  const cls = t.type === 'income' ? 'positive' : t.type === 'expense' ? 'negative' : 'neutral';
  const sign = t.type === 'income' ? '+' : t.type === 'expense' ? '−' : '⇄ ';
  return `<div class="row">
    <div class="row-icon" aria-hidden="true">${icon(t.type === 'income' ? 'arrow-down-left' : t.type === 'transfer' ? 'wallet' : 'arrowUpRight', 16)}</div>
    <div class="row-main"><b>${esc(t.description)}</b><small>${esc(t.category)} · ${esc(t.date)}</small></div>
    <div class="row-amount ${cls}">${sign}${money(t.amount)}</div>
  </div>`;
}

function last7DaysFlow() {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = datePlus(-i);
    const label = new Date(d + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short' });
    const inc = data.transactions.filter(t => t.date === d && t.type === 'income').reduce((a, t) => a + (+t.amount || 0), 0);
    const exp = data.transactions.filter(t => t.date === d && t.type === 'expense').reduce((a, t) => a + (+t.amount || 0), 0);
    days.push({ d, label: label.slice(0, 1), inc, exp });
  }
  const max = Math.max(1, ...days.map(x => Math.max(x.inc, x.exp)));
  return { days, max };
}

function parseQuickAdd(raw) {
  const m = raw.trim().match(/^(.+?)\s+([+-]?\d+(?:\.\d{1,2})?)$/);
  if (!m) return null;
  const description = m[1].trim();
  const amount = Math.abs(+m[2]);
  if (!(amount > 0)) return null;
  const lower = description.toLowerCase();
  const isIncome = /salary|allowance|refund|income|bonus|stipend|gift/.test(lower);
  const category = isIncome ? 'Income'
    : /coffee|lunch|dinner|food|chai|snack|meal|swiggy|zomato|breakfast/.test(lower) ? 'Food'
    : /uber|ola|auto|bus|train|metro|fuel|cab|travel/.test(lower) ? 'Transport'
    : /book|course|fee|exam|stationery|pen/.test(lower) ? 'Books'
    : /rent|bill|electric|wifi|recharge|internet/.test(lower) ? 'Bills'
    : 'General';
  return { type: isIncome ? 'income' : 'expense', description, amount, category };
}

function render() {
  const isDark = data.settings.theme === 'dark';
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  const metaTheme = document.getElementById('themeMeta');
  if (metaTheme) metaTheme.content = isDark ? '#121914' : '#f3f2ec';

  const meta = {
    overview: ['YOUR MONEY AT A GLANCE', 'Good morning', 'Here’s what’s happening with your money today.'],
    spending: ['UNDERSTAND YOUR HABITS', 'Spending', 'Explore, filter, and manage every recorded transaction.'],
    budgets: ['PLAN WITH PURPOSE', 'Budgets', 'Set category limits and track your monthly pace.'],
    bills: ['NOTHING SLIPS THROUGH', 'Bills', 'Keep upcoming payments and recurring bills on track.'],
    goals: ['MAKE IT HAPPEN', 'Goals', 'Build savings one milestone at a time.'],
    debts: ['A CLEAR PATH FORWARD', 'Debts', 'Track what you owe and record repayments clearly.'],
    reports: ['THE BIGGER PICTURE', 'Reports', 'Cash flow and category summaries from your records.'],
    settings: ['YOUR WORKSPACE', 'Settings', 'Appearance, currency, accounts, backups, and privacy.']
  }[page];

  document.getElementById('crumb').textContent = meta[1];
  document.getElementById('title').innerHTML = page === 'overview' ? `${greeting()}<span class="period">.</span>` : meta[1];
  document.getElementById('subtitle').textContent = meta[2];
  document.getElementById('overline').textContent = meta[0];
  document.getElementById('dateChip').textContent = new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  document.getElementById('dataBadge').textContent = data.isDemo ? 'Demo data active' : 'Your local data';
  const themeBtn = document.getElementById('themeBtn');
  themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  themeBtn.querySelector('[data-icon]')?.setAttribute('data-icon', isDark ? 'sun' : 'moon');
  hydrateIcons();
  document.getElementById('demoBanner').innerHTML = data.isDemo
    ? `<div class="demo-banner"><span><b>Demo mode:</b> Sample entries are shown so you can explore every chart.</span><button class="button secondary sm" type="button" onclick="confirmStartFresh()">Start fresh</button></div>`
    : '';

  document.getElementById('view').innerHTML = ({ overview, spending, budgets, bills, goals, debts, reports, settings }[page])();
  document.getElementById('addBtn').style.display = ['overview', 'spending'].includes(page) ? '' : 'none';

  document.querySelectorAll('[data-page]').forEach(b => {
    const target = b.dataset.page === 'more' ? 'settings' : b.dataset.page;
    b.classList.toggle('active', target === page);
    b.onclick = () => nav(b.dataset.page);
  });

  const qaForm = document.getElementById('quickAddForm');
  if (qaForm) {
    qaForm.onsubmit = e => {
      e.preventDefault();
      const input = document.getElementById('quickAddInput');
      const parsed = parseQuickAdd(input.value);
      if (!parsed) { shake(input); input.focus(); return toast('Try typing like: coffee 150 or allowance 5000', 'error'); }
      data.isDemo = false;
      data.transactions.push({
        id: uid(), type: parsed.type, amount: parsed.amount,
        description: parsed.description, category: parsed.category,
        account: data.accounts[0].id, date: today()
      });
      input.value = '';
      save(`Added ${parsed.description} (${money(parsed.amount)})`);
    };
  }
}

function overview() {
  const s = stats();
  const pct = s.bal > 0 ? Math.max(0, Math.min(100, s.safe / s.bal * 100)) : 0;
  const sp = {};
  monthTx().filter(t => t.type === 'expense').forEach(t => sp[t.category] = (sp[t.category] || 0) + (+t.amount || 0));
  const cats = Object.entries(sp).sort((a, b) => b[1] - a[1]);
  const total = cats.reduce((a, x) => a + x[1], 0);
  const colors = ['var(--accent)', 'var(--pink)', 'var(--orange)', 'var(--mint)', '#8d88a8', '#5b9bc7'];
  let cur = 0;
  const grad = cats.map((c, i) => {
    const start = cur;
    cur += total ? c[1] / total * 100 : 0;
    return `${colors[i % colors.length]} ${start}% ${cur}%`;
  }).join(',');

  const recent = [...data.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const upcomingBills = data.bills.filter(b => b.status !== 'Paid').sort((a, b) => a.due.localeCompare(b.due)).slice(0, 3);
  const g = data.goals[0];
  const debt = data.debts.reduce((a, d) => a + (+d.remaining || 0), 0);
  const flow = last7DaysFlow();

  return `
    <form class="quick-add-bar" id="quickAddForm">
      <input id="quickAddInput" type="text" placeholder="Just type it… e.g. coffee 150 or auto 80" autocomplete="off" aria-label="Quick add transaction">
      <button class="button primary" type="submit">Add →</button>
    </form>

    <div class="grid hero-grid">
      <div class="panel hero" data-tilt>
        <div>
          <div class="overline">TOTAL AVAILABLE BALANCE</div>
          <div class="hero-amount">${money(s.bal)}</div>
          <div class="hero-sub">Across ${data.accounts.length} active account${data.accounts.length === 1 ? '' : 's'}</div>
        </div>
        <div class="hero-foot">
          <div class="hero-stat"><small>INCOME</small><b>${money(s.income)}</b></div>
          <div class="hero-stat"><small>SPENT</small><b>${money(s.expense)}</b></div>
          <div class="hero-stat"><small>NET FLOW</small><b>${money(s.net)}</b></div>
        </div>
      </div>
      <div class="panel stat-card" data-tilt>
        <div class="stat-top"><span class="stat-icon" aria-hidden="true">${icon('arrow-down-left', 17)}</span><span class="stat-change">THIS MONTH</span></div>
        <div><div class="value">${money(s.income)}</div><div class="label">Money coming in</div></div>
      </div>
      <div class="panel stat-card" data-tilt>
        <div class="stat-top"><span class="stat-icon" aria-hidden="true">${icon('arrowUpRight', 17)}</span><span class="stat-change">THIS MONTH</span></div>
        <div><div class="value">${money(s.expense)}</div><div class="label">Money going out</div></div>
      </div>
    </div>

    <div class="grid two-col">
      <div class="panel safe-card">
        ${head('Safe to spend', 'After upcoming bills and reserved money', `<span class="pill" style="background:rgba(255,255,255,.16);color:#fff">${s.safe >= 0 ? 'ON TRACK' : 'TIGHT'}</span>`)}
        <div class="safe-flex">
          <div>
            <div class="safe-number">${money(s.safe)}</div>
            <div class="safe-caption">Available for flexible spending</div>
          </div>
          <div class="ring" style="--pct:${pct}%">
            <div class="ring-content"><b>${Math.round(pct)}%</b><small>AVAILABLE</small></div>
          </div>
        </div>
        <div class="safe-breakdown">
          <div><small>Bank & cash</small><b>${money(s.bal)}</b></div>
          <div><small>Bills due</small><b>−${money(s.bills)}</b></div>
          <div><small>Reserved</small><b>−${money(s.reserve)}</b></div>
        </div>
      </div>

      <div class="panel">
        ${head('Spending overview', 'Tap a category to filter transactions', '<button class="link" type="button" data-page="spending">Details →</button>')}
        <div class="spend-layout">
          <div class="donut" style="background:conic-gradient(${grad || 'var(--line) 0 100%'})">
            <div class="donut-center"><b>${money(total)}</b><small>SPENT</small></div>
          </div>
          <div class="cat-list">
            ${cats.slice(0, 5).map((c, i) => `
              <button type="button" class="cat" data-filter-category="${esc(c[0])}" style="border:0;background:transparent;width:100%;text-align:left">
                <i class="cat-dot" style="background:${colors[i % colors.length]}"></i>
                <b>${esc(c[0])}</b><span>${money(c[1])}</span>
              </button>`).join('') || '<span class="muted">No expenses recorded this month.</span>'}
          </div>
        </div>
      </div>
    </div>

    <div class="grid two-col">
      <div class="panel">
        ${head('Cash flow', 'Last 7 days · actual recorded activity')}
        <div class="chart">
          ${flow.days.map(d => `
            <div class="chart-col" title="${d.d} · In: ${money(d.inc)} · Out: ${money(d.exp)}">
              <div class="chart-bar" style="height:${d.inc ? Math.max(8, d.inc / flow.max * 96) : 3}px"></div>
              <div class="chart-bar out" style="height:${d.exp ? Math.max(8, d.exp / flow.max * 96) : 3}px"></div>
            </div>`).join('')}
        </div>
        <div class="chart-labels">${flow.days.map(d => `<span>${d.label}</span>`).join('')}</div>
        <div class="legend"><span>Income</span><span class="out">Expenses</span></div>
      </div>

      <div class="panel">
        ${head('Budgets', 'Monthly category limits', '<button class="link" type="button" data-page="budgets">All budgets →</button>')}
        ${data.budgets.slice(0, 4).map(b => {
          const n = spent(b.category), p = b.amount ? n / b.amount * 100 : 0;
          return `<div class="budget-line">
            <div class="budget-meta"><b>${esc(b.category)}</b><span>${money(n)} / ${money(b.amount)}</span></div>
            <div class="progress"><span style="width:${Math.min(100, p)}%;${p >= 100 ? 'background:var(--red)' : p >= 80 ? 'background:var(--orange)' : ''}"></span></div>
          </div>`;
        }).join('') || '<div class="empty">No budgets yet. Create one to track your pace.</div>'}
      </div>
    </div>

    <div class="grid three-col">
      <div class="panel">
        ${head('Recent activity', 'Latest transactions', '<button class="link" type="button" data-page="spending">See all</button>')}
        ${recent.map(txRow).join('') || '<div class="empty">No transactions yet.</div>'}
      </div>
      <div class="panel">
        ${head('Upcoming bills', 'Next payments due', '<button class="link" type="button" data-page="bills">View all</button>')}
        ${upcomingBills.map(b => `
          <div class="row">
            <div class="row-icon" aria-hidden="true">${icon('receipt', 16)}</div>
            <div class="row-main"><b>${esc(b.name)}</b><small>Due ${esc(b.due)}</small></div>
            <div class="row-amount">${money(b.amount)}</div>
          </div>`).join('') || '<div class="empty">All caught up on bills.</div>'}
      </div>
      <div class="panel">
        ${head('Savings focus', 'Next milestone')}
        <div class="eyebrow">TOP GOAL</div>
        <h3 style="font-size:16px;margin:6px 0">${g ? esc(g.name) : 'Create a goal'}</h3>
        <div style="font:800 24px var(--font-head);margin:6px 0;font-variant-numeric:tabular-nums">${g ? money(g.saved) : '—'}</div>
        <div class="progress"><span style="width:${g && g.target ? Math.min(100, g.saved / g.target * 100) : 0}%"></span></div>
        <div class="settings-row"><small>${g ? money(Math.max(0, g.target - g.saved)) + ' to go' : 'Start saving'}</small><button class="link" type="button" data-page="goals">Goals →</button></div>
        <div class="eyebrow" style="margin-top:10px">TOTAL DEBT LEFT</div>
        <b style="font:800 18px var(--font-head);font-variant-numeric:tabular-nums">${money(debt)}</b>
      </div>
    </div>`;
}

function txTable(list) {
  return list.length ? `<div class="table-wrap"><table class="table">
    <thead><tr><th>DESCRIPTION</th><th>DATE</th><th>CATEGORY</th><th>ACCOUNT</th><th>AMOUNT</th><th>ACTIONS</th></tr></thead>
    <tbody>${list.map(t => {
      const cls = t.type === 'income' ? 'positive' : t.type === 'expense' ? 'negative' : 'neutral';
      const sign = t.type === 'income' ? '+' : t.type === 'expense' ? '−' : '⇄ ';
      const acct = t.type === 'transfer'
        ? `${data.accounts.find(a => a.id === t.from)?.name || '?'} → ${data.accounts.find(a => a.id === t.to)?.name || '?'}`
        : (data.accounts.find(a => a.id === t.account)?.name || '—');
      return `<tr>
        <td>${esc(t.description)}</td>
        <td>${esc(t.date)}</td>
        <td>${esc(t.category)}</td>
        <td>${esc(acct)}</td>
        <td class="${cls}">${sign}${money(t.amount)}</td>
        <td>
          <button class="action" type="button" onclick="editTx('${t.id}')">Edit</button>
          <button class="action" type="button" onclick="confirmDeleteTx('${t.id}')">Delete</button>
        </td>
      </tr>`;
    }).join('')}</tbody></table></div>` : '<div class="empty">No matching transactions found.</div>';
}

function spending() {
  const list = [...data.transactions].sort((a, b) => b.date.localeCompare(a.date));
  return `<div class="panel">
    ${head('Your spending', 'Search, filter, sort, and edit transactions', '<button class="button primary" type="button" onclick="openTx()">＋ Add transaction</button>')}
    <div class="toolbar">
      <input class="input" id="searchTx" placeholder="Search description or category…" aria-label="Search transactions">
      <select class="select" id="filterType" aria-label="Filter by type">
        <option value="all">All types</option>
        <option value="expense">Expenses</option>
        <option value="income">Income</option>
        <option value="transfer">Transfers</option>
      </select>
      <select class="select" id="filterCat" aria-label="Filter by category">
        <option value="all">All categories</option>
        ${[...new Set(list.map(t => t.category))].map(c => `<option>${esc(c)}</option>`).join('')}
      </select>
      <select class="select" id="sortTx" aria-label="Sort transactions">
        <option value="newest">Newest first</option>
        <option value="oldest">Oldest first</option>
        <option value="high">Highest amount</option>
        <option value="low">Lowest amount</option>
      </select>
    </div>
    <div id="transactionTable">${txTable(list)}</div>
  </div>`;
}

function budgets() {
  return `<div class="panel">
    ${head('Monthly budgets', 'Set limits and track your actual spending', '<button class="button primary" type="button" onclick="openBudget()">＋ Create budget</button>')}
    ${data.budgets.map(b => {
      const n = spent(b.category), p = b.amount ? n / b.amount * 100 : 0;
      const badge = p >= 100 ? '<span class="pill over">Over budget</span>' : p >= 80 ? '<span class="pill warn">Near limit</span>' : '<span class="pill paid">On track</span>';
      return `<div class="budget-line">
        <div class="budget-meta"><b>${esc(b.category)} ${badge}</b><span>${money(n)} spent · ${money(Math.max(0, b.amount - n))} left</span></div>
        <div class="progress"><span style="width:${Math.min(100, p)}%;${p >= 100 ? 'background:var(--red)' : p >= 80 ? 'background:var(--orange)' : ''}"></span></div>
        <div class="budget-meta" style="margin-top:6px"><span>${Math.round(p)}% used of ${money(b.amount)}</span><button class="action" type="button" onclick="confirmRemove('budgets','${b.id}','budget')">Remove</button></div>
      </div>`;
    }).join('') || '<div class="empty">No budgets created yet.</div>'}
  </div>`;
}

function bills() {
  return `<div class="panel">
    ${head('Bills & upcoming payments', 'Mark a bill paid to log its expense once', '<button class="button primary" type="button" onclick="openBill()">＋ Add bill</button>')}
    ${data.bills.sort((a, b) => a.due.localeCompare(b.due)).map(b => `<div class="row">
      <div class="row-icon" aria-hidden="true">${icon('receipt', 16)}</div>
      <div class="row-main"><b>${esc(b.name)}</b><small>Due ${esc(b.due)}</small></div>
      <div class="row-amount">${money(b.amount)}</div>
      <span class="pill ${b.status === 'Paid' ? 'paid' : 'warn'}">${b.status}</span>
      ${b.status !== 'Paid' ? `<button class="button secondary sm" type="button" onclick="confirmPayBill('${b.id}')">Mark paid</button>` : ''}
      <button class="action" type="button" aria-label="Remove bill" onclick="confirmRemove('bills','${b.id}','bill')">×</button>
    </div>`).join('') || '<div class="empty">No bills added yet.</div>'}
  </div>`;
}

function goals() {
  return `<div class="grid two-col">
    ${data.goals.map(g => {
      const pct = g.target ? Math.min(100, g.saved / g.target * 100) : 0;
      return `<div class="panel">
        ${head('Savings goal', g.due ? 'Target ' + g.due : 'No target date', `<button class="action" type="button" onclick="confirmRemove('goals','${g.id}','goal')">Remove</button>`)}
        <h3 style="font-size:17px;margin:0">${esc(g.name)}</h3>
        <div style="font:800 26px var(--font-head);margin:10px 0;font-variant-numeric:tabular-nums">${money(g.saved)} <span style="font:500 12px var(--font-body);color:var(--muted)">of ${money(g.target)}</span></div>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <div class="settings-row">
          <small>${Math.round(pct)}% complete · ${money(Math.max(0, g.target - g.saved))} remaining</small>
          <button class="link" type="button" onclick="openContribute('${g.id}')">＋ Add money</button>
        </div>
      </div>`;
    }).join('')}
    <div class="panel" style="display:grid;place-items:center;min-height:170px">
      <button class="button secondary" type="button" onclick="openGoal()">＋ Create a savings goal</button>
    </div>
  </div>`;
}

function debts() {
  const rem = data.debts.reduce((a, d) => a + (+d.remaining || 0), 0);
  const orig = data.debts.reduce((a, d) => a + (+d.original || 0), 0);
  const paid = Math.max(0, orig - rem);
  return `<div class="grid two-col">
    <div class="panel">
      ${head('Your debt journey', 'Every repayment reduces your balance')}
      <div class="eyebrow">TOTAL LEFT TO PAY</div>
      <div class="debt-amount">${money(rem)}</div>
      <div class="progress"><span style="width:${orig ? paid / orig * 100 : 0}%"></span></div>
      <div class="settings-row"><small>${money(paid)} paid off</small><b>${orig ? Math.round(paid / orig * 100) : 0}% complete</b></div>
    </div>
    <div class="panel">
      ${head('Monthly repayments', 'Sum of entered monthly targets')}
      <div class="eyebrow">SCHEDULED</div>
      <div class="debt-amount">${money(data.debts.reduce((a, d) => a + (+d.monthly || 0), 0))}</div>
      <p class="muted" style="font-size:12px;margin:0">Indicative estimate. Interest rate changes are not modelled.</p>
    </div>
  </div>
  <div class="panel" style="margin-top:16px">
    ${head('Your debts', 'Track balances and record repayments', '<button class="button primary" type="button" onclick="openDebt()">＋ Add debt</button>')}
    ${data.debts.map(d => `<div class="row">
      <div class="row-icon" aria-hidden="true">${icon('arrow-down-left', 16)}</div>
      <div class="row-main"><b>${esc(d.name)}</b><small>${d.apr}% APR · Monthly ${money(d.monthly)}</small></div>
      <div class="row-amount">${money(d.remaining)} left</div>
      <button class="button secondary sm" type="button" onclick="openRepay('${d.id}')">Repay</button>
      <button class="action" type="button" aria-label="Remove debt" onclick="confirmRemove('debts','${d.id}','debt')">×</button>
    </div>`).join('') || '<div class="empty">No debts recorded.</div>'}
  </div>`;
}

function reports() {
  const s = stats(), cats = {};
  monthTx().filter(t => t.type === 'expense').forEach(t => cats[t.category] = (cats[t.category] || 0) + (+t.amount || 0));
  return `<div class="grid hero-grid">
    <div class="panel hero" data-tilt>
      <div class="overline">NET CASH FLOW · THIS MONTH</div>
      <div class="hero-amount">${money(s.net)}</div>
      <div class="hero-sub">Income less recorded expenses (transfers excluded)</div>
    </div>
    <div class="panel stat-card" data-tilt><div class="value">${money(s.income)}</div><div class="label">Income this month</div></div>
    <div class="panel stat-card" data-tilt><div class="value">${money(s.expense)}</div><div class="label">Expenses this month</div></div>
  </div>
  <div class="panel">
    ${head('Category report', 'Actual recorded expenses this month', '<button class="button secondary sm" type="button" onclick="exportCSV()">Export CSV</button>')}
    ${Object.entries(cats).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="budget-line">
      <div class="budget-meta"><b>${esc(k)}</b><span>${money(v)} (${s.expense ? Math.round(v / s.expense * 100) : 0}%)</span></div>
      <div class="progress"><span style="width:${s.expense ? v / s.expense * 100 : 0}%"></span></div>
    </div>`).join('') || '<div class="empty">Add expenses to generate a category report.</div>'}
  </div>`;
}

function settings() {
  recompute();
  const cur = data.settings.currency || 'INR';
  return `<div class="grid two-col">
    <div class="panel">
      ${head('Appearance', 'Personalise Forma')}
      <div class="settings-row">
        <div><b>Colour mode</b><small>Switch between light and dark.</small></div>
        <button class="button secondary sm" type="button" onclick="toggleTheme()">${data.settings.theme === 'dark' ? 'Use light' : 'Use dark'} mode</button>
      </div>
      <div class="settings-row">
        <div><b>Currency</b><small>Display currency format.</small></div>
        <select class="select" id="currency" aria-label="Currency">
          <option value="INR" ${cur === 'INR' ? 'selected' : ''}>INR · ₹</option>
          <option value="USD" ${cur === 'USD' ? 'selected' : ''}>USD · $</option>
          <option value="GBP" ${cur === 'GBP' ? 'selected' : ''}>GBP · £</option>
          <option value="EUR" ${cur === 'EUR' ? 'selected' : ''}>EUR · €</option>
        </select>
      </div>
      <div class="settings-row">
        <div><b>Reserved money</b><small>Set aside before Safe to Spend.</small></div>
        <input class="input" style="max-width:120px" type="number" id="reserve" value="${data.settings.reserve}" aria-label="Reserved money">
      </div>
    </div>

    <div class="panel">
      ${head('Your data', 'Stored locally in this browser')}
      <div class="settings-row"><div><b>Download backup</b><small>Full JSON snapshot of your workspace.</small></div><button class="button secondary sm" type="button" onclick="backup()">Export JSON</button></div>
      <div class="settings-row"><div><b>Export transactions</b><small>Download spreadsheet-ready CSV.</small></div><button class="button secondary sm" type="button" onclick="exportCSV()">Export CSV</button></div>
      <div class="settings-row"><div><b>Restore backup</b><small>Import a previously saved JSON file.</small></div><button class="button secondary sm" type="button" onclick="document.getElementById('restore').click()">Choose file</button><input hidden id="restore" type="file" accept=".json"></div>
      <div class="settings-row"><div><b>Start fresh / Reset</b><small>Clear sample or local data.</small></div><button class="button danger sm" type="button" onclick="confirmReset()">Reset</button></div>
    </div>
  </div>

  <div class="panel" style="margin-top:16px">
    ${head('Accounts', 'Balances across your banks, wallets & cash', '<button class="button primary sm" type="button" onclick="openAccount()">＋ Add account</button>')}
    ${data.accounts.map(a => `<div class="row">
      <div class="row-icon" aria-hidden="true">${icon(a.type === 'Cash' ? 'banknote' : 'wallet', 16)}</div>
      <div class="row-main"><b>${esc(a.name)}</b><small>${esc(a.type)} · Opening ${money(a.opening)}</small></div>
      <div class="row-amount">${money(a.balance)}</div>
    </div>`).join('')}
  </div>`;
}

let modalReturnFocus = null;
function openModal(title, body, eyebrow = 'QUICK ACTION') {
  modalReturnFocus = document.activeElement;
  document.getElementById('modalEyebrow').textContent = eyebrow;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalContent').innerHTML = body;
  const ov = document.getElementById('overlay');
  ov.classList.add('open');
  ov.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => {
    const first = ov.querySelector('input:not([type=hidden]), select, textarea, button');
    (first || ov.querySelector('.modal')).focus?.();
  });
}
function closeModal() {
  const ov = document.getElementById('overlay');
  ov.classList.remove('open');
  ov.setAttribute('aria-hidden', 'true');
  if (modalReturnFocus && modalReturnFocus.isConnected) modalReturnFocus.focus();
  modalReturnFocus = null;
}

function openConfirm(title, message, btnLabel, onYes, danger = true) {
  openModal(title, `<p class="muted" style="margin:0 0 18px;font-size:13px">${esc(message)}</p>
    <div class="form-actions">
      <button type="button" class="button ghost" onclick="closeModal()">Cancel</button>
      <button type="button" class="button ${danger ? 'danger' : 'primary'}" id="confirmYes">${esc(btnLabel)}</button>
    </div>`, 'CONFIRM');
  document.getElementById('confirmYes').onclick = () => { closeModal(); onYes(); };
}

function confirmStartFresh() {
  openConfirm('Start fresh?', 'This replaces the demo entries with a clean empty workspace.', 'Start fresh', () => {
    data = blankWorkspace();
    save('Started with a clean workspace');
  }, false);
}
function confirmDeleteTx(id) {
  openConfirm('Delete transaction?', 'This removes the transaction and recalculates account balances.', 'Delete', () => {
    data.transactions = data.transactions.filter(t => t.id !== id);
    save('Transaction deleted');
  });
}
function confirmRemove(type, id, label) {
  openConfirm(`Remove ${label}?`, `This ${label} will be removed from your planner.`, 'Remove', () => {
    data[type] = data[type].filter(x => x.id !== id);
    save(`${label[0].toUpperCase() + label.slice(1)} removed`);
  });
}
function confirmPayBill(id) {
  const b = data.bills.find(x => x.id === id);
  if (!b || b.status === 'Paid') return;
  if (data.transactions.some(t => t.billId === id)) {
    b.status = 'Paid';
    return save('Bill marked paid (already recorded)');
  }
  openConfirm('Mark bill as paid?', `Record an expense of ${money(b.amount)} for ${b.name}?`, 'Mark paid', () => {
    data.isDemo = false;
    data.transactions.push({ id: uid(), type: 'expense', amount: b.amount, category: 'Bills', description: b.name, account: data.accounts[0].id, date: today(), billId: id });
    b.status = 'Paid';
    save('Bill paid and expense recorded');
  }, false);
}
function confirmReset() {
  openConfirm('Reset workspace?', 'This restores the default demo workspace. Export a JSON backup first if you want to keep your entries.', 'Reset', () => {
    localStorage.removeItem(KEY);
    data = structuredClone(demoSeed);
    save('Workspace reset');
  });
}

function openAccount() {
  openModal('Add account', `<form id="f"><div class="form-grid">
    <div class="form-group full"><label>Account name</label><input class="field" name="name" required placeholder="e.g. Savings account"></div>
    <div class="form-group"><label>Type</label><select class="field" name="type"><option>Bank</option><option>Cash</option><option>Wallet</option><option>FD</option></select></div>
    <div class="form-group"><label>Opening balance</label><input class="field" name="opening" type="number" step=".01" value="0" required></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Add account</button></div></form>`);
  document.getElementById('f').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    data.isDemo = false;
    data.accounts.push({ id: uid(), name: f.get('name').trim(), type: f.get('type'), opening: +f.get('opening') || 0 });
    closeModal(); save('Account added');
  };
}

function openTx() {
  const opts = data.accounts.map(a => `<option value="${a.id}">${esc(a.name)}</option>`).join('');
  openModal('Add transaction', `<form id="txForm"><div class="form-grid">
    <div class="form-group"><label>Type</label><select class="field" name="type" id="txType"><option value="expense">Expense</option><option value="income">Income</option><option value="transfer">Transfer</option></select></div>
    <div class="form-group"><label>Amount</label><input class="field" name="amount" type="number" min=".01" step=".01" required></div>
    <div class="form-group full"><label>Description</label><input class="field" name="description" required placeholder="What was this for?"></div>
    <div class="form-group" id="catField"><label>Category</label><input class="field" name="category" value="Food"></div>
    <div class="form-group"><label>Account</label><select class="field" name="account">${opts}</select></div>
    <div class="form-group full" id="toField" style="display:none"><label>To account</label><select class="field" name="to">${opts}</select></div>
    <div class="form-group full"><label>Date</label><input class="field" name="date" type="date" value="${today()}" required></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Save transaction</button></div></form>`);
  document.getElementById('txType').onchange = e => {
    const t = e.target.value === 'transfer';
    document.getElementById('catField').style.display = t ? 'none' : '';
    document.getElementById('toField').style.display = t ? '' : 'none';
  };
  document.getElementById('txForm').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target), n = +f.get('amount'), type = f.get('type');
    if (!(n > 0)) { const field = e.target.querySelector('[name=amount]'); shake(field); field.focus(); return toast('Enter a valid amount', 'error'); }
    if (type === 'transfer' && f.get('account') === f.get('to')) { const field = document.getElementById('toField'); shake(field); return toast('Choose two different accounts', 'error'); }
    data.isDemo = false;
    data.transactions.push({
      id: uid(), type, amount: n, description: f.get('description').trim(),
      category: type === 'transfer' ? 'Transfer' : (f.get('category').trim() || 'General'),
      account: f.get('account'), from: f.get('account'), to: f.get('to'), date: f.get('date')
    });
    closeModal(); save('Transaction saved');
  };
}

function editTx(id) {
  const t = data.transactions.find(x => x.id === id);
  if (!t) return;
  openModal('Edit transaction', `<form id="f"><div class="form-grid">
    <div class="form-group"><label>Amount</label><input class="field" name="amount" type="number" value="${t.amount}" min=".01" step=".01" required></div>
    <div class="form-group"><label>Date</label><input class="field" name="date" type="date" value="${t.date}" required></div>
    <div class="form-group full"><label>Description</label><input class="field" name="description" value="${esc(t.description)}" required></div>
    <div class="form-group full"><label>Category</label><input class="field" name="category" value="${esc(t.category)}"></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Save changes</button></div></form>`);
  document.getElementById('f').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    Object.assign(t, { amount: +f.get('amount'), description: f.get('description').trim(), category: f.get('category').trim() || 'General', date: f.get('date') });
    closeModal(); save('Transaction updated');
  };
}

function openBudget() {
  openModal('Create budget', `<form id="f"><div class="form-grid">
    <div class="form-group"><label>Category</label><input class="field" name="category" required placeholder="e.g. Food"></div>
    <div class="form-group"><label>Monthly limit</label><input class="field" name="amount" type="number" min=".01" step=".01" required></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Save budget</button></div></form>`);
  document.getElementById('f').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    data.isDemo = false;
    data.budgets.push({ id: uid(), category: f.get('category').trim(), amount: +f.get('amount') });
    closeModal(); save('Budget created');
  };
}

function openBill() {
  openModal('Add bill', `<form id="f"><div class="form-grid">
    <div class="form-group full"><label>Bill name</label><input class="field" name="name" required></div>
    <div class="form-group"><label>Amount</label><input class="field" name="amount" type="number" min=".01" step=".01" required></div>
    <div class="form-group"><label>Due date</label><input class="field" name="due" type="date" value="${today()}" required></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Add bill</button></div></form>`);
  document.getElementById('f').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    data.isDemo = false;
    data.bills.push({ id: uid(), name: f.get('name').trim(), amount: +f.get('amount'), due: f.get('due'), status: 'Upcoming' });
    closeModal(); save('Bill added');
  };
}

function openGoal() {
  openModal('Create savings goal', `<form id="f"><div class="form-grid">
    <div class="form-group full"><label>Goal name</label><input class="field" name="name" required></div>
    <div class="form-group"><label>Target amount</label><input class="field" name="target" type="number" min=".01" step=".01" required></div>
    <div class="form-group"><label>Already saved</label><input class="field" name="saved" type="number" min="0" step=".01" value="0"></div>
    <div class="form-group full"><label>Target date</label><input class="field" name="due" type="date"></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Create goal</button></div></form>`);
  document.getElementById('f').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    data.isDemo = false;
    data.goals.push({ id: uid(), name: f.get('name').trim(), target: +f.get('target'), saved: +f.get('saved') || 0, due: f.get('due') });
    closeModal(); save('Goal created');
  };
}

function openContribute(id) {
  const g = data.goals.find(x => x.id === id);
  if (!g) return;
  openModal(`Add to ${g.name}`, `<form id="f"><div class="form-grid">
    <div class="form-group full"><label>Contribution amount</label><input class="field" name="amount" type="number" min=".01" step=".01" value="500" required></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Add money</button></div></form>`);
  document.getElementById('f').onsubmit = e => {
    e.preventDefault();
    const v = +new FormData(e.target).get('amount');
    if (v > 0) {
      const wasComplete = g.saved >= g.target;
      data.isDemo = false; g.saved += v; closeModal(); save('Goal updated');
      if (!wasComplete && g.saved >= g.target) { celebrate(); toast(`Goal achieved: ${g.name}`, 'success'); }
    }
  };
}

function openDebt() {
  openModal('Add debt', `<form id="f"><div class="form-grid">
    <div class="form-group full"><label>Debt name</label><input class="field" name="name" required></div>
    <div class="form-group"><label>Original amount</label><input class="field" name="original" type="number" min=".01" step=".01" required></div>
    <div class="form-group"><label>Remaining amount</label><input class="field" name="remaining" type="number" min="0" step=".01" required></div>
    <div class="form-group"><label>APR %</label><input class="field" name="apr" type="number" step=".1" value="0"></div>
    <div class="form-group"><label>Monthly payment</label><input class="field" name="monthly" type="number" step=".01" value="0"></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Add debt</button></div></form>`);
  document.getElementById('f').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    data.isDemo = false;
    data.debts.push({ id: uid(), name: f.get('name').trim(), original: +f.get('original'), remaining: +f.get('remaining'), apr: +f.get('apr') || 0, monthly: +f.get('monthly') || 0 });
    closeModal(); save('Debt added');
  };
}

function openRepay(id) {
  const d = data.debts.find(x => x.id === id);
  if (!d) return;
  openModal(`Repay ${d.name}`, `<form id="f"><div class="form-grid">
    <div class="form-group full"><label>Repayment amount</label><input class="field" name="amount" type="number" min=".01" step=".01" value="${d.monthly || 1000}" required></div>
  </div><div class="form-actions"><button type="button" class="button ghost" onclick="closeModal()">Cancel</button><button class="button primary" type="submit">Record repayment</button></div></form>`);
  document.getElementById('f').onsubmit = e => {
    e.preventDefault();
    const v = +new FormData(e.target).get('amount');
    if (v > 0) { data.isDemo = false; d.remaining = Math.max(0, d.remaining - v); closeModal(); save('Repayment recorded'); }
  };
}

function toggleTheme() {
  data.settings.theme = data.settings.theme === 'dark' ? 'light' : 'dark';
  save('Theme updated');
}

function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function backup() { download(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), 'forma-backup.json'); toast('Backup exported'); }
function exportCSV() {
  const rows = [['date', 'type', 'description', 'category', 'amount', 'account'], ...data.transactions.map(t => [t.date, t.type, t.description, t.category, t.amount, t.account || t.from || ''])];
  download(new Blob([rows.map(r => r.map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')).join('\n')], { type: 'text/csv' }), 'forma-transactions.csv');
  toast('CSV exported');
}

function filterCat(c) {
  page = 'spending';
  render();
  const e = document.getElementById('filterCat');
  if (e) { e.value = c; filterTransactions(); }
}

function filterTransactions() {
  const q = (document.getElementById('searchTx')?.value || '').toLowerCase();
  const ty = document.getElementById('filterType')?.value || 'all';
  const cat = document.getElementById('filterCat')?.value || 'all';
  const sort = document.getElementById('sortTx')?.value || 'newest';
  const list = data.transactions.filter(t =>
    (ty === 'all' || t.type === ty) &&
    (cat === 'all' || t.category === cat) &&
    [t.description, t.category].join(' ').toLowerCase().includes(q)
  );
  if (sort === 'newest') list.sort((a, b) => b.date.localeCompare(a.date));
  else if (sort === 'oldest') list.sort((a, b) => a.date.localeCompare(b.date));
  else if (sort === 'high') list.sort((a, b) => (+b.amount || 0) - (+a.amount || 0));
  else if (sort === 'low') list.sort((a, b) => (+a.amount || 0) - (+b.amount || 0));
  document.getElementById('transactionTable').innerHTML = txTable(list);
}

function restore(file) {
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const x = JSON.parse(r.result);
      if (!Array.isArray(x.accounts) || !Array.isArray(x.transactions)) throw new Error('bad');
      openConfirm('Restore backup?', `Replace current data with ${x.transactions.length} transactions and ${x.accounts.length} accounts?`, 'Restore', () => {
        data = { ...structuredClone(demoSeed), ...x, isDemo: false, settings: { ...demoSeed.settings, ...(x.settings || {}) } };
        save('Backup restored');
      }, false);
    } catch { toast('Invalid backup file'); }
  };
  r.readAsText(file);
}

document.getElementById('addBtn').onclick = openTx;
document.getElementById('quickAddTop').onclick = openTx;
document.getElementById('themeBtn').onclick = toggleTheme;
document.getElementById('close').onclick = closeModal;
document.getElementById('overlay').onclick = e => { if (e.target.id === 'overlay') closeModal(); };
document.addEventListener('keydown', e => {
  const overlay = document.getElementById('overlay');
  if (!overlay.classList.contains('open')) return;
  if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
  if (e.key === 'Tab') {
    const items = [...overlay.querySelectorAll('button:not([disabled]), input:not([disabled]):not([type=hidden]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null);
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});
document.getElementById('view').addEventListener('input', e => { if (e.target.id === 'searchTx') filterTransactions(); });
const viewRoot = document.getElementById('view');
viewRoot.addEventListener('pointermove', e => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const card = e.target.closest('[data-tilt]');
  if (!card) return;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - .5;
  const y = (e.clientY - r.top) / r.height - .5;
  card.style.transform = `perspective(900px) rotateX(${(-y * 2.2).toFixed(2)}deg) rotateY(${(x * 2.8).toFixed(2)}deg) translateY(-2px)`;
});
viewRoot.addEventListener('pointerout', e => {
  const card = e.target.closest('[data-tilt]');
  if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
});
document.getElementById('view').addEventListener('click', e => {
  const categoryButton = e.target.closest('[data-filter-category]');
  if (categoryButton) filterCat(categoryButton.dataset.filterCategory);
});
document.getElementById('view').addEventListener('change', e => {
  if (['filterType', 'filterCat', 'sortTx'].includes(e.target.id)) filterTransactions();
  if (e.target.id === 'currency') { data.settings.currency = e.target.value; save('Currency updated'); }
  if (e.target.id === 'reserve') { data.settings.reserve = +e.target.value || 0; save('Reserve updated'); }
  if (e.target.id === 'restore') restore(e.target.files[0]);
});

render();
hydrateIcons();
if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
