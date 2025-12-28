const express = require('express');
const { getDB } = require('../db');
const verifyToken = require('../middleware/auth');
const router = express.Router();

router.use(verifyToken);

router.get('/', async (req, res) => {
  const db = getDB();
  const { start_date, end_date } = req.query; // optional filtering
  try {
    let query = 'SELECT * FROM shifts WHERE user_id = ?';
    const params = [req.user.user_id];
    
    // Simple string comparison for dates (YYYY-MM-DD) works if consistent
    if (start_date && end_date) {
        query += ' AND date BETWEEN ? AND ?';
        params.push(start_date, end_date);
    }
    
    const shifts = await db.all(query, ...params);
    res.json(shifts);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.post('/batch', async (req, res) => {
    const db = getDB();
    const { shifts } = req.body; // Array of { worker_id, date, shift_type }
    // Or clear and replace logic?
    // The requirement says "generate shifts" and "manual edit".
    // For now, let's allow creating/updating shifts.
    
    try {
        await db.run('BEGIN TRANSACTION');
        for (const shift of shifts) {
            // Check if exists
            const existing = await db.get(
                'SELECT id FROM shifts WHERE user_id = ? AND worker_id = ? AND date = ?',
                req.user.user_id, shift.worker_id, shift.date
            );
            
            if (existing) {
                if (shift.shift_type === null || shift.shift_type === '') {
                     await db.run('DELETE FROM shifts WHERE id = ?', existing.id);
                } else {
                     await db.run('UPDATE shifts SET shift_type = ? WHERE id = ?', shift.shift_type, existing.id);
                }
            } else {
                if (shift.shift_type) {
                    await db.run(
                        'INSERT INTO shifts (user_id, worker_id, date, shift_type) VALUES (?, ?, ?, ?)',
                        req.user.user_id, shift.worker_id, shift.date, shift.shift_type
                    );
                }
            }
        }
        await db.run('COMMIT');
        res.json({ message: 'Shifts updated' });
    } catch (err) {
        await db.run('ROLLBACK');
        console.error(err);
        res.status(500).send('Server error');
    }
});

router.delete('/', async (req, res) => {
    const db = getDB();
    try {
        await db.run('DELETE FROM shifts WHERE user_id = ?', req.user.user_id);
        res.json({ message: 'All shifts cleared' });
    } catch (err) {
        res.status(500).send('Server error');
    }
});

module.exports = router;
