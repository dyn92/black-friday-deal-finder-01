// DealHound's wiring: reads the filters, sorts and searches the board, and
// switches between the list and one deal's page on hash routes.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, CATEGORIES, STORES, CHECKED_AT } from "./deals.js";
import { percentOff, sortDeals } from "./verdict.js";
import { dealRows, dealPage, notFound, topPicks } from "./render.js";

const app = document.getElementById("app");
const countLine = document.getElementById("count-line");
const searchBox = document.getElementById("search");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const verdictSelect = document.getElementById("verdict-filter");
const sortSelect = document.getElementById("sort");
const chipRow = document.getElementById("category-chips");
const clearButton = document.getElementById("clear-filters");

let activeCategory = "All";

// The category chips are built from the data, so a category with no deals
// can never appear as a filter.
function buildChips() {
  const chips = ["All", ...CATEGORIES];
  chipRow.innerHTML = chips
    .map(
      (c) =>
        `<button type="button" class="chip${c === activeCategory ? " active" : ""}" data-category="${c}" aria-pressed="${c === activeCategory}">${c}</button>`,
    )
    .join("");
  chipRow.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategory = chip.dataset.category;
      buildChips();
      renderBoard();
    });
  });
}

function filteredDeals() {
  const q = searchBox.value.trim().toLowerCase();
  const store = storeSelect.value;
  const minOff = Number(discountSelect.value);
  const verdict = verdictSelect.value;
  const kept = deals.filter((d) => {
    if (activeCategory !== "All" && d.category !== activeCategory) return false;
    if (store !== "All" && d.store !== store) return false;
    if (percentOff(d) < minOff) return false;
    if (verdict !== "all" && d.verdict !== verdict) return false;
    if (q !== "" && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    return true;
  });
  return sortDeals(kept, sortSelect.value);
}

function renderBoard() {
  window.__shotReady = false;
  const shown = filteredDeals();
  const best = sortDeals(deals, "best");
  // The top-picks strip is the board's own ranking, so it only belongs on
  // the unfiltered board: once a shopper narrows the list, the filtered
  // deals are the whole story.
  const filtering =
    searchBox.value.trim() !== "" ||
    storeSelect.value !== "All" ||
    Number(discountSelect.value) > 0 ||
    verdictSelect.value !== "all" ||
    activeCategory !== "All" ||
    sortSelect.value !== "best";
  document.title = "DealHound · Black Friday 2026 deal finder";
  countLine.textContent = `Showing ${shown.length} of ${deals.length} deals · ${STORES.length} stores · prices checked ${new Date(CHECKED_AT).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC" })} UTC`;
  app.innerHTML = `${filtering ? "" : topPicks(best)}
<section aria-label="Deals">
  <h2>${filtering ? "Matching deals" : "All deals"}</h2>
  <ul class="grid">${dealRows(shown)}</ul>
</section>`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function renderDetail(id) {
  window.__shotReady = false;
  const found = deals.find((d) => d.id === id);
  if (!found) {
    document.title = "Deal not found · DealHound";
    app.innerHTML = notFound();
  } else {
    document.title = `${found.title} · DealHound`;
    // The same product at another store, if this board tracks it there.
    const sameTitle = deals.filter(
      (d) => d.id !== found.id && d.title === found.title,
    );
    app.innerHTML = dealPage(found, sameTitle);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function render() {
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    renderDetail(decodeURIComponent(match[1]));
  } else {
    renderBoard();
  }
}

function resetFilters() {
  searchBox.value = "";
  storeSelect.value = "All";
  discountSelect.value = "0";
  verdictSelect.value = "all";
  sortSelect.value = "best";
  activeCategory = "All";
  buildChips();
  renderBoard();
}

[searchBox, storeSelect, discountSelect, verdictSelect, sortSelect].forEach(
  (el) => el.addEventListener("input", renderBoard),
);
clearButton.addEventListener("click", resetFilters);
window.addEventListener("hashchange", render);

buildChips();
render();
