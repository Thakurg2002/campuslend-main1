const path = require('path');
const express = require('express');
const { sessionMiddleware, attachLocals } = require('./middleware/session');

const homeRoutes = require('./routes/home');
const authRoutes = require('./routes/auth');
const resourceRoutes = require('./routes/resources');
const loanRoutes = require('./routes/loans');

const app = express();

// View engine setup
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, '..', 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'static')));
app.use(sessionMiddleware);
app.use(attachLocals);

// Routes
app.use('/', homeRoutes);
app.use('/auth', authRoutes);
app.use('/resources', resourceRoutes);
app.use('/loans', loanRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).render('pages/error', {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('pages/error', {
    title: 'Server Error',
    message: 'Something went wrong. Please try again later.'
  });
});

module.exports = app;
