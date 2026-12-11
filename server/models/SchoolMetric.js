// School metrics -> MongoDB collection named "school_metrics".
// ONE document per school. It stores how much of each supply item the school has right now.
// (The minimum quantities are the same for all schools, so they live in config/minSupplies.js.)
const mongoose = require('mongoose');

// A number that cannot be negative; 0 if not given
const quantity = () => ({ type: Number, min: 0, default: 0 });

const schoolMetricSchema = new mongoose.Schema({
  // The _id of the school in the "schools" collection, e.g. "school101"
  school: { type: String, ref: 'School', required: true, unique: true },

  supplies: {
    pads: {
      sanitaryPads: quantity(),   // packs
      disposalBags: quantity()    // packs
    },
    books: {
      textbookSet: quantity(),    // sets
      notebooks: quantity(),      // pieces
      pensAndPencils: quantity()  // pieces
    },
    medicines: {
      paracetamol: quantity(),    // strips
      ors: quantity(),            // sachets
      antiseptic: quantity(),     // bottles
      bandages: quantity(),       // packs
      ironFolic: quantity(),      // tablets
      albendazole: quantity()     // tablets
    },
    food: {
      rice: quantity(),           // kg
      dal: quantity(),            // kg
      cookingOil: quantity(),     // litres
      eggs: quantity()            // pieces
    }
  }
});

module.exports = mongoose.model('SchoolMetric', schoolMetricSchema, 'school_metrics');