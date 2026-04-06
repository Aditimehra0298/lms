-- Add payment_total to trng_company_tbl and set values for company list.
-- Run once: mysql -u USER -p DATABASE < backend/scripts/insert-company-payments.sql
-- If payment_total column already exists, ignore the ALTER error and run from the UPDATE section.
SET NAMES utf8mb4;

-- Add column (skip if already exists: run add-company-payment-total.sql separately first if you get "Duplicate column" error)
ALTER TABLE `trng_company_tbl`
  ADD COLUMN `payment_total` DECIMAL(12,2) DEFAULT NULL COMMENT 'Stored payment total for company list display';

-- Insert/update payment amounts per company (by company_code / referrer_code)
-- eurotech q123 (48943), Vimal (74754) -> 0
UPDATE `trng_company_tbl` SET `payment_total` = 0 WHERE `company_code` = '48943' OR COALESCE(`referrer_code`, '') = '48943';
UPDATE `trng_company_tbl` SET `payment_total` = 0 WHERE `company_code` = '74754' OR COALESCE(`referrer_code`, '') = '74754';
-- Qprov Food Safety Services Private Limited (31625) -> 10000
UPDATE `trng_company_tbl` SET `payment_total` = 10000 WHERE `company_code` = '31625' OR COALESCE(`referrer_code`, '') = '31625';
-- Eurocert Inspection Services Pvt Ltd (35106) -> 7500
UPDATE `trng_company_tbl` SET `payment_total` = 7500 WHERE `company_code` = '35106' OR COALESCE(`referrer_code`, '') = '35106';
-- Qprov Food Safety Services Pvt Ltd, Hyderabad (74027) -> 28000
UPDATE `trng_company_tbl` SET `payment_total` = 28000 WHERE `company_code` = '74027' OR COALESCE(`referrer_code`, '') = '74027';
