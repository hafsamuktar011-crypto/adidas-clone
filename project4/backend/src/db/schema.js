// --CREATE DATABASE IF NOT EXISTS `adidas_db`;
// ---USE `adidas_db`;

// --CREATE DATABASE IF NOT EXISTS `adidas_db`;
// --CREATE USER IF NOT EXISTS 'adidas-admin'@'localhost' IDENTIFIED BY '123456789';
// --GRANT ALL PRIVILEGES ON `adidas_db`.* TO 'adidas-admin'@'localhost';
// --FLUSH PRIVILEGES;

// ---USE adidas_db;



// CREATE TABLE IF NOT EXISTS products (
// id INT AUTO_INCREMENT PRIMARY KEY,
// product_name VARCHAR(100) NOT NULL,
// description TEXT,
// price DECIMAL(10,2) NOT NULL,
// category_id INT,
// created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
// updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
// );
