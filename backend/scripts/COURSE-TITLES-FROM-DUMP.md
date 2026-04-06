# Course titles for Manage Training

## Where they come from

- **Manage Training** shows one row per training; each row has a **course** column.
- The course name is read from **`trng_course_tbl`** via a JOIN on `course_id` in `trng_course_training_tbl`.
- The file **`axgvfugpcw (2).sql`** does **not** contain `trng_course_tbl` or `trng_course_training_tbl`; it has other tables (e.g. exam answers, reattempts). So course titles cannot be “retrieved” directly from that dump file.

## How to fix missing course titles

The canonical course list (course_id + course_name) is in:

- **`backend/scripts/import-all-courses-from-dump.sql`** — REPLACE INTO `trng_course_tbl` with full course data.

To load course names so Manage Training shows real titles (instead of “Course #id”):

1. From repo root:
   ```bash
   node backend/scripts/run-import-courses-from-dump.js
   ```
2. Ensure `backend/.env` has correct DB credentials (same as the app: `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`).

After the import, `trng_course_tbl` will have all courses from the dump; the API already returns `COALESCE(course_name, 'Course #' || course_id)` so every row has a label.
