-- Insert candidate enrollments for Manage E-Learning courses 10, 11, 12, 13 (one script for all).
-- Course 10 = ISO 14971 (course_id 61), Course 11 = ISO 14001 Lead Auditor (65), Course 12 = EU Cybersecurity (63), Course 13 = HACCP level 2 (64).
-- Run: mysql -u USER -p DATABASE < backend/scripts/insert-elearning-courses-10-11-12-13-candidates.sql
-- Candidates must exist in trng_users with matching candidate_name.
SET NAMES utf8mb4;

SET @training_id = 0;

-- ========== COURSE 10 (course_id 61) – 8 candidates (exact names/dates you shared) ==========
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 61, @training_id, '2026-02-06 12:27:39', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'testdemo' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 61) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 61, @training_id, '2026-02-06 14:10:27', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'admin' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 61) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 61, @training_id, '2026-02-12 11:57:56', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Bhawna' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 61) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 61, @training_id, '2026-02-12 12:14:04', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Naveen Chopra' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 61) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 61, @training_id, '2026-02-12 12:16:51', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Dharminder Chauhan' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 61) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 61, @training_id, '2026-02-12 12:18:54', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Girkirat' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 61) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 61, @training_id, '2026-02-12 12:20:33', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Sahil' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 61) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 61, @training_id, '2026-02-12 12:22:34', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Birender' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 61) LIMIT 1;

-- ========== COURSE 11 (course_id 65) – same 8 names so 10 total with admin ==========
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-04 14:30:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'testdemo' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 65) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-04 14:34:34', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'admin' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 65) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-05 10:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Bhawna' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 65) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-05 11:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Naveen Chopra' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 65) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-06 09:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Dharminder Chauhan' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 65) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-06 10:30:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Girkirat' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 65) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-07 11:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Sahil' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 65) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-07 14:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Birender' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 65) LIMIT 1;

-- 2 more for course 11 so total 10
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-08 09:00:00', 0, NULL FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = 65
WHERE e.enroll_id IS NULL ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 65, @training_id, '2026-02-08 11:00:00', 0, NULL FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = 65
WHERE e.enroll_id IS NULL ORDER BY u.id LIMIT 1;

-- ========== COURSE 12 (course_id 63) – same 8 names so 10 total with testdemo, Bhawna ==========
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-07 11:38:24', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'testdemo' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 63) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-12 11:50:15', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Bhawna' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 63) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-12 12:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'admin' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 63) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-12 12:30:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Naveen Chopra' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 63) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-13 09:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Dharminder Chauhan' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 63) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-13 10:30:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Girkirat' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 63) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-13 14:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Sahil' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 63) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-14 09:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Birender' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 63) LIMIT 1;

-- 2 more for course 12 so total 10
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-14 11:00:00', 0, NULL FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = 63
WHERE e.enroll_id IS NULL ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 63, @training_id, '2026-02-14 14:00:00', 0, NULL FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = 63
WHERE e.enroll_id IS NULL ORDER BY u.id LIMIT 1;

-- ========== COURSE 13 (course_id 64) – same 8 names + 2 more users = 10 entries ==========
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-06 09:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'testdemo' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 64) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-06 10:30:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'admin' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 64) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-07 11:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Bhawna' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 64) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-07 14:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Naveen Chopra' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 64) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-08 09:30:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Dharminder Chauhan' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 64) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-08 11:30:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Girkirat' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 64) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-09 10:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Sahil' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 64) LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-09 15:00:00', 0, NULL FROM trng_users u
WHERE TRIM(COALESCE(u.candidate_name,'')) = 'Birender' AND NOT EXISTS (SELECT 1 FROM trng_enroll_candidate_tbl e WHERE e.user_id = u.id AND e.course_id = 64) LIMIT 1;

-- 2 more for course 13: any users not yet enrolled in 64
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-10 09:00:00', 0, NULL FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = 64
WHERE e.enroll_id IS NULL ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, 64, @training_id, '2026-02-10 11:00:00', 0, NULL FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = 64
WHERE e.enroll_id IS NULL ORDER BY u.id LIMIT 1;
