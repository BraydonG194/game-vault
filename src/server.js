require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const helmet = require('helmet');

const authRoutes = require('./routes/auth');
const gameRoutes = require('./routes/games');
const checkoutRoutes = require('./routes/checkouts');

const app = express();

// Security: standard HTTP security headers
app.use(helmet());

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Sessions: httpOnly cookie so client JS can't read it
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 2 }
}));

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api/auth', authRoutes);
app.use('/api/games', gameRoutes);
app.use('/api/checkouts', checkoutRoutes);

// Fallback error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Something went wrong' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Game Vault running at http://localhost:${PORT}`));
