// Works out supply status by comparing what a school has with the minimum quantities.
//
// RULE FOR ONE ITEM  (ratio = quantity the school has / minimum quantity)
//   "ok"       -> quantity is at or above the minimum
//   "low"      -> below the minimum, but not below half of it
//   "critical" -> below half of the minimum (CRITICAL_BELOW)
//
// RULE FOR THE WHOLE SCHOOL (decided by its WORST item)
//   "good"     -> every item is "ok"
//   "low"      -> at least one item is "low", none is "critical"
//   "critical" -> at least one item is "critical"
//   "nodata"   -> the school has no document in school_metrics
const { MIN_SUPPLIES, CRITICAL_BELOW } = require('../config/minSupplies');

const TOTAL_ITEMS = Object.values(MIN_SUPPLIES).reduce((sum, items) => sum + items.length, 0);

// State of one item
function itemState(quantity, minQuantity) {
  if (quantity >= minQuantity) return 'ok';
  return quantity / minQuantity < CRITICAL_BELOW ? 'critical' : 'low';
}

// Joins the minimum list (config file) with the school's quantities (database),
// using each item's "key". Returns every item of every category with its state.
function readCategories(metrics) {
  return Object.entries(MIN_SUPPLIES).map(([category, items]) => {
    const stock = (metrics && metrics.supplies && metrics.supplies[category]) || {};

    return {
      key: category,
      label: category.charAt(0).toUpperCase() + category.slice(1),
      items: items.map((item) => {
        // a missing or invalid number counts as 0
        const raw = Number(stock[item.key]);
        const quantity = Number.isFinite(raw) && raw > 0 ? raw : 0;

        return {
          key: item.key,
          name: item.name,
          unit: item.unit,
          quantity,
          minQuantity: item.minQuantity,
          percent: Math.floor((quantity / item.minQuantity) * 100),
          state: itemState(quantity, item.minQuantity)
        };
      })
    };
  });
}

// Status of the whole school + its list of shortages (worst first)
function evaluateSupply(metrics) {
  if (!metrics) return { status: 'nodata', shortages: [] };

  const shortages = readCategories(metrics)
    .flatMap((category) => category.items)
    .filter((item) => item.state !== 'ok')
    .sort((a, b) => a.quantity / a.minQuantity - b.quantity / b.minQuantity);

  const anyCritical = shortages.some((item) => item.state === 'critical');
  const status = shortages.length === 0 ? 'good' : anyCritical ? 'critical' : 'low';
  return { status, shortages };
}

// Everything the details table needs for one school
function buildSupplyDetails(metrics) {
  const { status, shortages } = evaluateSupply(metrics);
  return {
    hasData: Boolean(metrics),
    status,
    shortageCount: shortages.length,
    totalItems: TOTAL_ITEMS,
    categories: metrics ? readCategories(metrics) : []
  };
}

module.exports = { evaluateSupply, buildSupplyDetails, TOTAL_ITEMS };