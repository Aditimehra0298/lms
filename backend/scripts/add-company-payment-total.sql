-- Add payment_total to trng_company_tbl for storing display payment in company list.
-- Run once: mysql -u USER -p DATABASE < backend/scripts/add-company-payment-total.sql
SET NAMES utf8mb4;

-- Add column (ignore error if it already exists)
ALTER TABLE `trng_company_tbl`
  ADD COLUMN `payment_total` DECIMAL(12,2) DEFAULT NULL COMMENT 'Stored payment total for company list display';
