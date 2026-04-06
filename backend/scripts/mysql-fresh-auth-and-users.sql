-- =============================================================================
-- Fresh MySQL setup: database + auth + `trng_users` (Node `/api/auth/register` & `/login`)
-- Run once (MySQL 5.7+ / 8.x):
--   mysql -u root -p < backend/scripts/mysql-fresh-auth-and-users.sql
-- Or paste into MySQL Workbench / Adminer after `mysql -u root -p`.
-- =============================================================================
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE DATABASE IF NOT EXISTS sft_trainings
  CHARACTER SET utf8
  COLLATE utf8_unicode_ci;
USE sft_trainings;

-- -----------------------------------------------------------------------------
-- Roles (registration maps user_type → role_id; see backend/routes/auth.js)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `trng_roles` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `role_name` VARCHAR(255) NOT NULL,
  `description` VARCHAR(500) DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

INSERT IGNORE INTO `trng_roles` (`id`, `role_name`, `description`, `status`) VALUES
(1, 'Admin', 'Full system administrator access', 1),
(2, 'Student', 'Can enroll in courses and trainings', 1),
(3, 'Trainer', 'Can conduct trainings and view enrollments', 1),
(4, 'Marketing Executive', 'Marketing and sales access', 1),
(5, 'Franchise', 'Franchise partner access', 1),
(7, 'User', 'Basic registered user', 1),
(8, 'Channel Partner', 'External partner access', 1),
(9, 'Corporate User', 'Company employee access', 1);

-- -----------------------------------------------------------------------------
-- Companies table (required: `trng_users.company_id` → FK)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `trng_company_tbl` (
  `company_id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `company_name` VARCHAR(255) NOT NULL,
  `company_code` VARCHAR(50) DEFAULT NULL,
  `referrer_code` VARCHAR(50) DEFAULT NULL,
  `contact_person` VARCHAR(255) DEFAULT NULL,
  `email` VARCHAR(255) DEFAULT NULL,
  `phone` VARCHAR(50) DEFAULT NULL,
  `address` TEXT DEFAULT NULL,
  `city` VARCHAR(100) DEFAULT NULL,
  `state` VARCHAR(100) DEFAULT NULL,
  `country` VARCHAR(100) DEFAULT NULL,
  `pincode` VARCHAR(20) DEFAULT NULL,
  `gst_number` VARCHAR(50) DEFAULT NULL,
  `pan_number` VARCHAR(50) DEFAULT NULL,
  `logo` VARCHAR(255) DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  `payment_total` DECIMAL(12,2) DEFAULT NULL COMMENT 'Stored payment total for company list display',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`company_id`),
  KEY `company_code` (`company_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- -----------------------------------------------------------------------------
-- Users (SHA1 passwords; same as PHP / backend)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `trng_users` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `candidate_name` VARCHAR(255) DEFAULT NULL,
  `candidate_type` VARCHAR(255) DEFAULT NULL,
  `company_referrer_code` VARCHAR(255) DEFAULT NULL,
  `company_id` INT(11) UNSIGNED DEFAULT NULL,
  `asso_company` INT(11) DEFAULT NULL,
  `mobile` VARCHAR(255) DEFAULT NULL,
  `email` VARCHAR(255) DEFAULT NULL,
  `biography` VARCHAR(1024) DEFAULT NULL,
  `password` VARCHAR(255) DEFAULT NULL,
  `role_id` INT(11) DEFAULT NULL,
  `date_of_birth` DATE DEFAULT NULL,
  `industry` VARCHAR(255) DEFAULT NULL,
  `designation` VARCHAR(255) DEFAULT NULL,
  `experience` VARCHAR(255) DEFAULT NULL,
  `date_added` VARCHAR(255) DEFAULT NULL,
  `country` VARCHAR(255) DEFAULT NULL,
  `is_logged` INT(11) DEFAULT NULL,
  `is_logged_datetime` DATETIME DEFAULT NULL,
  `status` INT(11) DEFAULT NULL,
  `user_referrer_code` VARCHAR(225) DEFAULT NULL,
  `user_referrer_id` INT(11) DEFAULT NULL,
  `image` VARCHAR(556) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_trng_users_email` (`email`),
  KEY `idx_trng_users_mobile` (`mobile`(191)),
  KEY `company_id` (`company_id`),
  CONSTRAINT `trng_users_ibfk_1` FOREIGN KEY (`company_id`) REFERENCES `trng_company_tbl` (`company_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- -----------------------------------------------------------------------------
-- Optional: demo admin (password: 123456 → SHA1 hex; change after first login)
-- DELETE FROM trng_users WHERE email = 'admin@gmail.com';
-- -----------------------------------------------------------------------------
INSERT IGNORE INTO `trng_users` (
  `id`, `candidate_name`, `mobile`, `email`, `password`, `role_id`,
  `status`, `is_logged`, `is_logged_datetime`
) VALUES (
  1,
  'admin',
  '0000000000',
  'admin@gmail.com',
  '7c4a8d09ca3762af61e59520943dc26494f8941b',
  1,
  1,
  0,
  NULL
);

-- End of script
