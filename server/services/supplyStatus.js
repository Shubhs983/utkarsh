// Works out a school's supply status by comparing what it has with the minimum quantities.
//
// RULE (for each of the 15 items: ratio = quantity the school has / minimum quantity):
//   "good"     -> every item is at or above its minimum
//   "low"      -> at least one item is below its minimum, but none is below half of it
//   "critical" -> at least one item is below half of its minimum
//   "nodata"   -> the school has no document in school_metrics
const { MIN_SUPPLIES, CRITICAL_BELOW } = require('../config/minSupplies');

const TOTAL_ITEMS = Object.values(MIN_SUPPLIES).reduce((sum, items) => sum + items.length, 0);

function evaluateSupply(metrics) {
  if (!metrics) return { status: 'nodata', shortages: [] };

  const shortages = [];
  let anyCritical = false;

  for (const [category, items] of Object.entries(MIN_SUPPLIES)) {
    const stock = (metrics.supplies && metrics.supplies[category]) || {};

    for (const item of items) {
      // a missing or invalid number counts as 0
      const raw = Number(stock[item.key]);
      const quantity = Number.isFinite(raw) && raw > 0 ? raw : 0;

      if (quantity < item.minQuantity) {
        const ratio = quantity / item.minQuantity;
        if (ratio < CRITICAL_BELOW) anyCritical = true;
        shortages.push({
          name: item.name,
          unit: item.unit,
          quantity,
          minQuantity: item.minQuantity,
          ratio
        });
      }
    }
  }

  shortages.sort((a, b) => a.ratio - b.ratio); // the worst shortage first

  const status = shortages.length === 0 ? 'good' : anyCritical ? 'critical' : 'low';
  return { status, shortages };
}

module.exports = { evaluateSupply, TOTAL_ITEMS };