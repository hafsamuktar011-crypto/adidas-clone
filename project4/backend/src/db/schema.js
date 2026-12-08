// --CREATE DATABASE IF NOT EXISTS `adidas_db`;
// ---USE `adidas_db`;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS `adidas_db`;
CREATE USER IF NOT EXISTS 'adidas-admin'@'localhost' IDENTIFIED BY '123456789';
GRANT ALL PRIVILEGES ON `adidas_db`.* TO 'adidas-admin'@'localhost';
FLUSH PRIVILEGES;

USE adidas_db;

-- -----------------------------------------------------------------------------
-- 1. Users Table
-- Stores user account information.
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
    `user_id` INT AUTO_INCREMENT PRIMARY KEY,
    `first_name` VARCHAR(50) NOT NULL,
    `last_name` VARCHAR(50) NOT NULL,
    `email` VARCHAR(320) NOT NULL UNIQUE,
    `password` VARCHAR(255) DEFAULT NULL,
    `profile_picture` VARCHAR(500) DEFAULT NULL,
    `google_id` VARCHAR(255) UNIQUE DEFAULT NULL,
    `auth_provider` ENUM('local', 'google', 'both')
        NOT NULL DEFAULT 'local',
    `email_verified` BOOLEAN DEFAULT FALSE,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CHECK (`email` = LOWER(`email`)),
    
    INDEX `idx_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;



// CREATE TABLE IF NOT EXISTS products (
// id INT AUTO_INCREMENT PRIMARY KEY,
// product_name VARCHAR(100) NOT NULL,
// description TEXT,
// price DECIMAL(10,2) NOT NULL,
// category_id INT,
// created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
// updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
// );
