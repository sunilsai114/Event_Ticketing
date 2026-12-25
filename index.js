// index.js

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

// Errors raised before a route runs, such as malformed JSON. Their messages
// quote the request body, which may hold a password, so log only the type.
app.use((err, req, res, next) => {
  const status = err.status || 500;
  console.error('Request failed:', status, err.type || err.name);
  res.status(status).json({ error: status < 500 ? 'Invalid request.' : 'Something went wrong.' });
});


// 4. Start listening on a port
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

