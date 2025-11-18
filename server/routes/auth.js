import express from "express";
import pool from "../backend/db.js";
import bcrypt from "bcrypt";

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'Missing username or password' });
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE username = ?', [username]);

    if (!rows.length) {
      recordAttempt(false);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = rows[0];

    const recordAttempt = async (success) => {
      try {
        const ip = req.headers['x-forwarded-for'] || req.ip || req.connection?.remoteAddress || null;
        const ua = req.get('User-Agent') || null;
        await pool.query(
          'INSERT INTO login_attempts (username, success, ip_address, user_agent) VALUES (?, ?, ?, ?)',
          [username, success ? 1 : 0, ip, ua]
        );
      } catch (e) {
        console.error('Failed to record login attempt', e);
      }
    };

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      recordAttempt(false);
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    recordAttempt(true);
    return res.json({ id: user.id, username: user.username });
  } catch (err) {
    console.error('Login error', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/auth/attempts
router.get('/attempts', async (req, res) => {
  try {
    const limit = Math.min(1000, Math.max(1, Number(req.query.limit) || 100));
    const [rows] = await pool.query(
      'SELECT id, username, success, ip_address, user_agent, created_at FROM login_attempts ORDER BY created_at DESC LIMIT ?',
      [limit]
    );
    res.json(rows);
  } catch (err) {
    console.error('Failed to fetch login attempts', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/auth/attempts
router.delete('/attempts', async (req, res) => {
  try {
    if (req.query.confirm !== '1') {
      return res.status(400).json({ error: 'Missing confirm=1 query parameter' });
    }
    const [result] = await pool.query('DELETE FROM login_attempts');
    res.json({ deleted: result.affectedRows });
  } catch (err) {
    console.error('Failed to delete login attempts', err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
