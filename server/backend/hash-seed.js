// hash-seed.js - hash password and insert/update admin user (ESM version)
import bcrypt from "bcrypt";
import pool from "./db.js";

const seed = async () => {
  try {
    const username = process.env.SEED_USERNAME || "admin";
    const plain = process.env.SEED_PASSWORD || "password123";
    const saltRounds = 10;
    const hash = await bcrypt.hash(plain, saltRounds);

    const [rows] = await pool.query('SELECT id FROM users WHERE username = ?', [username]);

    if (rows.length === 0) {
      await pool.query('INSERT INTO users (username, password) VALUES (?, ?)', [username, hash]);
      console.log('Inserted admin user with hashed password');
    } else {
      await pool.query('UPDATE users SET password = ? WHERE username = ?', [hash, username]);
      console.log('Updated admin user password to hashed value');
    }

    process.exit(0);
  } catch (err) {
    console.error('Failed to seed hashed user', err);
    process.exit(1);
  }
};

seed();
