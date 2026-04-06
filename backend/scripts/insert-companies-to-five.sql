-- Ensure trng_company_tbl has 5 companies (dump has 2; add 3 more to match reference).
-- Run: mysql -u USER -p DATABASE < backend/scripts/insert-companies-to-five.sql
SET NAMES utf8mb4;

-- Add 3 companies so total is 5 (ids 3,4 already in dump: eurotech q123, Vimal Intertrade)
INSERT IGNORE INTO `trng_company_tbl` (`company_id`, `company_name`, `company_code`, `created_date`) VALUES
(5, 'Qprov Food Safety Services Private Limited', '31625', CURDATE()),
(6, 'Eurocert Inspection Services Pvt Ltd', '35106', CURDATE()),
(7, 'Qprov Food Safety Services Pvt Ltd, Hyderabad', '74027', CURDATE());
