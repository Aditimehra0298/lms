-- Ensure all 12 categories exist in trng_category_tbl.
-- Run this if your DB was imported from an older dump that had only 6 categories.
-- Safe to run multiple times (uses ON DUPLICATE KEY UPDATE).
--
-- 1=SOCIAL AUDITORY, 2=ISO:27001 INFORMATION, 3=ESG..., 4=ISO:9001, 5=test category,
-- 6=Environment, 7=ISO 22000, 8=ISO 14971, 9=Certificate of Completion,
-- 10=ISO 45001, 11=Cybersecurity, 12=Food Safety
-- If ON DUPLICATE KEY fails, add: ALTER TABLE trng_category_tbl ADD PRIMARY KEY (category_id);

INSERT INTO `trng_category_tbl` (`category_id`, `code`, `name`, `parent_id`, `slug`, `date_added`, `last_modified`, `font_awesome_class`, `thumbnail`) VALUES
(1, '1', 'SOCIAL AUDITORY', 0, 'social-auditory', NULL, NULL, NULL, NULL),
(2, '2', 'ISO:27001 INFORMATION', 0, 'iso-27001-information', NULL, NULL, NULL, NULL),
(3, '3', 'ESG: ENVIRONMENT, SOCIAL & GOVERNANCE', 0, 'esg-environment-social-governance', NULL, NULL, NULL, NULL),
(4, '4', 'ISO:9001', 0, 'iso-9001', NULL, NULL, NULL, NULL),
(5, NULL, 'test category', 0, NULL, NULL, NULL, NULL, NULL),
(6, NULL, 'Environment', 0, 'environment', NULL, NULL, NULL, NULL),
(7, NULL, 'ISO 22000', 0, 'iso-22000', NULL, NULL, NULL, NULL),
(8, NULL, 'ISO 14971', 0, 'iso-14971', NULL, NULL, NULL, NULL),
(9, NULL, 'Certificate of Completion', 0, 'certificate-of-completion', NULL, NULL, NULL, NULL),
(10, NULL, 'ISO 45001', 0, 'iso-45001', NULL, NULL, NULL, NULL),
(11, NULL, 'Cybersecurity', 0, 'cybersecurity', NULL, NULL, NULL, NULL),
(12, NULL, 'Food Safety', 0, 'food-safety', NULL, NULL, NULL, NULL)
ON DUPLICATE KEY UPDATE
  `name` = VALUES(`name`),
  `code` = VALUES(`code`),
  `slug` = VALUES(`slug`);
