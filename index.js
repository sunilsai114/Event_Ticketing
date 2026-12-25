// index.js

// Load variables from .env before anything reads them
require('dotenv').config();

// 1. Import Express
const express = require('express');

// 2. Create an Express app
const app = express();

// 3. Define a simple GET route
app.get('/', (req, res) => {
  res.send('Hello, from our Event Ticketing App!');
});

//Import Sequelize isntance
const sequelize = require('./db/sequelize');

//Import User model
const User = require('./models/user');

//Middleware to parse JSON
app.use(express.json());

//let's sync our models once the app starts
(async () => {
  try {
    await sequelize.sync({alter: true});
    console.log('Database synced');
  } catch (error) {
    console.error('Error syncing database:', error);
  }
})();

//a test route to verify the server
app.get('/test', (req, res) => {
  res.send('Server is working!');
});

// Import auth routes
const authRoutes = require('./routes/authRoutes');

// Mount the auth routes on the path /auth
app.use('/auth', authRoutes);


// 4. Start listening on a port
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

