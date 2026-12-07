// --CREATE DATABASE IF NOT EXISTS `adidas_db`;
// ---USE `adidas_db`;

// --CREATE DATABASE IF NOT EXISTS `adidas_db`;
// --CREATE USER IF NOT EXISTS 'adidas-admin'@'localhost' IDENTIFIED BY '123456789';
// --GRANT ALL PRIVILEGES ON `adidas_db`.* TO 'adidas-admin'@'localhost';
// --FLUSH PRIVILEGES;

// ---USE adidas_db;

// ----CREATE TABLE IF NOT EXISTS users (
//     --id INT AUTO_INCREMENT PRIMARY KEY,

//     first_name VARCHAR(50) NOT NULL,

//     last_name VARCHAR(50) NOT NULL,

//     email VARCHAR(100) NOT NULL UNIQUE,

//     password_hash VARCHAR(255) NOT NULL,

//     phone VARCHAR(20) DEFAULT NULL,

//     role ENUM('customer', 'admin') DEFAULT 'customer',

//     is_active BOOLEAN DEFAULT TRUE,

//     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

//     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//         ON UPDATE CURRENT_TIMESTAMP
// );

// CREATE TABLE IF NOT EXISTS products (
// id INT AUTO_INCREMENT PRIMARY KEY,
// product_name VARCHAR(100) NOT NULL,
// description TEXT,
// price DECIMAL(10,2) NOT NULL,
// category_id INT,
// created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
// updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
// );
