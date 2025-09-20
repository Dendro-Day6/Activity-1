const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // default for XAMPP
  database: 'library_db'
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL database.');
});

// API route to search books
app.get('/search', (req, res) => {
  const q = req.query.query || '';
  const sql = `
    SELECT books.title, authors.name AS author, books.available_copies
    FROM books
    JOIN authors ON books.author_id = authors.id
    WHERE books.title LIKE ? OR authors.name LIKE ?
  `;
  db.query(sql, [`%${q}%`, `%${q}%`], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
