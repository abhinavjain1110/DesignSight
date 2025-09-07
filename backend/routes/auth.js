const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


// Register
router.post('/register', async (req, res) => {
const { username, password, role } = req.body;
const hashed = await bcrypt.hash(password, 10);
const user = new User({ username, password: hashed, role });
await user.save();
res.json({ message: 'User registered' });
});


// Login
router.post('/login', async (req, res) => {
const { username, password } = req.body;
const user = await User.findOne({ username });
if (!user) return res.status(404).json({ error: 'User not found' });
const valid = await bcrypt.compare(password, user.password);
if (!valid) return res.status(401).json({ error: 'Invalid password' });
const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
res.json({ token });
});


module.exports = router;