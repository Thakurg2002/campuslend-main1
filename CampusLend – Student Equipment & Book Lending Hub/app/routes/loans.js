const express = require('express');
const router = express.Router();
const db = require('../services/db');
const { requireAuth } = require('../middleware/auth');

// View my borrow requests and incoming requests for my items
router.get('/', requireAuth, async (req, res, next) => {
  try {
    const userId = req.session.user.id;

    const myRequests = await db.query(
      `SELECT l.*, r.title, r.category, u.name AS owner_name
       FROM loans l
       JOIN resources r ON l.resource_id = r.id
       JOIN users u ON r.owner_id = u.id
       WHERE l.borrower_id = ?
       ORDER BY l.requested_at DESC`,
      [userId]
    );

    const incomingRequests = await db.query(
      `SELECT l.*, r.title, r.category, u.name AS borrower_name
       FROM loans l
       JOIN resources r ON l.resource_id = r.id
       JOIN users u ON l.borrower_id = u.id
       WHERE r.owner_id = ?
       ORDER BY l.requested_at DESC`,
      [userId]
    );

    res.render('pages/my-loans', {
      title: 'My Loans & Requests',
      myRequests,
      incomingRequests
    });
  } catch (err) {
    next(err);
  }
});

// Request to borrow a resource
router.post('/request/:resourceId', requireAuth, async (req, res, next) => {
  try {
    const resourceId = req.params.resourceId;
    const { note } = req.body;
    const resources = await db.query('SELECT * FROM resources WHERE id = ?', [resourceId]);

    if (resources.length === 0) {
      req.session.flash = { type: 'error', message: 'Item not found.' };
      return res.redirect('/resources');
    }
    const item = resources[0];
    if (item.owner_id === req.session.user.id) {
      req.session.flash = { type: 'error', message: 'You cannot borrow your own item.' };
      return res.redirect(`/resources/${resourceId}`);
    }
    if (item.status !== 'available') {
      req.session.flash = { type: 'error', message: 'This item is currently borrowed.' };
      return res.redirect(`/resources/${resourceId}`);
    }

    await db.query(
      'INSERT INTO loans (resource_id, borrower_id, note) VALUES (?, ?, ?)',
      [resourceId, req.session.user.id, note || '']
    );
    req.session.flash = { type: 'success', message: 'Borrow request sent!' };
    res.redirect('/loans');
  } catch (err) {
    next(err);
  }
});

// Update loan status (approve, decline, return)
router.post('/:loanId/status', requireAuth, async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ['approved', 'declined', 'returned'];
    if (!allowed.includes(status)) {
      return res.redirect('/loans');
    }

    const loans = await db.query(
      `SELECT l.*, r.owner_id FROM loans l JOIN resources r ON l.resource_id = r.id WHERE l.id = ?`,
      [req.params.loanId]
    );
    if (loans.length === 0) {
      req.session.flash = { type: 'error', message: 'Loan not found.' };
      return res.redirect('/loans');
    }

    const loan = loans[0];
    const isOwner = loan.owner_id === req.session.user.id;
    const isBorrowerReturning = loan.borrower_id === req.session.user.id && status === 'returned' && loan.status === 'approved';

    if (!isOwner && !isBorrowerReturning) {
      req.session.flash = { type: 'error', message: 'Unauthorized action.' };
      return res.redirect('/loans');
    }

    await db.query('UPDATE loans SET status = ? WHERE id = ?', [status, req.params.loanId]);

    if (status === 'approved') {
      await db.query('UPDATE resources SET status = "borrowed" WHERE id = ?', [loan.resource_id]);
    } else if (status === 'returned') {
      await db.query('UPDATE resources SET status = "available" WHERE id = ?', [loan.resource_id]);
    }

    req.session.flash = { type: 'success', message: `Loan marked as ${status}.` };
    res.redirect('/loans');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
