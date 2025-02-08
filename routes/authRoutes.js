// routes/authRoutes.js

const express = require('express');
const router = express.Router(); // <-- This line creates the router instance

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user'); // Import your User model

// In a production app, store your secret key in an environment variable
const JWT_SECRET = 'MY_SUPER_SECRET_KEY';

//////////////////////////////////////
// USER REGISTRATION: POST /auth/register
//////////////////////////////////////
router.post('/register', async (req, res) => {
  try {
    console.log('Registration request body:', req.body);
    const { email, password } = req.body;

    if (!email || !password) {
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
    console.error('Error in /register:', error);
    res.status(500).json({ error });
  }
});

//////////////////////////////////////
// USER LOGIN: POST /auth/login
//////////////////////////////////////
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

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
    console.error('Error in /login:', error);
    res.status(500).json({ error });
  }
});

module.exports = router;
