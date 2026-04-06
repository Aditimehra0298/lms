-- Bootstrap missing tables for axgvfugpcw when dump only has 8 tables.
-- Run after importing axgvfugpcw (2).sql. Then run axgvfugpcw-admin-views.sql.
-- Usage: mysql -u root -p axgvfugpcw < backend/scripts/bootstrap-axgvfugpcw-missing-tables.sql

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- 1) trng_role (view trng_roles reads from this)
CREATE TABLE IF NOT EXISTS trng_role (
  id INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  date_added VARCHAR(20) DEFAULT NULL,
  last_modified VARCHAR(20) DEFAULT NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO trng_role (id, name, date_added) VALUES
(1, 'Admin', NULL),
(2, 'Student', NULL),
(3, 'Trainer', NULL),
(4, 'Marketing Executive', NULL),
(5, 'Franchise', NULL),
(7, 'User', NULL),
(8, 'Channel Partner', NULL),
(9, 'Corporate User', NULL);

-- 2) trng_users (auth and users API)
CREATE TABLE IF NOT EXISTS trng_users (
  id INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  candidate_name VARCHAR(255) DEFAULT NULL,
  email VARCHAR(255) DEFAULT NULL,
  mobile VARCHAR(50) DEFAULT NULL,
  password VARCHAR(100) DEFAULT NULL,
  role_id INT(11) DEFAULT 2,
  status INT(1) DEFAULT 1,
  date_of_birth DATE DEFAULT NULL,
  is_logged INT(1) DEFAULT 0,
  is_logged_datetime DATETIME DEFAULT NULL,
  date_added DATETIME DEFAULT NULL,
  image VARCHAR(255) DEFAULT NULL,
  company_id INT(11) DEFAULT NULL,
  asso_company INT(11) DEFAULT NULL,
  company_referrer_code VARCHAR(50) DEFAULT NULL,
  PRIMARY KEY (id),
  KEY role_id (role_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Admin user: email admin@lms.local, password Admin@123 (SHA1)
INSERT IGNORE INTO trng_users (id, candidate_name, email, mobile, password, role_id, status) VALUES
(1, 'Admin', 'admin@lms.local', NULL, '7b502c3a1f48c8609ae212cdfb639dee39673f52', 1, 1);

-- 3) trng_course_tbl (view trng_courses reads from this)
CREATE TABLE IF NOT EXISTS trng_course_tbl (
  course_id INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  course_name VARCHAR(500) NOT NULL,
  short_url VARCHAR(100) DEFAULT NULL,
  course_price DECIMAL(10,2) DEFAULT NULL,
  course_international_price DECIMAL(10,2) DEFAULT NULL,
  category_id INT(11) DEFAULT NULL,
  course_image VARCHAR(255) DEFAULT NULL,
  description TEXT DEFAULT NULL,
  prerequirsites TEXT DEFAULT NULL,
  major_learning_objectives TEXT DEFAULT NULL,
  course_status VARCHAR(10) DEFAULT '1',
  PRIMARY KEY (course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO trng_course_tbl (course_id, course_name, short_url, category_id, course_status) VALUES
(1, 'ISO 9001:2015 Lead Auditor Training Course', 'ISO-9001-LA', 1, '1'),
(2, 'ISO 14001:2015 EMS Internal Auditor Course', 'ISO-14001-IA', 1, '1'),
(3, 'ISO 45001:2018 Internal Auditor Training Course', 'ISO-45001-IA', 1, '1');

-- 4) trng_course_training_tbl (view trng_trainings reads from this)
CREATE TABLE IF NOT EXISTS trng_course_training_tbl (
  course_training_id INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  course_id INT(11) NOT NULL,
  training_title VARCHAR(500) DEFAULT NULL,
  training_short_url VARCHAR(100) DEFAULT NULL,
  training_start_date DATE DEFAULT NULL,
  training_end_date DATE DEFAULT NULL,
  training_end_time TIME DEFAULT NULL,
  exam_date DATE DEFAULT NULL,
  training_location VARCHAR(255) DEFAULT NULL,
  training_mode VARCHAR(50) DEFAULT 'online',
  price DECIMAL(10,2) DEFAULT NULL,
  international_price DECIMAL(10,2) DEFAULT NULL,
  training_status VARCHAR(10) DEFAULT '1',
  PRIMARY KEY (course_training_id),
  KEY course_id (course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO trng_course_training_tbl (course_training_id, course_id, training_title, training_start_date, training_end_date, training_mode) VALUES
(1, 1, 'Batch 1', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 5 DAY), 'online'),
(2, 2, 'Batch 1', CURDATE(), DATE_ADD(CURDATE(), INTERVAL 2 DAY), 'online');

-- 5) trng_enroll_candidate_tbl (view trng_enrollments reads from this)
CREATE TABLE IF NOT EXISTS trng_enroll_candidate_tbl (
  enroll_id INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id INT(11) NOT NULL,
  course_id INT(11) NOT NULL,
  training_id INT(11) DEFAULT NULL,
  enroll_date DATETIME DEFAULT NULL,
  approve_certificate VARCHAR(10) DEFAULT '0',
  certificate_no VARCHAR(100) DEFAULT NULL,
  approve_date DATETIME DEFAULT NULL,
  PRIMARY KEY (enroll_id),
  KEY user_id (user_id),
  KEY course_id (course_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

SET FOREIGN_KEY_CHECKS = 1;
