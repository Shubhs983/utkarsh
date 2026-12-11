// Minimum quantity every school must have of each item (same for all schools).
// "key" is the field name used inside a school_metrics document.
const MIN_SUPPLIES = {
  pads: [
    { key: 'sanitaryPads',   name: 'Sanitary pads (pack of 6)', unit: 'packs',   minQuantity: 320 },
    { key: 'disposalBags',   name: 'Disposal bags',             unit: 'packs',   minQuantity: 16 }
  ],
  books: [
    { key: 'textbookSet',    name: 'Textbook set',              unit: 'sets',    minQuantity: 320 },
    { key: 'notebooks',      name: 'Notebooks',                 unit: 'pieces',  minQuantity: 1280 },
    { key: 'pensAndPencils', name: 'Pens and pencils',          unit: 'pieces',  minQuantity: 640 }
  ],
  medicines: [
    { key: 'paracetamol',    name: 'Paracetamol 500 mg',        unit: 'strips',  minQuantity: 16 },
    { key: 'ors',            name: 'ORS sachets',               unit: 'sachets', minQuantity: 64 },
    { key: 'antiseptic',     name: 'Antiseptic solution',       unit: 'bottles', minQuantity: 5 },
    { key: 'bandages',       name: 'Bandages and cotton',       unit: 'packs',   minQuantity: 16 },
    { key: 'ironFolic',      name: 'Iron-folic acid tablets',   unit: 'tablets', minQuantity: 1280 },
    { key: 'albendazole',    name: 'Albendazole (deworming)',   unit: 'tablets', minQuantity: 320 }
  ],
  food: [
    { key: 'rice',           name: 'Rice',                      unit: 'kg',      minQuantity: 269 },
    { key: 'dal',            name: 'Dal',                       unit: 'kg',      minQuantity: 68 },
    { key: 'cookingOil',     name: 'Cooking oil',               unit: 'litres',  minQuantity: 12 },
    { key: 'eggs',           name: 'Eggs',                      unit: 'pieces',  minQuantity: 2240 }
  ]
};

// An item counts as "critical" when the school has LESS than this fraction of the minimum.
// 0.5 = less than half of the minimum. Change this one number to make the rule stricter or looser.
const CRITICAL_BELOW = 0.5;

module.exports = { MIN_SUPPLIES, CRITICAL_BELOW };