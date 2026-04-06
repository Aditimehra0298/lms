-- Add 8 more candidates to Manage E-Learning course 12 (EU Cybersecurity NIS2 & DORA – course_id 63) so E-Learning Candidates Course List shows 10 entries.
-- You already have 2 (testdemo, Bhawna). This script adds 8 more from trng_users who are not yet enrolled in course 63.
-- Run: mysql -u USER -p DATABASE < backend/scripts/insert-elearning-course12-candidates.sql
SET NAMES utf8mb4;

-- Course 12 = EU Cybersecurity Compliance Core (NIS2 & DORA) (course_id 63). Change if your course 12 uses a different id.
SET @course_id = 63;
SET @training_id = 0;

-- Add 8 enrollments: pick users not already enrolled in this course.
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-07 12:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-08 09:30:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-08 11:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-09 10:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-09 14:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-10 09:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-10 11:30:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-11 10:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;
