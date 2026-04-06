-- Compatibility layer: map senior's dump tables to admin panel expected names/columns.
-- Run this AFTER importing axgvfugpcw (2).sql into database axgvfugpcw.
-- Usage: mysql -u root -p axgvfugpcw < backend/scripts/axgvfugpcw-admin-views.sql

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- 1) trng_roles (backend expects: id, role_name, description, status, created_at)
--    Dump has: trng_role (id, name, date_added, last_modified)
DROP VIEW IF EXISTS trng_roles;
CREATE VIEW trng_roles AS
SELECT
  id,
  name AS role_name,
  NULL AS description,
  1 AS status,
  CASE WHEN date_added REGEXP '^[0-9]+$' THEN FROM_UNIXTIME(CAST(date_added AS UNSIGNED)) ELSE NULL END AS created_at
FROM trng_role;

-- 2) trng_categories (backend: id, category_name, description, parent_id, image, sort_order, status)
--    Dump: trng_category_tbl (category_id, code, name, parent_id, slug, date_added, last_modified, font_awesome_class, thumbnail)
DROP VIEW IF EXISTS trng_categories;
CREATE VIEW trng_categories AS
SELECT
  category_id AS id,
  name AS category_name,
  NULL AS description,
  parent_id,
  thumbnail AS image,
  COALESCE(category_id, 0) AS sort_order,
  1 AS status
FROM trng_category_tbl;

-- 3) trng_courses (backend: id, course_name, course_code, description, short_description, category_id, duration, duration_hours, price, price_usd, discount_price, image, status, is_featured, is_popular, created_at)
--    Dump: trng_course_tbl (course_id, course_name, short_url, course_price, course_international_price, category_id, course_image, description, prerequirsites, major_learning_objectives, course_status, ...)
DROP VIEW IF EXISTS trng_courses;
CREATE VIEW trng_courses AS
SELECT
  course_id AS id,
  course_name,
  short_url AS course_code,
  description,
  NULL AS short_description,
  category_id,
  NULL AS duration,
  NULL AS duration_hours,
  CAST(NULLIF(TRIM(course_price), '') AS DECIMAL(10,2)) AS price,
  CAST(NULLIF(TRIM(course_international_price), '') AS DECIMAL(10,2)) AS price_usd,
  NULL AS discount_price,
  course_image AS image,
  NULL AS syllabus,
  prerequirsites AS requirements,
  major_learning_objectives AS learning_outcomes,
  NULL AS trainer_id,
  IF(COALESCE(course_status, '1') = '1', 1, 0) AS status,
  0 AS is_featured,
  0 AS is_popular,
  NULL AS created_at,
  NULL AS updated_at
FROM trng_course_tbl;

-- 4) trng_trainings (backend: id, training_name, course_id, batch_code, start_date, end_date, start_time, end_time, exam_date, location, mode, max_participants, enrolled_count, status, is_upcoming, created_at)
--    Dump: trng_course_training_tbl (course_training_id, course_id, training_title, training_short_url, training_start_date, training_end_date, training_end_time, exam_date, training_location, training_mode, price, international_price, ...)
DROP VIEW IF EXISTS trng_trainings;
CREATE VIEW trng_trainings AS
SELECT
  course_training_id AS id,
  training_title AS training_name,
  course_id,
  training_short_url AS batch_code,
  training_start_date AS start_date,
  training_end_date AS end_date,
  NULL AS start_time,
  NULL AS end_time,
  exam_date,
  NULL AS exam_time,
  training_location AS location,
  NULL AS venue_address,
  COALESCE(NULLIF(TRIM(training_mode), ''), 'online') AS mode,
  NULL AS platform,
  NULL AS meeting_link,
  NULL AS max_participants,
  NULL AS enrolled_count,
  NULL AS trainer_id,
  CAST(NULLIF(TRIM(price), '') AS DECIMAL(10,2)) AS price,
  CAST(NULLIF(TRIM(international_price), '') AS DECIMAL(10,2)) AS price_usd,
  NULL AS early_bird_price,
  NULL AS early_bird_date,
  1 AS status,
  1 AS is_upcoming,
  NULL AS created_at,
  NULL AS updated_at
FROM trng_course_training_tbl;

-- 5) trng_enrollments (backend: id, enrollment_number, user_id, training_id, course_id, enrollment_date, enrollment_type, payment_status, enrollment_status, certificate_issued, certificate_number, certificate_date, created_at)
--    Dump: trng_enroll_candidate_tbl (enroll_id, user_id, course_id, training_id, approve_certificate, approve_date, certificate_no, enroll_date)
DROP VIEW IF EXISTS trng_enrollments;
CREATE VIEW trng_enrollments AS
SELECT
  enroll_id AS id,
  NULL AS enrollment_number,
  user_id,
  training_id,
  course_id,
  DATE(enroll_date) AS enrollment_date,
  'individual' AS enrollment_type,
  'pending' AS payment_status,
  'pending' AS enrollment_status,
  NULL AS attendance_percentage,
  NULL AS exam_score,
  'not_attempted' AS exam_status,
  COALESCE(approve_certificate, 0) AS certificate_issued,
  certificate_no AS certificate_number,
  approve_date AS certificate_date,
  NULL AS notes,
  enroll_date AS created_at,
  enroll_date AS updated_at
FROM trng_enroll_candidate_tbl;

-- 6) trng_company_tbl: dump has (company_id, company_name, company_code, created_date). Backend expects referrer_code, contact_person, email, phone, city, country, status.
--    Add missing columns so SELECTs don't fail. (Ignore errors if column already exists.)
ALTER TABLE trng_company_tbl
  ADD COLUMN referrer_code VARCHAR(50) DEFAULT NULL,
  ADD COLUMN contact_person VARCHAR(255) DEFAULT NULL,
  ADD COLUMN email VARCHAR(255) DEFAULT NULL,
  ADD COLUMN phone VARCHAR(50) DEFAULT NULL,
  ADD COLUMN address TEXT DEFAULT NULL,
  ADD COLUMN city VARCHAR(100) DEFAULT NULL,
  ADD COLUMN state VARCHAR(100) DEFAULT NULL,
  ADD COLUMN country VARCHAR(100) DEFAULT NULL,
  ADD COLUMN pincode VARCHAR(20) DEFAULT NULL,
  ADD COLUMN gst_number VARCHAR(50) DEFAULT NULL,
  ADD COLUMN pan_number VARCHAR(50) DEFAULT NULL,
  ADD COLUMN logo VARCHAR(255) DEFAULT NULL,
  ADD COLUMN status INT(1) DEFAULT 1,
  ADD COLUMN updated_at TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP;

SET FOREIGN_KEY_CHECKS = 1;
