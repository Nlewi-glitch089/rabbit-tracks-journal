
const mongoose = require("mongoose");

// Notes and sources are optional, but they can't be null. A default only fills in a
// missing value, so without this a request could save notes: null or sources: null,
// and the pages that expect text and a list would fail to show the entry.
// {PATH} is replaced by Mongoose with the field name, e.g. "notes can't be null."
const notNull = {
  validator: (value) => value !== null,
  message: "{PATH} can't be null."
};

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
    default: "",
    validate: notNull
  },
  sources: {
    type: [{
      title: {
        type: String,
        required: true,
        trim: true
      },
      url: {
        type: String,
        default: ""
      }
    }],
    validate: notNull
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("Entry", entrySchema);
