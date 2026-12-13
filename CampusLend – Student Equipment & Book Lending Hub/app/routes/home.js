const express = require('express');
const router = express.Router();
const db = require('../services/db');

router.get('/', async (req, res, next) => {
  try {
    const recentResources = await db.query(
      `SELECT r.*, u.name AS owner_name
       FROM resources r
       JOIN users u ON r.owner_id = u.id
       ORDER BY r.created_at DESC
       LIMIT 6`
    );
    res.render('pages/home', {
      title: 'CampusLend – Student Lending Hub',
      resources: recentResources
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
