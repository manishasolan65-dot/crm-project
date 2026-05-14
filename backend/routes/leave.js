const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/', async (req, res) => {
  const [leaves] = await db.query('SELECT * FROM leaves ORDER BY applied_at DESC');
  res.json(leaves);
});

router.post('/', async (req, res) => {
  const { employee_id, employee_name, leave_type, from_date, to_date, reason } = req.body;
  await db.query(
    'INSERT INTO leaves (employee_id, employee_name, leave_type, from_date, to_date, reason) VALUES (?,?,?,?,?,?)',
    [employee_id, employee_name, leave_type, from_date, to_date, reason]
  );
  res.json({ msg: 'Leave applied' });
});

router.put('/:id', async (req, res) => {
  await db.query('UPDATE leaves SET status =? WHERE id =?', [req.body.status, req.params.id]);
  res.json({ msg: 'Status updated' });
});

module.exports = router;