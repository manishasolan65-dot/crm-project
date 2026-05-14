const express = require('express');
const db = require('../config/db');
const router = express.Router();

router.get('/', async (req, res) => {
  const [tasks] = await db.query('SELECT * FROM tasks ORDER BY created_at DESC');
  res.json(tasks);
});

router.post('/', async (req, res) => {
  const { employee_id, employee_name, title, description, priority, due_date } = req.body;
  await db.query(
    'INSERT INTO tasks (employee_id, employee_name, title, description, priority, due_date) VALUES (?,?,?,?,?,?)',
    [employee_id, employee_name, title, description, priority, due_date]
  );
  res.json({ msg: 'Task created' });
});

router.put('/:id', async (req, res) => {
  await db.query('UPDATE tasks SET status =? WHERE id =?', [req.body.status, req.params.id]);
  res.json({ msg: 'Task updated' });
});

router.delete('/:id', async (req, res) => {
  await db.query('DELETE FROM tasks WHERE id =?', [req.params.id]);
  res.json({ msg: 'Task deleted' });
});

module.exports = router;