/* const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const Image = require('../models/Image');


const storage = multer.diskStorage({
destination: './uploads',
filename: (req, file, cb) => {
cb(null, Date.now() + path.extname(file.originalname));
}
});
const upload = multer({ storage });


router.post('/upload', upload.single('image'), async (req, res) => {
const image = new Image({
projectId: req.body.projectId,
filename: req.file.filename,
path: req.file.path
});
await image.save();
res.json(image);
});


module.exports = router; */
const express = require('express');
const multer = require('multer');
const path = require('path');
const Image = require('../models/Image');
const FeedbackItem = require('../models/FeedbackItem'); // Make sure this exists
const vision = require('@google-cloud/vision');
const { OpenAI } = require('openai');

const router = express.Router();

// Google Vision and OpenAI configuration
const client = new vision.ImageAnnotatorClient({ keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS });
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// Multer storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

// Upload endpoint
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    const { projectId } = req.body;

    // Save image details in database
    const newImage = new Image({
      filename: req.file.filename,
      path: req.file.path,
      projectId,
    });
    await newImage.save();

    // Call Google Vision API for text detection
    const [result] = await client.documentTextDetection(req.file.path);
    const fullText = result.fullTextAnnotation ? result.fullTextAnnotation.text : '';

    // Call OpenAI API for structured feedback
    const prompt = `Analyze the following design text and provide structured feedback with categories like Accessibility, Visual Hierarchy, Content Quality, etc. Include severity levels (high, medium, low), coordinates (x, y, width, height), actionable recommendations, and relevant team roles. Text: ${fullText}`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
    });

    // Parse the structured feedback response
    const feedbackData = JSON.parse(response.choices[0].message.content);

    // Save each feedback item in the database
    for (let item of feedbackData) {
      const feedbackItem = new FeedbackItem({
        imageId: newImage._id,
        category: item.category,
        severity: item.severity,
        coordinates: item.coordinates,
        message: item.message,
        roles: item.roles,
      });
      await feedbackItem.save();
    }

    res.json({ imageId: newImage._id, message: 'Image uploaded and analyzed successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
