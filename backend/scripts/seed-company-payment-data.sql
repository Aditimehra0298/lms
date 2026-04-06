-- Set payment data for company list.
-- Run after add-company-payment-total.sql: mysql -u USER -p DATABASE < backend/scripts/seed-company-payment-data.sql
SET NAMES utf8mb4;

-- eurotech q123 (48943) – no payment
UPDATE `trng_company_tbl` SET `payment_total` = 0 WHERE `company_code` = '48943' OR COALESCE(`referrer_code`, '') = '48943';

-- Vimal Intertrade Pvt. Ltd. (74754) – no payment
UPDATE `trng_company_tbl` SET `payment_total` = 0 WHERE `company_code` = '74754' OR COALESCE(`referrer_code`, '') = '74754';

-- Qprov Food Safety Services Private Limited (31625) -> 10000
UPDATE `trng_company_tbl` SET `payment_total` = 10000 WHERE `company_code` = '31625' OR COALESCE(`referrer_code`, '') = '31625';

-- Eurocert Inspection Services Pvt Ltd (35106) -> 7500
UPDATE `trng_company_tbl` SET `payment_total` = 7500 WHERE `company_code` = '35106' OR COALESCE(`referrer_code`, '') = '35106';

-- Qprov Food Safety Services Pvt Ltd, Hyderabad (74027) -> 28000
UPDATE `trng_company_tbl` SET `payment_total` = 28000 WHERE `company_code` = '74027' OR COALESCE(`referrer_code`, '') = '74027';
