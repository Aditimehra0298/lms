-- Add 10 candidates to Manage E-Learning course 13 (HACCP level 2 Awareness Training – course_id 64).
-- Run: mysql -u USER -p DATABASE < backend/scripts/insert-elearning-course13-candidates.sql
SET NAMES utf8mb4;

-- Course 13 = HACCP level 2 Awareness Training program (course_id 64). Change if your course 13 uses a different id.
SET @course_id = 64;
SET @training_id = 0;

-- Add 10 enrollments: pick users not already enrolled in this course.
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
SELECT u.id, @course_id, @training_id, '2026-02-07 11:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;

INSERT INTO trng_enroll_candidate_tbl (user_id, course_id, training_id, enroll_date, approve_certificate, certificate_no)
SELECT u.id, @course_id, @training_id, '2026-02-07 14:00:00', 0, NULL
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
SELECT u.id, @course_id, @training_id, '2026-02-08 11:30:00', 0, NULL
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
SELECT u.id, @course_id, @training_id, '2026-02-09 15:00:00', 0, NULL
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
SELECT u.id, @course_id, @training_id, '2026-02-10 11:00:00', 0, NULL
FROM trng_users u
LEFT JOIN trng_enroll_candidate_tbl e ON e.user_id = u.id AND e.course_id = @course_id
WHERE e.enroll_id IS NULL
ORDER BY u.id LIMIT 1;
