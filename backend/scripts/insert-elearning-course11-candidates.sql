-- Add 9 more candidates to Manage E-Learning course 11 (ISO 14001 Lead Auditor – course_id 65) so View Candidates shows 10 entries.
-- You already have 1 (admin). This script adds 9 more from trng_users who are not yet enrolled in course 65.
-- Run: mysql -u USER -p DATABASE < backend/scripts/insert-elearning-course11-candidates.sql
SET NAMES utf8mb4;

-- Course 11 = ISO 14001 Lead Auditor Training Course (course_id 65). Change if your course 11 uses a different id.
SET @course_id = 65;
SET @training_id = 0;

-- Add 9 enrollments: pick users not already enrolled in this course, with distinct enroll dates.
INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-05 09:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-05 10:15:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-05 11:30:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-06 09:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-06 10:30:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-06 14:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-07 11:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-07 15:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-08 10:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;
