// PundiKeluarga — router hash, state, dan format angka.
// Semua total dihitung dari data.js; tambah/hapus transaksi menghitung
// ulang dasbor, anggaran, dan buku kas. State tersimpan di localStorage
// (try/catch; bila gagal, tetap jalan in-memory).
import { CATEGORIES, GROUP_PLAN, TRANSACTIONS, BILLS_NOV, BILLS_DEC, GOALS, ACCOUNTS, DEBT, TREND, PAST_MONTHS, FAMILY } from './data.js';
import { renderDashboard } from './views-dashboard.js';
import { renderLedger, wireLedger } from './views-ledger.js';
import { renderBudget, wireBudget } from './views-budget.js';
import { renderBills } from './views-bills.js';
import { renderGoals } from './views-goals.js';
import { renderTools, wireTools } from './views-tools.js';
import { renderReport } from './views-report.js';
import { renderGuides } from './views-guides.js';

export const rupiah = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
export const rupiahShort = (n) => {
  if (n >= 1000000) return 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 2 }) + ' jt';
  if (n >= 1000) return 'Rp ' + Math.round(n / 1000) + ' rb';
  return 'Rp ' + n;
};
export const pct1 = (n) => (n * 100).toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + '%';
export const fmtDate = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
};
export const catName = (id) => (CATEGORIES.find((c) => c.id === id) || { name: id }).name;
export const catGroup = (id) => (CATEGORIES.find((c) => c.id === id) || { group: '' }).group;

const STORE_KEY = 'pundikeluarga-v1';
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.decPaid)) return null;
    return parsed;
  } catch { return null; }
}
export function saveState() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({ transactions: state.transactions, decPaid: state.decPaid })); } catch { /* tetap jalan in-memory */ }
}

export const state = {
  transactions: [...TRANSACTIONS],
  decPaid: [],
  ...(loadState() || {}),
};

export function resetState() {
  state.transactions = [...TRANSACTIONS];
  state.decPaid = [];
  saveState();
  render();
}

// ---- Total yang dihitung dari transaksi (satu sumber kebenaran) ----
export function totals() {
  const income = state.transactions.filter((t) => t.type === 'masuk').reduce((s, t) => s + t.amount, 0);
  const out = state.transactions.filter((t) => t.type !== 'masuk').reduce((s, t) => s + t.amount, 0);
  const byCat = {};
  for (const t of state.transactions) {
    if (t.type !== 'masuk' && t.category) byCat[t.category] = (byCat[t.category] || 0) + t.amount;
  }
  const byGroup = { kebutuhan: 0, keinginan: 0, tabungan: 0 };
  for (const c of CATEGORIES) byGroup[c.group] += byCat[c.id] || 0;
  return { income, out, rest: income - out, byCat, byGroup };
}
export function budgetRows() {
  const t = totals();
  return CATEGORIES.map((c) => {
    const actual = t.byCat[c.id] || 0;
    return { ...c, actual, diff: actual - c.plan, pct: c.plan ? actual / c.plan : 0, over: actual > c.plan };
  });
}
export function billsNovPaid() { return BILLS_NOV.reduce((s, b) => s + b.amount, 0); }
export function billsDecTotal() { return BILLS_DEC.reduce((s, b) => s + b.amount, 0); }
export function billsDecPaidTotal() {
  return BILLS_DEC.filter((b) => state.decPaid.includes(b.id)).reduce((s, b) => s + b.amount, 0);
}
export function netWorth() {
  return ACCOUNTS.reduce((s, a) => s + a.balance, 0) - DEBT.balance;
}

export const NAV = [
  ['#/', 'Dasbor'], ['#/transaksi', 'Buku Kas'], ['#/anggaran', 'Anggaran'],
  ['#/tagihan', 'Tagihan'], ['#/tujuan', 'Tabungan & Tujuan'], ['#/kalkulator', 'Kalkulator'],
  ['#/laporan', 'Laporan'], ['#/panduan', 'Panduan'],
];

const ROUTES = {
  '/': renderDashboard,
  '/transaksi': renderLedger,
  '/anggaran': renderBudget,
  '/tagihan': renderBills,
  '/tujuan': renderGoals,
  '/kalkulator': renderTools,
  '/laporan': renderReport,
  '/panduan': renderGuides,
};

export function render() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const path = hash.split('?')[0];
  const view = document.getElementById('view');
  const fn = ROUTES[path] || ROUTES['/'];
  view.innerHTML = fn();
  document.querySelectorAll('nav.main a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + (path === '/' ? '/' : path));
  });
  window.scrollTo(0, 0);
  const wire = { '/transaksi': wireLedger, '/anggaran': wireBudget, '/kalkulator': wireTools }[path];
  if (wire) wire();
}

window.addEventListener('hashchange', render);
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  if (action === 'reset-data') { resetState(); }
  if (action === 'pay-dec') {
    const id = btn.dataset.id;
    if (!state.decPaid.includes(id)) state.decPaid.push(id);
    saveState(); render();
  }
  if (action === 'delete-tx') {
    const id = btn.dataset.id;
    state.transactions = state.transactions.filter((t) => t.id !== id);
    saveState(); render();
  }
});
window.addEventListener('DOMContentLoaded', render);
