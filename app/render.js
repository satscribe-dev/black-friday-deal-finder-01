// DealSleuth rendering: turns the filtered deal list into cards in the grid,
// and wires the search box, filter pills and sort control to the app state.
import { CATEGORIES, STORES, filteredDeals, money, readHashState, state, writeHashState } from "./app.js";
import { CHECKED_LABEL, DEALS, VERDICT_LABELS, discountPct, savedAmount } from "./deals.js";
import { renderCompare } from "./compare.js";

const grid = document.getElementById("deal-grid");
const countLine = document.getElementById("result-count");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-pills");
const storeRow = document.getElementById("store-pills");
const discountRow = document.getElementById("discount-pills");
const sortSelect = document.getElementById("sort");

function verdictBadge(deal) {
  return `<span class="badge badge-${deal.verdict}">${VERDICT_LABELS[deal.verdict]}</span>`;
}

function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card" data-id="${deal.id}">
    <div class="card-top">${verdictBadge(deal)}<span class="card-cat">${deal.category}</span></div>
    <h3 class="card-name">${deal.name}</h3>
    <p class="card-store">${deal.store}</p>
    <p class="card-price"><span class="sale">${money(deal.sale)}</span> <s class="was">${money(deal.was)}</s></p>
    <p class="card-save"><strong>-${pct}%</strong> · save ${money(savedAmount(deal))}</p>
    <p class="card-evidence">${deal.evidence}</p>
    <a class="card-cta" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} &rarr;</a>
    <p class="card-checked">${CHECKED_LABEL} · ${deal.source}</p>
  </article>`;
}

function renderGrid() {
  const list = filteredDeals();
  grid.innerHTML = list.length
    ? list.map(dealCard).join("")
    : `<p class="empty">No deals match those filters. Clear the search or lower the discount bar.</p>`;
  countLine.textContent = `Showing ${list.length} of ${DEALS.length} deals`;
}

function pillRow(row, values, current, onPick) {
  row.innerHTML = values
    .map((v) => `<button type="button" class="pill${v === current ? " active" : ""}" data-value="${v}">${v}</button>`)
    .join("");
  row.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      onPick(btn.dataset.value);
      writeHashState();
      syncControls();
      renderGrid();
    });
  });
}

function syncControls() {
  searchBox.value = state.query;
  sortSelect.value = state.sort;
  pillRow(categoryRow, CATEGORIES, state.category, (v) => { state.category = v; });
  pillRow(storeRow, STORES, state.store, (v) => { state.store = v; });
  pillRow(discountRow, ["Any", "30%+", "40%+", "50%+"], state.minDiscount === 0 ? "Any" : `${state.minDiscount}%+`, (v) => {
    state.minDiscount = v === "Any" ? 0 : Number.parseInt(v, 10);
  });
}

searchBox.addEventListener("input", () => {
  state.query = searchBox.value;
  writeHashState();
  renderGrid();
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  writeHashState();
  renderGrid();
});

readHashState();
syncControls();
renderCompare();
renderGrid();
