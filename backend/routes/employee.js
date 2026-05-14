const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/', async (req, res) => {
  const [employees] = await db.query('SELECT * FROM employees ORDER BY id DESC');
  res.json(employees);
});

router.post('/', async (req, res) => {
  const { name, email, phone, department, designation, joining_date, salary } = req.body;
  await db.query(
    'INSERT INTO employees (name, email, phone, department, designation, joining_date, salary) VALUES (?,?,?,?,?,?,?)',
    [name, email, phone, department, designation, joining_date, salary]
  );
  res.json({ msg: 'Employee added' });
});

router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM employees WHERE id =?', [req.params.id]);
  res.json({ msg: 'Employee deleted' });
});

module.exports = router;