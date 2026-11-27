// DealSleuth compare strip: the same product at more than one store,
// side by side, so a shopper can see the cheapest place at a glance.
import { DEALS, discountPct } from "./deals.js";
import { money } from "./app.js";

const strip = document.getElementById("compare-strip");

function groupKey(deal) {
  return deal.compare || null;
}

export function renderCompare() {
  const groups = new Map();
  for (const deal of DEALS) {
    const key = groupKey(deal);
    if (!key) continue;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(deal);
  }
  const blocks = [...groups.values()]
    .filter((rows) => rows.length > 1)
    .map((rows) => {
      const cheapest = Math.min(...rows.map((d) => d.sale));
      const cells = rows
        .map((d) => {
          const tag = d.sale === cheapest ? `<span class="best-tag">CHEAPEST</span>` : "";
          return `<div class="cmp-cell">
            <span class="cmp-store">${d.store}</span>
            <span class="cmp-price">${money(d.sale)}</span>
            <span class="cmp-pct">-${discountPct(d)}%</span>
            <a class="cmp-link" href="${d.link}" target="_blank" rel="noopener">View &rarr;</a>
            ${tag}
          </div>`;
        })
        .join("");
      return `<div class="cmp-block">
        <h3>${rows[0].name}</h3>
        <p class="cmp-was">List price ${money(rows[0].was)}</p>
        <div class="cmp-cells">${cells}</div>
      </div>`;
    })
    .join("");
  strip.innerHTML = blocks;
}
