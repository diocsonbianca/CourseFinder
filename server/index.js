import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css'; // for icons like <i className="bi bi-search">


require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'suggested_courses',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Courses CRUD
app.get('/courses', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database error' });
  }
});

app.post('/courses', async (req, res) => {
  const { title, shortInfo, details } = req.body;
  if (!title) return res.status(400).json({ message: 'Title required' });
  try {
    const [result] = await pool.query(
      'INSERT INTO courses (title, shortInfo, details) VALUES (?, ?, ?)',
      [title, shortInfo || '', details || '']
    );
    res.status(201).json({ id: result.insertId, title, shortInfo, details });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database insert error' });
  }
});

app.put('/courses/:id', async (req, res) => {
  const { id } = req.params;
  const { title, shortInfo, details } = req.body;
  if (!title) return res.status(400).json({ message: 'Title required' });
  try {
    const [result] = await pool.query(
      'UPDATE courses SET title=?, shortInfo=?, details=? WHERE id=?',
      [title, shortInfo || '', details || '', id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Course not found' });
    res.json({ id: Number(id), title, shortInfo, details });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database update error' });
  }
});

app.delete('/courses/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query('DELETE FROM courses WHERE id=?', [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Course not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Database delete error' });
  }
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
