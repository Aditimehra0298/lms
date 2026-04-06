-- Run this in your database to verify course count and see which course_id values exist.
-- If you see 59 instead of 64, 5 rows may have failed to import (duplicate course_id or constraint).

SELECT COUNT(*) AS total_courses FROM trng_course_tbl;

SELECT course_id, course_name FROM trng_course_tbl ORDER BY course_id;
