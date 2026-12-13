const express = require('express');
const router = express.Router();
const db = require('../services/db');
const { requireAuth } = require('../middleware/auth');

// List & search resources
router.get('/', async (req, res, next) => {
  try {
    const { q, category } = req.query;
    let sql = `SELECT r.*, u.name AS owner_name
               FROM resources r
               JOIN users u ON r.owner_id = u.id
               WHERE 1=1`;
    const params = [];

    if (q && q.trim()) {
      sql += ' AND (r.title LIKE ? OR r.description LIKE ?)';
      params.push(`%${q.trim()}%`, `%${q.trim()}%`);
    }
    if (category && category !== 'All') {
      sql += ' AND r.category = ?';
      params.push(category);
    }
    sql += ' ORDER BY r.created_at DESC';

    const resources = await db.query(sql, params);
    res.render('pages/resources', {
      title: 'Browse Resources',
      resources,
      q: q || '',
      category: category || 'All'
    });
  } catch (err) {
    next(err);
  }
});

// New resource form
router.get('/new', requireAuth, (req, res) => {
  res.render('pages/resource-form', { title: 'List an Item', resource: null });
});

// Create resource
router.post('/new', requireAuth, async (req, res, next) => {
  try {
    const { title, category, description, item_condition } = req.body;
    if (!title || !category) {
      req.session.flash = { type: 'error', message: 'Title and category are required.' };
      return res.redirect('/resources/new');
    }

    await db.query(
      'INSERT INTO resources (owner_id, title, category, description, item_condition) VALUES (?, ?, ?, ?, ?)',
      [req.session.user.id, title.trim(), category, description || '', item_condition || 'Good']
    );
    req.session.flash = { type: 'success', message: 'Item listed successfully!' };
    res.redirect('/resources');
  } catch (err) {
    next(err);
  }
});

// Resource detail
router.get('/:id', async (req, res, next) => {
  try {
    const rows = await db.query(
      `SELECT r.*, u.name AS owner_name, u.email AS owner_email
       FROM resources r
       JOIN users u ON r.owner_id = u.id
       WHERE r.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).render('pages/error', { title: 'Not Found', message: 'Resource not found.' });
    }
    res.render('pages/resource-detail', {
      title: rows[0].title,
      resource: rows[0]
    });
  } catch (err) {
    next(err);
  }
});

// Delete resource (owner only)
router.post('/:id/delete', requireAuth, async (req, res, next) => {
  try {
    await db.query('DELETE FROM resources WHERE id = ? AND owner_id = ?', [req.params.id, req.session.user.id]);
    req.session.flash = { type: 'success', message: 'Item removed.' };
    res.redirect('/resources');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
