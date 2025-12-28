const express = require('express');
const { getDB } = require('../db');
const verifyToken = require('../middleware/auth');
const router = express.Router();

router.use(verifyToken);

router.get('/', async (req, res) => {
  const db = getDB();
  try {
    const settings = await db.get('SELECT * FROM settings WHERE user_id = ?', req.user.user_id);
    res.json(settings);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.put('/', async (req, res) => {
  const db = getDB();
  const { shift_mode, guards_morning, guards_afternoon, guards_night, guards_day, monthly_target, setup_completed } = req.body;
  try {
    await db.run(
      `UPDATE settings SET 
       shift_mode = COALESCE(?, shift_mode),
       guards_morning = COALESCE(?, guards_morning),
       guards_afternoon = COALESCE(?, guards_afternoon),
       guards_night = COALESCE(?, guards_night),
       guards_day = COALESCE(?, guards_day),
       monthly_target = COALESCE(?, monthly_target),
       setup_completed = COALESCE(?, setup_completed)
       WHERE user_id = ?`,
      shift_mode, guards_morning, guards_afternoon, guards_night, guards_day, monthly_target, setup_completed, req.user.user_id
    );
    const settings = await db.get('SELECT * FROM settings WHERE user_id = ?', req.user.user_id);
    res.json(settings);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
