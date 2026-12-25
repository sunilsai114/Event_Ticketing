// routes/authRoutes.js

const express = require('express');
const router = express.Router(); // <-- This line creates the router instance

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user'); // Import your User model

// Signing key for tokens. Refuse to start without a real one.
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error('Set JWT_SECRET to a random string of at least 32 characters.');
}

// Anything but a string would change the meaning of the database query
const isText = (value) => typeof value === 'string' && value.length > 0;

//////////////////////////////////////
// USER REGISTRATION: POST /auth/register
//////////////////////////////////////
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!isText(email) || !isText(password)) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    // Check if a user with this email already exists
    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'Email already taken.' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user record
    const newUser = await User.create({
      email,
      password: hashedPassword,
    });

    // Generate a JWT token
    const token = jwt.sign({ userId: newUser.id, email: newUser.email }, JWT_SECRET, {
      expiresIn: '1h',
    });

    res.json({
      message: 'Registration successful',
      user: { id: newUser.id, email: newUser.email },
      token,
    });
  } catch (error) {
    console.error('Error in /register:', error.message);
    res.status(500).json({ error: 'Registration failed.' });
  }
});

//////////////////////////////////////
// USER LOGIN: POST /auth/login
//////////////////////////////////////
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!isText(email) || !isText(password)) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: '1h',
    });

    res.json({
      message: 'Login successful',
      user: { id: user.id, email: user.email },
      token,
    });
  } catch (error) {
    console.error('Error in /login:', error.message);
    res.status(500).json({ error: 'Login failed.' });
  }
});

module.exports = router;
