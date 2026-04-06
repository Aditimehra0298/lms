-- =============================================
-- SFT LMS Database Setup Script
-- Created by: Aditi Mehra
-- Date: February 6, 2026
-- 
-- This database is mapped to the React Admin Panel
-- Compatible with existing PHP/MySQL system
-- =============================================

-- Create database if not exists
CREATE DATABASE IF NOT EXISTS sft_trainings;
USE sft_trainings;

-- =============================================
-- TABLE: trng_users (EXISTING - 562 users from senior's data)
-- This table contains all user data from the existing system
-- Password: SHA1 hashed (compatible with PHP)
-- =============================================
-- Note: trng_users table is already populated from trng_users (1).sql
-- Fields: id, candidate_name, mobile, email, password, role_id, 
--         date_of_birth, industry, designation, experience, status, etc.
--
-- Fresh install (empty MySQL): create database + trng_users + roles + company FK:
--   mysql -u root -p < backend/scripts/mysql-fresh-auth-and-users.sql

-- =============================================
-- TABLE: trng_roles
-- Maps role_id to role names
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_roles` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `role_name` VARCHAR(255) NOT NULL,
  `description` VARCHAR(500) DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

INSERT IGNORE INTO `trng_roles` (`id`, `role_name`, `description`) VALUES
(1, 'Admin', 'Full system administrator access'),
(2, 'Student', 'Can enroll in courses and trainings'),
(3, 'Trainer', 'Can conduct trainings and view enrollments'),
(4, 'Marketing Executive', 'Marketing and sales access'),
(5, 'Franchise', 'Franchise partner access'),
(7, 'User', 'Basic registered user'),
(8, 'Channel Partner', 'External partner access'),
(9, 'Corporate User', 'Company employee access');

-- =============================================
-- TABLE: trng_categories
-- Course/Training categories
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_categories` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_name` VARCHAR(255) NOT NULL,
  `description` TEXT DEFAULT NULL,
  `parent_id` INT(11) DEFAULT NULL,
  `image` VARCHAR(255) DEFAULT NULL,
  `sort_order` INT(11) DEFAULT 0,
  `status` INT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

INSERT IGNORE INTO `trng_categories` (`id`, `category_name`, `description`, `sort_order`) VALUES
(1, 'E-Learning', 'Self-paced online courses', 1),
(2, 'Classroom Training', 'In-person instructor-led training', 2),
(3, 'Live Online Training', 'Virtual instructor-led training', 3),
(4, 'Corporate Training', 'Customized corporate programs', 4);

-- =============================================
-- TABLE: trng_courses
-- All courses offered
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_courses` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `course_name` VARCHAR(500) NOT NULL,
  `course_code` VARCHAR(50) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `short_description` VARCHAR(500) DEFAULT NULL,
  `category_id` INT(11) DEFAULT NULL,
  `duration` VARCHAR(100) DEFAULT NULL,
  `duration_hours` INT(11) DEFAULT NULL,
  `price` DECIMAL(10,2) DEFAULT 0.00,
  `price_usd` DECIMAL(10,2) DEFAULT 0.00,
  `discount_price` DECIMAL(10,2) DEFAULT NULL,
  `image` VARCHAR(255) DEFAULT NULL,
  `syllabus` TEXT DEFAULT NULL,
  `requirements` TEXT DEFAULT NULL,
  `learning_outcomes` TEXT DEFAULT NULL,
  `trainer_id` INT(11) DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  `is_featured` INT(1) DEFAULT 0,
  `is_popular` INT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `category_id` (`category_id`),
  KEY `trainer_id` (`trainer_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

INSERT IGNORE INTO `trng_courses` (`id`, `course_name`, `course_code`, `category_id`, `duration`, `price`, `price_usd`, `status`, `is_featured`) VALUES
(1, 'ISO 9001:2015 Lead Auditor Training Course', 'ISO-9001-LA', 2, '5 Days', 25000.00, 350.00, 1, 1),
(2, 'ISO 14001:2015 EMS Internal Auditor Course', 'ISO-14001-IA', 1, '2 Days', 8000.00, 100.00, 1, 0),
(3, 'ISO 45001:2018 Internal Auditor Training Course', 'ISO-45001-IA', 2, '2 Days', 8000.00, 100.00, 1, 0),
(4, 'ESG Management Development Training Program', 'ESG-MDP', 1, '3 Days', 15000.00, 200.00, 1, 1),
(5, 'FSSC 22000 Lead Auditor Course', 'FSSC-22000-LA', 2, '5 Days', 30000.00, 400.00, 1, 1),
(6, 'ISO 22000:2018 Lead Auditor Course', 'ISO-22000-LA', 2, '5 Days', 28000.00, 380.00, 1, 0),
(7, 'HACCP Training Course', 'HACCP-TC', 3, '2 Days', 10000.00, 120.00, 1, 0),
(8, 'Six Sigma Green Belt Certification', 'SSGB', 3, '5 Days', 35000.00, 450.00, 1, 1);

-- =============================================
-- TABLE: trng_trainings
-- Training batches/sessions
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_trainings` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `training_name` VARCHAR(500) NOT NULL,
  `course_id` INT(11) DEFAULT NULL,
  `batch_code` VARCHAR(50) DEFAULT NULL,
  `start_date` DATE NOT NULL,
  `end_date` DATE NOT NULL,
  `start_time` TIME DEFAULT '09:00:00',
  `end_time` TIME DEFAULT '17:00:00',
  `exam_date` DATE DEFAULT NULL,
  `exam_time` TIME DEFAULT NULL,
  `location` VARCHAR(255) DEFAULT NULL,
  `venue_address` TEXT DEFAULT NULL,
  `mode` ENUM('online', 'offline', 'hybrid') DEFAULT 'online',
  `platform` VARCHAR(100) DEFAULT NULL,
  `meeting_link` VARCHAR(500) DEFAULT NULL,
  `max_participants` INT(11) DEFAULT 30,
  `enrolled_count` INT(11) DEFAULT 0,
  `trainer_id` INT(11) DEFAULT NULL,
  `price` DECIMAL(10,2) DEFAULT 0.00,
  `price_usd` DECIMAL(10,2) DEFAULT 0.00,
  `early_bird_price` DECIMAL(10,2) DEFAULT NULL,
  `early_bird_date` DATE DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  `is_upcoming` INT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `course_id` (`course_id`),
  KEY `trainer_id` (`trainer_id`),
  KEY `start_date` (`start_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

INSERT IGNORE INTO `trng_trainings` (`id`, `training_name`, `course_id`, `batch_code`, `start_date`, `end_date`, `exam_date`, `mode`, `status`) VALUES
(1, 'ISO 9001:2015 Lead Auditor - January 2026 Batch', 1, 'ISO9001-JAN26', '2026-01-05', '2026-01-09', '2026-01-10', 'online', 1),
(2, 'ISO 45001:2018 Internal Auditor - January 2026', 3, 'ISO45001-JAN26', '2026-01-21', '2026-01-22', '2026-01-23', 'online', 1),
(3, 'ISO 9001:2015 Lead Auditor - February 2026 Batch', 1, 'ISO9001-FEB26', '2026-02-10', '2026-02-14', '2026-02-15', 'online', 1),
(4, 'ESG Management Program - February 2026', 4, 'ESG-FEB26', '2026-02-20', '2026-02-22', '2026-02-23', 'online', 1),
(5, 'FSSC 22000 Lead Auditor - March 2026', 5, 'FSSC-MAR26', '2026-03-03', '2026-03-07', '2026-03-08', 'hybrid', 1);

-- =============================================
-- TABLE: trng_enrollments
-- User enrollments in trainings
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_enrollments` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `enrollment_number` VARCHAR(50) DEFAULT NULL,
  `user_id` INT(11) NOT NULL,
  `training_id` INT(11) DEFAULT NULL,
  `course_id` INT(11) DEFAULT NULL,
  `enrollment_date` DATE NOT NULL,
  `enrollment_type` ENUM('individual', 'corporate', 'channel_partner') DEFAULT 'individual',
  `payment_status` ENUM('pending', 'paid', 'partial', 'refunded') DEFAULT 'pending',
  `enrollment_status` ENUM('pending', 'confirmed', 'attended', 'completed', 'cancelled', 'no_show') DEFAULT 'pending',
  `attendance_percentage` DECIMAL(5,2) DEFAULT NULL,
  `exam_score` DECIMAL(5,2) DEFAULT NULL,
  `exam_status` ENUM('not_attempted', 'passed', 'failed') DEFAULT 'not_attempted',
  `certificate_issued` INT(1) DEFAULT 0,
  `certificate_number` VARCHAR(100) DEFAULT NULL,
  `certificate_date` DATE DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `training_id` (`training_id`),
  KEY `course_id` (`course_id`),
  KEY `enrollment_date` (`enrollment_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- =============================================
-- TABLE: trng_orders
-- Payment orders
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_orders` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_number` VARCHAR(50) NOT NULL,
  `user_id` INT(11) NOT NULL,
  `training_id` INT(11) DEFAULT NULL,
  `course_id` INT(11) DEFAULT NULL,
  `enrollment_id` INT(11) DEFAULT NULL,
  `amount` DECIMAL(10,2) NOT NULL,
  `discount_amount` DECIMAL(10,2) DEFAULT 0.00,
  `tax_amount` DECIMAL(10,2) DEFAULT 0.00,
  `total_amount` DECIMAL(10,2) NOT NULL,
  `currency` VARCHAR(10) DEFAULT 'INR',
  `payment_method` VARCHAR(50) DEFAULT NULL,
  `payment_gateway` VARCHAR(50) DEFAULT NULL,
  `payment_status` ENUM('pending', 'processing', 'completed', 'failed', 'refunded', 'cancelled') DEFAULT 'pending',
  `transaction_id` VARCHAR(255) DEFAULT NULL,
  `gateway_response` TEXT DEFAULT NULL,
  `payment_date` DATETIME DEFAULT NULL,
  `invoice_number` VARCHAR(50) DEFAULT NULL,
  `invoice_date` DATE DEFAULT NULL,
  `coupon_code` VARCHAR(50) DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `order_number` (`order_number`),
  KEY `user_id` (`user_id`),
  KEY `payment_status` (`payment_status`),
  KEY `payment_date` (`payment_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- =============================================
-- TABLE: trng_company_tbl
-- Corporate companies
-- =============================================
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

-- =============================================
-- TABLE: trng_coupons
-- Discount coupons
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_coupons` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `coupon_code` VARCHAR(50) NOT NULL,
  `coupon_name` VARCHAR(255) DEFAULT NULL,
  `description` VARCHAR(500) DEFAULT NULL,
  `discount_type` ENUM('percentage', 'fixed') DEFAULT 'percentage',
  `discount_value` DECIMAL(10,2) NOT NULL,
  `min_order_amount` DECIMAL(10,2) DEFAULT 0.00,
  `max_discount` DECIMAL(10,2) DEFAULT NULL,
  `max_uses` INT(11) DEFAULT NULL,
  `used_count` INT(11) DEFAULT 0,
  `per_user_limit` INT(11) DEFAULT 1,
  `valid_from` DATE DEFAULT NULL,
  `valid_until` DATE DEFAULT NULL,
  `applicable_courses` TEXT DEFAULT NULL,
  `applicable_trainings` TEXT DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `coupon_code` (`coupon_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- =============================================
-- TABLE: trng_reviews
-- Course/Training reviews and ratings
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_reviews` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT(11) NOT NULL,
  `course_id` INT(11) DEFAULT NULL,
  `training_id` INT(11) DEFAULT NULL,
  `rating` INT(1) NOT NULL,
  `review_title` VARCHAR(255) DEFAULT NULL,
  `review_text` TEXT DEFAULT NULL,
  `is_verified` INT(1) DEFAULT 0,
  `is_featured` INT(1) DEFAULT 0,
  `admin_response` TEXT DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `course_id` (`course_id`),
  KEY `training_id` (`training_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- =============================================
-- TABLE: trng_newsletter
-- Newsletter subscribers
-- =============================================
CREATE TABLE IF NOT EXISTS `trng_newsletter` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(255) NOT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `subscribed_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `unsubscribed_at` TIMESTAMP NULL DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_unicode_ci;

-- =============================================
-- VERIFY SETUP
-- =============================================
SELECT '========================================' as divider;
SELECT 'SFT LMS DATABASE SETUP COMPLETE!' as status;
SELECT '========================================' as divider;
SELECT 
  (SELECT COUNT(*) FROM trng_users) as total_users,
  (SELECT COUNT(*) FROM trng_roles) as roles,
  (SELECT COUNT(*) FROM trng_categories) as categories,
  (SELECT COUNT(*) FROM trng_courses) as courses,
  (SELECT COUNT(*) FROM trng_trainings) as trainings;

-- User breakdown by role
SELECT '--- Users by Role ---' as info;
SELECT r.role_name, COUNT(u.id) as count 
FROM trng_users u 
LEFT JOIN trng_roles r ON u.role_id = r.id 
GROUP BY u.role_id, r.role_name 
ORDER BY count DESC;
