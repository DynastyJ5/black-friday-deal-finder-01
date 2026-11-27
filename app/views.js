// DealBeacon views: the deal grid, the filters, the saved-deals shelf and
// the methodology page. All state lives in the URL hash so a filtered view
// is a link you can share; saved deals live in localStorage only.

import { CHECKED_AT, DEALS, discountOf, money, savedOf, verdictOf } from './data.js';

const CATEGORIES = [...new Set(DEALS.map((d) => d.category))];
const STORES = [...new Set(DEALS.map((d) => d.store))];

const SAVED_KEY = 'dealbeacon-saved-v1';

export function loadSaved() {
  try {
    return new Set(JSON.parse(localStorage.getItem(SAVED_KEY) || '[]'));
  } catch {
    return new Set();
  }
}

export function toggleSaved(id) {
  const saved = loadSaved();
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify([...saved]));
  } catch {
    // Private mode: saving just does not stick. The grid still works.
  }
  return saved;
}

export function parseHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  const h = new URLSearchParams(raw);
  return {
    view: h.get('view') || 'all',
    q: h.get('q') || '',
    cat: h.get('cat') || 'All',
    store: h.get('store') || 'All',
    min: Number(h.get('min') || 0),
    sort: h.get('sort') || 'discount',
    savedOnly: h.get('saved') === '1',
  };
}

export function toHash(state) {
  const h = new URLSearchParams();
  if (state.view !== 'all') h.set('view', state.view);
  if (state.q) h.set('q', state.q);
  if (state.cat !== 'All') h.set('cat', state.cat);
  if (state.store !== 'All') h.set('store', state.store);
  if (state.min) h.set('min', String(state.min));
  if (state.sort !== 'discount') h.set('sort', state.sort);
  if (state.savedOnly) h.set('saved', '1');
  const s = h.toString();
  return s ? '#/' + s.replace(/%2F/g, '/') : '#/';
}

