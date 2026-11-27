// HTML for the board's cards, the top-picks strip and the one-deal page.
// Every value is escaped before it goes into the page, and every link to a
// store is a plain <a href> the shopper can open.

import { money, percentOff, saved, verdictLabel, checkedLine } from "./verdict.js";

function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function storeClass(store) {
  return `store-${store.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

export function dealCard(deal) {
  const pct = percentOff(deal);
  return `<article class="card" data-id="${escape(deal.id)}">
  <div class="card-top">
    <span class="store ${storeClass(deal.store)}">${escape(deal.store)}</span>
    <span class="category">${escape(deal.category)}</span>
  </div>
  <h3 class="card-title"><a href="#/deal/${encodeURIComponent(deal.id)}">${escape(deal.title)}</a></h3>
  <p class="price-line">
    <span class="price">${money(deal.price)}</span>
    <s class="was">${money(deal.was)}</s>
    <span class="pct">−${pct}%</span>
  </p>
  <p class="save-line">You save ${money(saved(deal))}</p>
  <p class="verdict verdict-${escape(deal.verdict)}">
    <strong>${escape(verdictLabel(deal))}</strong> — ${escape(deal.why)}
  </p>
  <p class="checked">${escape(checkedLine(deal))}</p>
  <p class="card-actions">
    <a class="btn" href="${escape(deal.url)}" target="_blank" rel="noopener">View at ${escape(deal.store)} ↗</a>
    <a class="btn ghost" href="#/deal/${encodeURIComponent(deal.id)}">Details</a>
  </p>
</article>`;
}

export function dealRows(list) {
  if (list.length === 0) {
    return `<li class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</li>`;
  }
  return list.map((d) => `<li class="card-wrap">${dealCard(d)}</li>`).join("\n");
}

export function topPicks(list) {
  const picks = list.slice(0, 5);
  return `<section class="top-picks" aria-label="Top picks">
  <h2>Best of the board</h2>
  <p class="section-note">The five deals we would buy first: new lows and the deepest cuts, checked today.</p>
  <ol class="picks">
${picks
  .map(
    (d, i) => `    <li class="pick">
      <span class="pick-rank">${i + 1}</span>
      <a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a>
      <span class="pick-price">${money(d.price)} <s>${money(d.was)}</s> · −${percentOff(d)}% · ${escape(d.store)}</span>
      <span class="pick-verdict verdict-${escape(d.verdict)}">${escape(verdictLabel(d))}</span>
    </li>`,
  )
  .join("\n")}
  </ol>
</section>`;
}

export function dealPage(deal, alsoAt) {
  const pct = percentOff(deal);
  const others =
    alsoAt.length > 0
      ? `<h2>Same deal at another store</h2>
  <ul class="also">
${alsoAt
  .map(
    (o) =>
      `    <li><a href="#/deal/${encodeURIComponent(o.id)}">${escape(o.store)} — ${money(o.price)} (was ${money(o.was)}, −${percentOff(o)}%)</a></li>`,
  )
  .join("\n")}
  </ul>`
      : "";
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="card-top">
    <span class="store ${storeClass(deal.store)}">${escape(deal.store)}</span>
    <span class="category">${escape(deal.category)}</span>
  </div>
  <h1>${escape(deal.title)}</h1>
  <p class="price-line big">
    <span class="price">${money(deal.price)}</span>
    <s class="was">${money(deal.was)}</s>
    <span class="pct">−${pct}%</span>
  </p>
  <p class="save-line">You save ${money(saved(deal))} off the usual price.</p>
  <p class="verdict verdict-${escape(deal.verdict)}">
    <strong>${escape(verdictLabel(deal))}</strong> — ${escape(deal.why)}
  </p>
  <dl class="facts">
    <dt>Store</dt><dd>${escape(deal.store)}</dd>
    <dt>Category</dt><dd>${escape(deal.category)}</dd>
    <dt>Checked</dt><dd>${escape(checkedLine(deal))}</dd>
  </dl>
  <p class="card-actions">
    <a class="btn" href="${escape(deal.url)}" target="_blank" rel="noopener">View at ${escape(deal.store)} ↗</a>
  </p>
  ${others}
  <p class="fineprint">Prices move fast on Black Friday. The store's page is the final word — if the price there differs, the store has updated it since we checked.</p>
</article>`;
}

export function notFound() {
  return `<h1>Deal not found</h1>
<p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
