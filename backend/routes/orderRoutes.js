const express = require('express');
const router = express.Router();
const db = require('../db');

// Place new order
router.post('/new', (req, res) => {
  const { table_id, items } = req.body;
  if (!table_id || !Array.isArray(items)) return res.status(400).json({ error: "Invalid data" });

  db.run("INSERT INTO orders (table_id, status) VALUES (?, 'PLACED')", [table_id], function(err) {
    if (err) return res.status(500).send(err);
    const orderId = this.lastID;
    const stmt = db.prepare("INSERT INTO order_items (order_id, item_id, quantity) VALUES (?, ?, ?)");
    items.forEach(it => stmt.run(orderId, it.item_id, it.qty));
    stmt.finalize();
    res.json({ order_id: orderId, status: "PLACED" });
  });
});

// Get order status
router.get('/status/:id', (req, res) => {
  db.get("SELECT id, table_id, status, created_at FROM orders WHERE id = ?", [req.params.id], (err, row) => {
    if (err) return res.status(500).send(err);
    if (!row) return res.status(404).json({ error: "Order not found" });
    res.json(row);
  });
});

// Order details
router.get('/details/:id', (req, res) => {
  const query = `SELECT mi.id AS item_id, mi.name, mi.price, oi.quantity
                 FROM order_items oi
                 JOIN menu_items mi ON mi.id = oi.item_id
                 WHERE oi.order_id = ?`;
  db.all(query, [req.params.id], (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json({ items: rows });
  });
});

// Bill
router.get('/bill/:id', (req, res) => {
  const query = `SELECT mi.name, mi.price, oi.quantity
                 FROM order_items oi
                 JOIN menu_items mi ON mi.id = oi.item_id
                 WHERE oi.order_id = ?`;
  db.all(query, [req.params.id], (err, rows) => {
    if (err) return res.status(500).send(err);
    let total = 0;
    rows.forEach(r => total += r.price * r.quantity);
    const tax = +(total * 0.05).toFixed(2);
    const grandTotal = +(total + tax).toFixed(2);
    res.json({ items: rows, total, tax, grandTotal });
  });
});

// Update order status
router.put('/update/:id', (req, res) => {
  db.run("UPDATE orders SET status = ? WHERE id = ?", [req.body.status, req.params.id], err => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Status updated" });
  });
});

// All orders
router.get('/all', (req, res) => {
  db.all("SELECT * FROM orders ORDER BY created_at DESC", (err, rows) => {
    if (err) return res.status(500).send(err);
    res.json(rows);
  });
});

module.exports = router;