export function filterDeals(state, saved) {
  let list = DEALS.slice();
  if (state.view === 'top') list = list.filter((d) => discountOf(d) >= 40);
  if (state.savedOnly) list = list.filter((d) => saved.has(d.id));
  if (state.cat !== 'All') list = list.filter((d) => d.category === state.cat);
  if (state.store !== 'All') list = list.filter((d) => d.store === state.store);
  if (state.min) list = list.filter((d) => discountOf(d) >= state.min);
  if (state.q) {
    const q = state.q.toLowerCase();
    list = list.filter((d) => (d.name + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q));
  }
  const sorts = {
    discount: (a, b) => discountOf(b) - discountOf(a),
    saving: (a, b) => savedOf(b) - savedOf(a),
    price: (a, b) => a.sale - b.sale,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  list.sort(sorts[state.sort] || sorts.discount);
  return list;
}

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function dealCard(d, saved) {
  const v = verdictOf(d);
  const pct = discountOf(d);
  const per = d.per ? '<span class="per">/mo</span>' : '';
  return `<article class="card" data-id="${d.id}">
    <div class="card-top"><span class="store">${esc(d.store)}</span><span class="verdict ${v.cls}">${v.label}</span></div>
    <h3>${esc(d.name)}</h3>
    <p class="cat">${esc(d.category)}</p>
    <p class="price"><span class="sale">${money(d.sale)}${per}</span> <s class="usual">${money(d.usual)}${per}</s></p>
    <p class="off"><b>−${pct}%</b> · save ${money(savedOf(d))}${per ? ' a month' : ''}</p>
    <p class="note">${esc(d.note)}</p>
    <p class="meta">Checked ${CHECKED_AT} · via ${esc(d.source)}</p>
    <div class="card-actions">
      <a class="go" href="${esc(d.link)}" target="_blank" rel="noopener">See at ${esc(d.store)} ↗</a>
      <button class="save ${saved.has(d.id) ? 'saved' : ''}" data-save="${d.id}" type="button">${saved.has(d.id) ? '★ Saved' : '☆ Save'}</button>
    </div>
  </article>`;
}

function toolbar(state, saved, total) {
  const opt = (v, cur, label) => `<option value="${v}"${v === cur ? ' selected' : ''}>${label}</option>`;
  return `<section class="toolbar" aria-label="Find deals">
    <input id="q" type="search" placeholder="Search deals — try “airpods”, “TV”, “Dyson”…" value="${esc(state.q)}" aria-label="Search deals">
    <select id="cat" aria-label="Category">${opt('All', state.cat, 'All categories')}${CATEGORIES.map((c) => opt(c, state.cat, c)).join('')}</select>
    <select id="store" aria-label="Store">${opt('All', state.store, 'All stores')}${STORES.map((s) => opt(s, state.store, s)).join('')}</select>
    <select id="min" aria-label="Minimum discount">${opt(0, state.min, 'Any discount')}${[15, 30, 40, 50].map((m) => opt(m, state.min, m + '% off or more')).join('')}</select>
    <select id="sort" aria-label="Sort by">${opt('discount', state.sort, 'Biggest % off')}${opt('saving', state.sort, 'Biggest $ saving')}${opt('price', state.sort, 'Lowest price')}${opt('name', state.sort, 'Name A–Z')}</select>
    <label class="saved-toggle"><input id="savedOnly" type="checkbox"${state.savedOnly ? ' checked' : ''}> Saved only (${saved.size})</label>
  </section>
  <p class="count" role="status">${total} deal${total === 1 ? '' : 's'} · ${DEALS.length} checked this morning · prices in USD</p>`;
}

function hero(state) {
  const real = DEALS.filter((d) => verdictOf(d).cls === 'real').length;
  const best = DEALS.slice().sort((a, b) => discountOf(b) - discountOf(a))[0];
  const totalSaved = DEALS.reduce((s, d) => s + savedOf(d), 0);
  return `<section class="hero">
    <p class="kicker">Black Friday 2026 · Fri 27 Nov – Cyber Monday 30 Nov</p>
    <h1>Real Black Friday deals, <span>checked this morning.</span></h1>
    <p class="lede">Every price below was read from a store or a deals source that names the store, on ${CHECKED_AT}. No inflated “was” prices, no guesswork — and a plain verdict on each deal, so a 9% cut can never dress up as a bargain.</p>
    <div class="stats">
      <div><b>${DEALS.length}</b><span>deals checked</span></div>
      <div><b>${real}</b><span>real deals — verdict “Real deal”</span></div>
      <div><b>−${discountOf(best)}%</b><span>deepest cut · ${esc(best.name)}</span></div>
      <div><b>${money(totalSaved)}</b><span>total savings if you bought one of each</span></div>
    </div>
    <nav class="quick">
      <a href="#/view=top">Top deals (40%+ off)</a>
      <a href="#/cat=TVs">TVs</a>
      <a href="#/cat=Audio+%26+Wearables">Audio</a>
      <a href="#/cat=Gaming+%26+Toys">Gaming &amp; toys</a>
      <a href="#/view=how">How we check prices</a>
    </nav>
  </section>`;
}

function verdictLegend() {
  return `<section class="legend" aria-label="What the verdict means">
    <h2>What the verdict means</h2>
    <ul>
      <li><span class="verdict real">Real deal</span> — 50% or more off, or the lowest price trackers report this season. Buy with confidence.</li>
      <li><span class="verdict strong">Strong price</span> — 30–49% off a real usual price. A genuinely good buy.</li>
      <li><span class="verdict decent">Decent deal</span> — 15–29% off. Worth it if you wanted the item anyway.</li>
      <li><span class="verdict routine">Routine sale</span> — under 15% off. The discount is real but small; check the price history before you buy.</li>
    </ul>
    <p>“Usual price” is the price the same source showed as the item’s usual or list price when we checked. Prices move during Black Friday week — always confirm at the store before you pay.</p>
  </section>`;
}

function howPage() {
  return `<section class="page">
    <h1>How we check prices</h1>
    <p>DealBeacon is a one-page finder built for Black Friday 2026. Here is exactly what stands behind every card:</p>
    <ol>
      <li><b>Found, not invented.</b> Each deal was read by the agent on Friday 27 November 2026 from a deals source that names the store — a retailer release, a store listing, or a roundup by Tom’s Guide, The Verge, CNN Underscored, 9to5Toys, DansDeals, svrdeals or topsave. The source is printed on every card.</li>
      <li><b>Checked this morning.</b> Every card shows the check time: ${CHECKED_AT}. Prices during Black Friday week move fast; a deal checked yesterday is not a deal today.</li>
      <li><b>Usual price from the same source.</b> The struck-through price is the usual or list price the same source showed — never a made-up “was” price to inflate the discount.</li>
      <li><b>A verdict that can say no.</b> The signal is a plain reading of the discount: 50%+ is a real deal, 30–49% strong, 15–29% decent, under 15% a routine sale. The Switch 2 bundle at 9% off is labelled a routine sale on its card.</li>
      <li><b>Links go to the store.</b> “See at …” opens the store’s own search for that product, so you land on the live listing and can confirm the price before you pay.</li>
    </ol>
    <p><a href="#/">← Back to all deals</a></p>
  </section>`;
}

export function render(state) {
  const saved = loadSaved();
  if (state.view === 'how') return howPage();
  const list = filterDeals(state, saved);
  const title = state.view === 'top' ? 'Top deals — 40% off or more' : 'All deals';
  const empty = list.length === 0
    ? '<p class="empty">No deals match those filters. <a href="#/">Clear the filters</a> and try again.</p>'
    : '';
  return hero(state) + toolbar(state, saved, list.length)
    + `<h2 class="section-title">${title}</h2>`
    + (list.length ? `<div class="grid">${list.map((d) => dealCard(d, saved)).join('')}</div>` : empty)
    + verdictLegend();
}
