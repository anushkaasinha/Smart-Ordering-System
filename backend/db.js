const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Creates a file urban_desi.db in the backend folder
const dbPath = path.join(__dirname, 'urban_desi.db');
const db = new sqlite3.Database(dbPath, err => {
  if (err) console.error("❌ Failed to connect to SQLite DB:", err);
  else console.log("✅ Connected to SQLite Database");
});

// Create tables if not exist
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS menu_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    price REAL
  )`);
  
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    table_id INTEGER,
    status TEXT DEFAULT 'PLACED',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER,
    item_id INTEGER,
    quantity INTEGER
  )`);

  db.run(`INSERT OR IGNORE INTO menu_items (id, name, price) VALUES
    (1, 'Paneer Tikka', 180),
    (2, 'Butter Chicken', 220),
    (3, 'Masala Dosa', 120),
    (4, 'Cold Coffee', 90),
    (5, 'Chole Bhature', 150)
  `);
});

module.exports = db;

