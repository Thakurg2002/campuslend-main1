CREATE DATABASE IF NOT EXISTS campuslend;
USE campuslend;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resources (
  id INT AUTO_INCREMENT PRIMARY KEY,
  owner_id INT NOT NULL,
  title VARCHAR(150) NOT NULL,
  category ENUM('Textbook', 'Calculator', 'Charger', 'Lab Kit', 'Other') NOT NULL DEFAULT 'Textbook',
  description TEXT,
  item_condition ENUM('New', 'Good', 'Fair') NOT NULL DEFAULT 'Good',
  status ENUM('available', 'borrowed') NOT NULL DEFAULT 'available',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS loans (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resource_id INT NOT NULL,
  borrower_id INT NOT NULL,
  status ENUM('pending', 'approved', 'returned', 'declined') NOT NULL DEFAULT 'pending',
  note VARCHAR(255),
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE,
  FOREIGN KEY (borrower_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Seed Demo Users (Password for all accounts: password123)
INSERT INTO users (name, email, password_hash) VALUES
('Alice Johnson', 'alice@roehampton.ac.uk', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'),
('Bob Smith', 'bob@roehampton.ac.uk', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'),
('Priya Patel', 'priya@roehampton.ac.uk', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'),
('Liam O''Connor', 'liam@roehampton.ac.uk', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy');

-- Seed Demo Resources
INSERT INTO resources (owner_id, title, category, description, item_condition, status) VALUES
(1, 'Clean Code by Robert C. Martin', 'Textbook', 'Paperback in great condition, ideal for Software Engineering coursework.', 'Good', 'available'),
(1, 'Casio fx-991EX Scientific Calculator', 'Calculator', 'University exam approved, fresh battery included.', 'New', 'borrowed'),
(1, 'Arduino Uno Starter Kit', 'Lab Kit', 'Includes breadboard, jumper wires, LEDs, and USB cable.', 'Good', 'available'),
(2, 'USB-C 65W Laptop Charger', 'Charger', 'Fast-charging GaN adapter, works with most laptops and tablets.', 'Good', 'available'),
(2, 'Introduction to Algorithms (CLRS)', 'Textbook', '3rd Edition hardcover, lightly highlighted in chapters 1-4.', 'Fair', 'available'),
(2, 'HDMI to USB-C Display Adapter', 'Other', 'Useful for connecting laptops to lab monitors and projectors.', 'New', 'available'),
(3, 'Design Patterns (Gang of Four)', 'Textbook', 'Classic OOP reference book, clean pages.', 'Good', 'available'),
(3, 'Raspberry Pi 4 Model B (4GB)', 'Lab Kit', 'Comes with power supply and micro-HDMI cable.', 'Good', 'borrowed'),
(4, 'MacBook MagSafe 3 Charger', 'Charger', 'Original braided cable and 67W power brick.', 'Good', 'available'),
(4, 'Noise-Cancelling Study Headphones', 'Other', 'Over-ear wired headphones, great for library sessions.', 'Fair', 'available');

-- Seed Demo Loans
INSERT INTO loans (resource_id, borrower_id, status, note) VALUES
(2, 2, 'approved', 'Need it for Thursday''s maths quiz, will return Friday.'),
(1, 3, 'pending', 'Can I pick this up at the library after 2pm?'),
(8, 1, 'approved', 'Borrowing for my embedded systems lab this week.'),
(4, 4, 'returned', 'Forgot my charger at home, thanks for lending it!');
