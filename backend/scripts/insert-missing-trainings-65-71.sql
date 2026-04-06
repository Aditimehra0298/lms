-- Insert the 7 missing trainings (S.No 65–71) into trng_course_training_tbl so the app shows 71 instead of 64.
-- Run: mysql -u USER -p DATABASE < backend/scripts/insert-missing-trainings-65-71.sql
-- Requires: course names must exist in trng_course_tbl (courses 61–64 in insert-missing-courses-61-64.sql).
SET NAMES utf8mb4;

-- Add course for row 66 if not present (Course name = Training name for that row).
INSERT IGNORE INTO `trng_course_tbl` (
  `course_id`, `course_name`, `course_certificate_type`, `short_url`, `course_price`, `course_international_price`,
  `currency_id`, `learning_vertical_id`, `category_id`, `course_image`, `c_training_type`, `description`,
  `attend_this_course`, `prerequirsites`, `course_can_be_delivered`, `major_learning_objectives`,
  `training_technology`, `accreditation`, `credentials_earned`, `minimum_percentage`, `benefits_of_course`, `course_status`
) VALUES
(65, 'PRP''s Effectiveness Checks, and Auditing Skills & Techniques', 'certificate-of-participation', 'prp-effectiveness-checks-auditing-skills', '7500', '', NULL, '', 0, NULL, NULL, '', '', '', '', '', NULL, '', '', NULL, '', '1');

-- Required NO-default columns: training_title, course_training_type, video_pdf_file, video_ppt_file, price, international_price, training_status
INSERT INTO `trng_course_training_tbl` (
  `course_id`, `training_title`, `course_training_type`, `training_type`, `training_start_date`, `training_end_date`, `training_description`, `price`, `international_price`, `training_status`, `video_pdf_file`, `video_ppt_file`
) VALUES
-- 65
((SELECT course_id FROM trng_course_tbl WHERE course_name = 'ISO 45001 Internal Auditor Course' LIMIT 1), 'ISO 45001:2018 Internal Auditor Training Course', 'video_source', 'video_source', '2026-01-21', NULL, '', '0', '0', '1', '', ''),
-- 66
(65, 'PRP''s Effectiveness Checks, and Auditing Skills & Techniques', 'video_source', 'video_source', '2026-01-20', NULL, '', '7500', '0', '1', '', ''),
-- 67
((SELECT course_id FROM trng_course_tbl WHERE course_name LIKE '%ISO 14971%' LIMIT 1), 'ISO 14971:2019- Application of Risk Management to medical Devices', 'video_pdf', 'video_pdf', '2026-02-14', NULL, 'Master the transition from theory to practice by applying ISO 14971:2019 frameworks to real-world clinical scenarios and product lifecycles. This course bridges the gap between regulatory requirements and actionable risk mitigation, ensuring your devices are both compliant and safe for the global market.', '4999', '0', '1', '', ''),
-- 68
((SELECT course_id FROM trng_course_tbl WHERE course_name = 'ISO 14001 Lead Auditor Training Course' LIMIT 1), 'ISO 14001:2015 EMS Lead Auditor Course', 'video_source', 'video_source', '2026-02-05', NULL, '', '0', '0', '1', '', ''),
-- 69
((SELECT course_id FROM trng_course_tbl WHERE course_name = 'ISO 45001 Internal Auditor Course' LIMIT 1), 'ISO 45001 Internal Auditor Course', 'video_source', 'video_source', '2026-02-07', NULL, '', '28000', '0', '1', '', ''),
-- 70
((SELECT course_id FROM trng_course_tbl WHERE course_name = 'EU Cybersecurity Compliance Core (NIS2 & DORA)' LIMIT 1), 'EU Cybersecurity Compliance Core (NIS2 & DORA)', 'video_source', 'video_source', '2026-02-12', NULL, '', '9999', '0', '1', '', ''),
-- 71
((SELECT course_id FROM trng_course_tbl WHERE course_name = 'HACCP level 2 Awareness Training program' LIMIT 1), 'HACCP level 2 Awareness Training program', 'video_source', 'video_source', '2026-02-20', NULL, '', '9999', '0', '1', '', '');

-- If any INSERT fails (e.g. course_id subquery returns NULL), ensure that course exists in trng_course_tbl.
-- Course 65 is used for row 66; if your DB already has course_id 65, change the value above or add this course with a different id.
