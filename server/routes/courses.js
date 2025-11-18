// server/routes/courses.js
const express = require('express');
const router = express.Router();
const pool = require('../backend/db');

// GET /courses
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// POST /courses
router.post('/', async (req, res) => {
  try {
    const { title, shortInfo, details } = req.body;
    const [result] = await pool.query(
      'INSERT INTO courses (title, shortInfo, details) VALUES (?, ?, ?)',
      [title, shortInfo, details]
    );
    const [rows] = await pool.query('SELECT * FROM courses WHERE id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// PUT /courses/:id
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, shortInfo, details } = req.body;
    await pool.query(
      'UPDATE courses SET title = ?, shortInfo = ?, details = ? WHERE id = ?',
      [title, shortInfo, details, id]
    );
    const [rows] = await pool.query('SELECT * FROM courses WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// DELETE /courses/:id
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM courses WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});
 
module.exports = router;