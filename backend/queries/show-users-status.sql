-- ============================================================
-- Show all trng_users with Active / De Active and status info
-- Run in MySQL: source queries/show-users-status.sql
-- Or: mysql -u root -p sft_trainings < backend/queries/show-users-status.sql
-- ============================================================
-- Note: trng_users has no "verified" column. Status column:
--   status = 1  → Active
--   status = 0 or NULL → De Active
-- ============================================================

USE sft_trainings;

-- All users with Status label (Active / De Active)
-- "Verified" column not in table; showing N/A. Add email_verified column to DB if needed.
SELECT
  id,
  candidate_name AS name,
  email,
  mobile,
  role_id,
  date_added,
  is_logged,
  status AS status_raw,
  CASE
    WHEN status = 1 THEN 'Active'
    ELSE 'De Active'
  END AS status_label,
  'N/A (no column)' AS verified_notes
FROM trng_users
ORDER BY status DESC, id;

-- Summary counts: Active vs De Active
SELECT
  CASE WHEN status = 1 THEN 'Active' ELSE 'De Active' END AS status_label,
  COUNT(*) AS total
FROM trng_users
GROUP BY status
ORDER BY status DESC;

-- Combined summary line
SELECT
  SUM(CASE WHEN status = 1 THEN 1 ELSE 0 END) AS active_count,
  SUM(CASE WHEN status IS NULL OR status != 1 THEN 1 ELSE 0 END) AS de_active_count,
  COUNT(*) AS total_users
FROM trng_users;
