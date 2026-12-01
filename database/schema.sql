-- =======================================================
-- KataNusa - Kamus Digital Bahasa Daerah Indonesia
-- Database Relasional Schema (MySQL 8.0+ / MariaDB)
-- =======================================================

CREATE DATABASE IF NOT EXISTS `katanusa_db` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `katanusa_db`;

-- 1. Tabel Languages (Bahasa Daerah)
CREATE TABLE IF NOT EXISTS `languages` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `code` VARCHAR(20) NOT NULL UNIQUE,
  `description` TEXT,
  `region` VARCHAR(255),
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Tabel Dialects (Dialek Bahasa)
CREATE TABLE IF NOT EXISTS `dialects` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_id` INT NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `description` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`language_id`) REFERENCES `languages`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tabel Categories (Kategori Kosakata)
CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(100) NOT NULL UNIQUE,
  `icon` VARCHAR(50) DEFAULT 'Bookmark',
  `description` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Tabel Words (Kosakata Kamus)
CREATE TABLE IF NOT EXISTS `words` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_id` INT NOT NULL,
  `dialect_id` INT DEFAULT NULL,
  `category_id` INT DEFAULT NULL,
  `local_word` VARCHAR(150) NOT NULL,
  `indonesian_meaning` TEXT NOT NULL,
  `word_type` VARCHAR(50) DEFAULT 'Nomina',
  `pronunciation` VARCHAR(150) DEFAULT NULL,
  `audio_url` VARCHAR(255) DEFAULT NULL,
  `audio_type` VARCHAR(50) DEFAULT 'synthetic', -- 'recorded', 'synthetic', 'none'
  `example_local` TEXT,
  `example_indonesian` TEXT,
  `source` VARCHAR(255) DEFAULT 'Balai Bahasa Provinsi Lampung',
  `verification_status` ENUM('draft', 'review', 'verified') DEFAULT 'draft',
  `is_popular` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`language_id`) REFERENCES `languages`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`dialect_id`) REFERENCES `dialects`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`category_id`) REFERENCES `categories`(`id`) ON DELETE SET NULL,
  INDEX `idx_local_word` (`local_word`),
  INDEX `idx_verification` (`verification_status`),
  INDEX `idx_popular` (`is_popular`),
  FULLTEXT KEY `ft_word_search` (`local_word`, `indonesian_meaning`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Tabel Users (Admin & Pengguna)
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) DEFAULT 'admin',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Tabel Favorites (Kata Favorit Pengguna)
CREATE TABLE IF NOT EXISTS `favorites` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT DEFAULT NULL,
  `word_id` INT NOT NULL,
  `device_id` VARCHAR(100) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`word_id`) REFERENCES `words`(`id`) ON DELETE CASCADE,
  INDEX `idx_device_fav` (`device_id`),
  UNIQUE KEY `uq_user_word` (`user_id`, `word_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Tabel Culture Articles (Artikel Edukatif & Kebudayaan)
CREATE TABLE IF NOT EXISTS `culture_articles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `language_id` INT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL UNIQUE,
  `category` VARCHAR(100) NOT NULL,
  `summary` TEXT,
  `content` LONGTEXT NOT NULL,
  `reference` VARCHAR(255),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`language_id`) REFERENCES `languages`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
