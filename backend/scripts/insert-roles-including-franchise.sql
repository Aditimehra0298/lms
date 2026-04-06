-- Create trng_roles if missing (e.g. when using axgvfugpcw dump) and insert all roles including Franchise.
-- Usage: mysql -u USER -p DATABASE < backend/scripts/insert-roles-including-franchise.sql

CREATE TABLE IF NOT EXISTS `trng_roles` (
  `id` INT(11) UNSIGNED NOT NULL AUTO_INCREMENT,
  `role_name` VARCHAR(255) NOT NULL,
  `description` VARCHAR(500) DEFAULT NULL,
  `status` INT(1) DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT NULL,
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
