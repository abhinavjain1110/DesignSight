/* const mongoose = require('mongoose');
const FeedbackItemSchema = new mongoose.Schema({
imageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Image' },
category: String,
severity: String,
coordinates: { x: Number, y: Number, width: Number, height: Number },
recommendation: String,
roles: [String],
});
module.exports = mongoose.model('FeedbackItem', FeedbackItemSchema); */
const mongoose = require("mongoose");

const FeedbackItemSchema = new mongoose.Schema({
  imageId: { type: mongoose.Schema.Types.ObjectId, ref: "Image" },
  category: String,
  severity: String,
  coordinates: {
    x: Number,
    y: Number,
    width: Number,
    height: Number,
  },
  message: String,
  roles: [String],
});

module.exports = mongoose.model("FeedbackItem", FeedbackItemSchema);
