const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');


// Add comment
router.post('/', async (req, res) => {
const comment = new Comment(req.body);
await comment.save();
res.json(comment);
});


// Get comments by feedback item
router.get('/:feedbackItemId', async (req, res) => {
const { feedbackItemId } = req.params;
const comments = await Comment.find({ feedbackItemId }).populate('replies');
res.json(comments);
});


module.exports = router;