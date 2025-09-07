/* const express = require('express');
const router = express.Router();
const FeedbackItem = require('../models/FeedbackItem');


// Create feedback item
router.post('/', async (req, res) => {
const item = new FeedbackItem(req.body);
await item.save();
res.json(item);
});


// Get feedback by imageId and role
router.get('/:imageId/:role', async (req, res) => {
const { imageId, role } = req.params;
const feedback = await FeedbackItem.find({ imageId, roles: role });
res.json(feedback);
});


module.exports = router; */
const express = require('express');
const FeedbackItem = require('../models/FeedbackItem');


const router = express.Router();


router.get('/:imageId', async (req, res) => {
try {
const feedback = await Feedback.find({ imageId: req.params.imageId });
res.json(feedback);
} catch (error) {
res.status(500).json({ error: error.message });
}
});


module.exports = router;