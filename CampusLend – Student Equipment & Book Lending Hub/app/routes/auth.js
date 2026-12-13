const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const db = require('../services/db');

router.get('/register', (req, res) => {
  res.render('pages/register', { title: 'Register' });
});

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      req.session.flash = { type: 'error', message: 'All fields are required.' };
      return res.redirect('/auth/register');
    }

    const existing = await db.query('SELECT id FROM users WHERE email = ?', [email.trim().toLowerCase()]);
    if (existing.length > 0) {
      req.session.flash = { type: 'error', message: 'Email is already registered.' };
      return res.redirect('/auth/register');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await db.query(
      'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [name.trim(), email.trim().toLowerCase(), passwordHash]
    );

    req.session.user = { id: result.insertId, name: name.trim(), email: email.trim().toLowerCase() };
    req.session.flash = { type: 'success', message: 'Account created! Welcome to CampusLend.' };
    res.redirect('/resources');
  } catch (err) {
    next(err);
  }
});

router.get('/login', (req, res) => {
  res.render('pages/login', { title: 'Login' });
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const users = await db.query('SELECT * FROM users WHERE email = ?', [email.trim().toLowerCase()]);
    if (users.length === 0) {
      req.session.flash = { type: 'error', message: 'Invalid email or password.' };
      return res.redirect('/auth/login');
    }

    const user = users[0];
    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      req.session.flash = { type: 'error', message: 'Invalid email or password.' };
      return res.redirect('/auth/login');
    }

    req.session.user = { id: user.id, name: user.name, email: user.email };
    req.session.flash = { type: 'success', message: `Welcome back, ${user.name}!` };
    res.redirect('/resources');
  } catch (err) {
    next(err);
  }
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

module.exports = router;
