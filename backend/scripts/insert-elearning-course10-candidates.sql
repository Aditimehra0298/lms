-- Add 8 candidates to Manage E-Learning course 10 (ISO 14971 – course_id 61)
-- Run: mysql -u USER -p DATABASE < backend/scripts/insert-elearning-course10-candidates.sql
-- Candidates must already exist in trng_users (candidate_name match).
SET NAMES utf8mb4;

-- Course 10 in Manage E-Learning = ISO 14971:2019 (course_id 61). Use 61; if your course 10 has a different id, change below.
SET @course_id = 61;
SET @training_id = 0;

-- Insert enrollments: match trng_users by candidate_name and add to trng_enroll_candidate_tbl for course 10.
-- Skip if already enrolled (no duplicate check in this script; run once).

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT id, @course_id, @training_id, '2026-02-06 12:27:39', 0, NULL FROM trng_users WHERE TRIM(COALESCE(candidate_name,'')) = 'testdemo' LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT id, @course_id, @training_id, '2026-02-06 14:10:27', 0, NULL FROM trng_users WHERE TRIM(COALESCE(candidate_name,'')) = 'admin' LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT id, @course_id, @training_id, '2026-02-12 11:57:56', 0, NULL FROM trng_users WHERE TRIM(COALESCE(candidate_name,'')) = 'Bhawna' LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT id, @course_id, @training_id, '2026-02-12 12:14:04', 0, NULL FROM trng_users WHERE TRIM(COALESCE(candidate_name,'')) = 'Naveen Chopra' LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT id, @course_id, @training_id, '2026-02-12 12:16:51', 0, NULL FROM trng_users WHERE TRIM(COALESCE(candidate_name,'')) = 'Dharminder Chauhan' LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT id, @course_id, @training_id, '2026-02-12 12:18:54', 0, NULL FROM trng_users WHERE TRIM(COALESCE(candidate_name,'')) = 'Girkirat' LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT id, @course_id, @training_id, '2026-02-12 12:20:33', 0, NULL FROM trng_users WHERE TRIM(COALESCE(candidate_name,'')) = 'Sahil' LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT id, @course_id, @training_id, '2026-02-12 12:22:34', 0, NULL FROM trng_users WHERE TRIM(COALESCE(candidate_name,'')) = 'Birender' LIMIT 1;
