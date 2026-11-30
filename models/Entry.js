
const mongoose = require("mongoose");

const entrySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  type: {
    type: String,
    enum: ["question", "discovery"],
    required: true
  },
  notes: {
    type: String,
    default: ""
  },
  sources: [{
    title: {
      type: String,
      required: true,
      trim: true
    },
    url: {
      type: String,
      default: ""
    }
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model("Entry", entrySchema);
