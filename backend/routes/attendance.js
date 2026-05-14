const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/', async (req, res) => {
  const { date } = req.query;
  let query = 'SELECT * FROM attendance';
  let params = [];
  if (date) {
    query += ' WHERE date =?';
    params.push(date);
  }
  query += ' ORDER BY date DESC';
  const [attendance] = await db.query(query, params);
  res.json(attendance);
});

router.post('/', async (req, res) => {
  const { employee_id, employee_name, date, status, check_in, check_out } = req.body;
  await db.query(
    'INSERT INTO attendance (employee_id, employee_name, date, status, check_in, check_out) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE status=?, check_in=?, check_out=?',
    [employee_id, employee_name, date, status, check_in, check_out, status, check_in, check_out]
  );
  res.json({ msg: 'Attendance marked' });
});

module.exports = router;