const mongoose = require('mongoose');
const CommentSchema = new mongoose.Schema({
feedbackItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'FeedbackItem' },
author: String,
message: String,
timestamp: { type: Date, default: Date.now },
replies: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment' }]
});
module.exports = mongoose.model('Comment', CommentSchema);