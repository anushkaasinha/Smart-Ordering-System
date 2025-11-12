CREATE DATABASE IF NOT EXISTS urban_desi;
USE urban_desi;

CREATE TABLE IF NOT EXISTS menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  price DECIMAL(10,2)
);

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  table_id INT,
  status ENUM('PLACED','MAKING','SERVED') DEFAULT 'PLACED',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT,
  item_id INT,
  quantity INT,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (item_id) REFERENCES menu_items(id)
);

INSERT INTO menu_items (name, price) VALUES
('Paneer Tikka', 180.00),
('Butter Chicken', 220.00),
('Masala Dosa', 120.00),
('Cold Coffee', 90.00),
('Chole Bhature', 150.00)
ON DUPLICATE KEY UPDATE name = VALUES(name);
