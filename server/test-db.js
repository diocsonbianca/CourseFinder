const mysql = require('mysql2/promise');

(async () => {
  try {
    const conn = await mysql.createConnection({
      host: 'localhost',      // XAMPP MySQL host
      user: 'root',           // XAMPP MySQL user
      password: '',           // root password (usually blank)
      database: 'suggested_courses' // your database
    });
    const [rows] = await conn.query('SELECT 1+1 AS result');
    console.log('DB connection OK:', rows);
    await conn.end();
  } catch (err) {
    console.error('DB connection failed:', err.message);
  }
})();
