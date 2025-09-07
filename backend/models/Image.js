/* const mongoose = require("mongoose");
const ImageSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
  filename: String,
  path: String,
  uploadedAt: { type: Date, default: Date.now },
});
module.exports = mongoose.model("Image", ImageSchema);
 */
const mongoose = require('mongoose');


const imageSchema = new mongoose.Schema({
filename: String,
path: String,
projectId: mongoose.Schema.Types.ObjectId,
});


module.exports = mongoose.model('Image', imageSchema);