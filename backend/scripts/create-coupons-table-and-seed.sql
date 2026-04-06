-- Create trng_discount_codes_tbl and seed 14 coupon entries (Manage Coupons list).
-- Run: mysql -u USER -p DATABASE < backend/scripts/create-coupons-table-and-seed.sql
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `trng_discount_codes_tbl` (
  `discount_codes_id` int(5) NOT NULL AUTO_INCREMENT,
  `discount_title` varchar(255) DEFAULT NULL,
  `discount_code` varchar(100) DEFAULT NULL,
  `discount_value` decimal(10,2) DEFAULT NULL COMMENT 'Percentage',
  `valid_from` date DEFAULT NULL,
  `valid_till` date DEFAULT NULL,
  PRIMARY KEY (`discount_codes_id`),
  UNIQUE KEY `discount_code` (`discount_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;

-- Seed 14 entries (match reference: Title, Discount Codes, Discount Value %, Valid From, Valid Till)
INSERT IGNORE INTO `trng_discount_codes_tbl` (`discount_codes_id`, `discount_title`, `discount_code`, `discount_value`, `valid_from`, `valid_till`) VALUES
(1, 'summer discount', '3268683', 10, '2025-07-23', '2025-07-27'),
(2, '33 Off', '3344726', 33, '2025-07-24', '2025-09-30'),
(3, '50 Off', '3946776', 50, '2025-07-30', '2025-11-30'),
(4, '30 Off', '4026938', 30, '2025-08-01', '2025-09-30'),
(5, '25 off', '4372945', 25, '2025-08-04', '2025-12-31'),
(6, '17 Off', '5595538', 17, '2025-08-18', '2025-08-25'),
(7, '15 Off', '8188361', 15, '2025-09-17', '2025-11-30'),
(8, '20 Off', '8188391', 20, '2025-09-15', '2025-12-31'),
(9, '12 Off', '8188437', 12, '2025-09-17', '2025-11-30'),
(10, '40 Off', '1561049', 40, '2025-10-27', '2025-11-30'),
(11, 'Summer Sale', 'SUM2025', 15, '2025-06-01', '2025-08-31'),
(12, 'New User', 'NEW20', 20, '2025-01-01', '2025-12-31'),
(13, 'Bulk Discount', 'BULK25', 25, '2025-05-01', '2025-10-31'),
(14, 'Flash Sale', 'FLASH30', 30, '2025-11-01', '2025-11-30');

-- If table already had different structure, run ADD COLUMN or use trng_coupons; API supports both tables.
