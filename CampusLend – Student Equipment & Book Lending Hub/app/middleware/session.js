const session = require('express-session');

const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || 'campuslend-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 24 // 24 hours
  }
});

function attachLocals(req, res, next) {
  res.locals.user = req.session.user || null;
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  next();
}

module.exports = { sessionMiddleware, attachLocals };
