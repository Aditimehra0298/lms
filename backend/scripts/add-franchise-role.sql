-- Add Franchise to Manage User Type (trng_roles). Run once on existing DB if Franchise is missing.
-- Usage: mysql -u USER -p DATABASE < backend/scripts/add-franchise-role.sql
INSERT IGNORE INTO `trng_roles` (`id`, `role_name`, `description`, `status`) VALUES
(5, 'Franchise', 'Franchise partner access', 1);
