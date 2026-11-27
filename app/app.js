// DealSleuth app state: search, category, store, discount filter and sort.
// One job: hold the current filter state and return the matching deals.
import { DEALS, discountPct, savedAmount } from "./deals.js";

export const CATEGORIES = [
  "All",
  "TVs & Monitors",
  "Laptops",
  "Audio",
  "Apple & Mobile",
  "Gaming",
  "Home & Kitchen",
  "Smart Home",
  "Toys",
  "Beauty",
  "Tools",
];

export const STORES = ["All", "Amazon", "Best Buy", "Walmart"];

export const VERDICT_RANK = { "new-low": 0, strong: 1, solid: 2, routine: 3 };

export const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "discount",
};

export function readHashState() {
  const hash = new URLSearchParams(window.location.hash.slice(1));
  if (hash.get("q")) state.query = hash.get("q");
  if (hash.get("cat") && CATEGORIES.includes(hash.get("cat"))) state.category = hash.get("cat");
  if (hash.get("store") && STORES.includes(hash.get("store"))) state.store = hash.get("store");
  const min = Number.parseInt(hash.get("min") || "0", 10);
  if ([0, 30, 40, 50].includes(min)) state.minDiscount = min;
  if (["discount", "savings", "price", "verdict"].includes(hash.get("sort"))) {
    state.sort = hash.get("sort");
  }
}

export function writeHashState() {
  const hash = new URLSearchParams();
  if (state.query) hash.set("q", state.query);
  if (state.category !== "All") hash.set("cat", state.category);
  if (state.store !== "All") hash.set("store", state.store);
  if (state.minDiscount) hash.set("min", String(state.minDiscount));
  if (state.sort !== "discount") hash.set("sort", state.sort);
  const text = hash.toString();
  history.replaceState(null, "", text ? `#${text}` : window.location.pathname);
}

export function filteredDeals() {
  const q = state.query.trim().toLowerCase();
  const list = DEALS.filter((deal) => {
    if (state.category !== "All" && deal.category !== state.category) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (discountPct(deal) < state.minDiscount) return false;
    if (q) {
      const hay = `${deal.name} ${deal.store} ${deal.category} ${deal.source}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  const by = {
    discount: (a, b) => discountPct(b) - discountPct(a) || savedAmount(b) - savedAmount(a),
    savings: (a, b) => savedAmount(b) - savedAmount(a),
    price: (a, b) => a.sale - b.sale,
    verdict: (a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a),
  }[state.sort];
  return list.sort(by);
}

export function money(n) {
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function dealCount() {
  return DEALS.length;
}
