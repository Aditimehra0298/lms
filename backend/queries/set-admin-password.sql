-- Set admin user password so login works with: admin@gmail.com / Master@321#
-- Run this on your database if admin login fails (e.g. mysql -u root -p sft_trainings < set-admin-password.sql)

USE sft_trainings;

-- SHA1('Master@321#') = 30bd1922dbeae4547b88256a0f35ce8ab91e7b1b
UPDATE trng_users
SET password = '30bd1922dbeae4547b88256a0f35ce8ab91e7b1b',
    status = 1
WHERE email = 'admin@gmail.com' AND role_id = 1;

-- Verify (should show 1 row)
SELECT id, candidate_name, email, role_id, status,
       CASE WHEN password = '30bd1922dbeae4547b88256a0f35ce8ab91e7b1b' THEN 'OK (Master@321#)' ELSE 'different' END AS password_set
FROM trng_users WHERE email = 'admin@gmail.com';
