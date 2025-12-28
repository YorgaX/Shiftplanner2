const express = require('express');
const { getDB } = require('../db');
const verifyToken = require('../middleware/auth');
const router = express.Router();

router.use(verifyToken);

router.get('/', async (req, res) => {
  const db = getDB();
  try {
    const workers = await db.all('SELECT * FROM workers WHERE user_id = ?', req.user.user_id);
    res.json(workers);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.post('/', async (req, res) => {
  const db = getDB();
  const { first_name, last_name, email, phone, contract_type, min_monthly_fund, shift_preferences, relationship_preferences } = req.body;
  try {
    const result = await db.run(
      `INSERT INTO workers (user_id, first_name, last_name, email, phone, contract_type, min_monthly_fund, shift_preferences, relationship_preferences)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      req.user.user_id, first_name, last_name, email, phone, contract_type, min_monthly_fund, shift_preferences, relationship_preferences
    );
    const newWorker = await db.get('SELECT * FROM workers WHERE id = ?', result.lastID);
    res.status(201).json(newWorker);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

router.put('/:id', async (req, res) => {
  const db = getDB();
  const { first_name, last_name, email, phone, contract_type, min_monthly_fund, shift_preferences, relationship_preferences } = req.body;
  try {
    await db.run(
      `UPDATE workers SET
       first_name = ?, last_name = ?, email = ?, phone = ?, contract_type = ?, min_monthly_fund = ?, shift_preferences = ?, relationship_preferences = ?
       WHERE id = ? AND user_id = ?`,
      first_name, last_name, email, phone, contract_type, min_monthly_fund, shift_preferences, relationship_preferences, req.params.id, req.user.user_id
    );
    const updatedWorker = await db.get('SELECT * FROM workers WHERE id = ?', req.params.id);
    res.json(updatedWorker);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.delete('/:id', async (req, res) => {
    const db = getDB();
    try {
        await db.run('DELETE FROM workers WHERE id = ? AND user_id = ?', req.params.id, req.user.user_id);
        // Also delete associated shifts
        await db.run('DELETE FROM shifts WHERE worker_id = ? AND user_id = ?', req.params.id, req.user.user_id);
        res.json({ message: 'Worker deleted' });
    } catch (err) {
        res.status(500).send('Server error');
    }
});

module.exports = router;
