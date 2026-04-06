-- Add missing e-learning courses to trng_course_tbl (Manage E-Learning courses 10–13)
-- Run against the same DB as your app: mysql -u USER -p DATABASE < backend/scripts/insert-missing-courses-61-64.sql
SET NAMES utf8mb4;

REPLACE INTO `trng_course_tbl` (
  `course_id`, `course_name`, `course_certificate_type`, `short_url`, `course_price`, `course_international_price`,
  `currency_id`, `learning_vertical_id`, `category_id`, `course_image`, `c_training_type`, `description`,
  `attend_this_course`, `prerequirsites`, `course_can_be_delivered`, `major_learning_objectives`,
  `training_technology`, `accreditation`, `credentials_earned`, `minimum_percentage`, `benefits_of_course`, `course_status`
) VALUES
(61, 'ISO 14971:2019-Application of Risk Management to Medical Devices', 'normal-certificate', 'iso-14971-2019-application-of-risk-management-to-medical-devices', '4999', '', NULL, '', 0, NULL, NULL, '', '', '', '', '', NULL, '', '', NULL, '', '1'),
(62, 'ISO 45001 Internal Auditor Course', 'certificate-of-participation', 'iso-45001-internal-auditor-course', '5000', '', NULL, '', 0, NULL, NULL, '', '', '', '', '', NULL, '', '', NULL, '', '1'),
(63, 'EU Cybersecurity Compliance Core (NIS2 & DORA)', 'normal-certificate', 'eu-cybersecurity-compliance-core-nis2-dora', '9999', '', NULL, '', 0, NULL, NULL, '', '', '', '', '', NULL, '', '', NULL, '', '1'),
(64, 'HACCP level 2 Awareness Training program', 'certificate-of-participation', 'haccp-level-2-awareness-training-program', '9999', '', NULL, '', 0, NULL, NULL, '', '', '', '', '', NULL, '', '', NULL, '', '1'),
(65, 'ISO 14001 Lead Auditor Training Course', 'normal-certificate', 'iso-14001-lead-auditor-training-course', '9999', '', NULL, '', 0, NULL, NULL, '', '', '', '', '', NULL, '', '', NULL, '', '1');
