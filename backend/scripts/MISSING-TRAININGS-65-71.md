# Missing 7 trainings (71 expected, 64 showing)

The **Manage Training** list comes from `trng_course_training_tbl`. The app shows **64** because that’s how many rows are in the table; your reference has **71** rows, so **7** are missing.

## Which 7 are we adding?

The script `insert-missing-trainings-65-71.sql` inserts the rows that correspond to **S.No 65–71** in your list:

| S.No | Course | Training Title | Start Date |
|------|--------|----------------|------------|
| 65 | ISO 45001 Internal Auditor Course | ISO 45001:2018 Internal Auditor Training Course | 2026-01-21 |
| 66 | PRP's Effectiveness Checks, and Auditing Skills & Techniques | PRP's Effectiveness Checks, and Auditing Skills & Techniques | 2026-01-20 |
| 67 | ISO 14971:2019-Application of Risk Management to Medical Devices | ISO 14971:2019- Application of Risk Management to medical Devices | 2026-02-14 |
| 68 | ISO 14001 Lead Auditor Training Course | ISO 14001:2015 EMS Lead Auditor Course | 2026-02-05 |
| 69 | ISO 45001 Internal Auditor Course | ISO 45001 Internal Auditor Course | 2026-02-07 |
| 70 | EU Cybersecurity Compliance Core (NIS2 & DORA) | EU Cybersecurity Compliance Core (NIS2 & DORA) | 2026-02-12 |
| 71 | HACCP level 2 Awareness Training program | HACCP level 2 Awareness Training program | 2026-02-20 |

If the missing 7 in your DB are **not** 65–71 (e.g. different rows were never imported), then:

1. **Export current DB trainings** (in MySQL):
   ```sql
   SELECT c.course_name, ct.training_title, ct.training_type, ct.training_start_date, ct.price
   FROM trng_course_training_tbl ct
   LEFT JOIN trng_course_tbl c ON c.course_id = ct.course_id
   ORDER BY ct.training_start_date, ct.course_training_id;
   ```
2. **Compare** the result (64 rows) with your full list of 71 and note which 7 are missing.
3. **Adjust** `insert-missing-trainings-65-71.sql` or add a new script to insert those 7 instead.

## How to run the script

1. Ensure courses 61–64 exist (run `insert-missing-courses-61-64.sql` if needed).
2. Run:
   ```bash
   mysql -u YOUR_USER -p YOUR_DATABASE < backend/scripts/insert-missing-trainings-65-71.sql
   ```
3. Restart or use the app: **Manage Training** should show **71** rows (or 64 + number of rows actually inserted).

## If something fails

- **Duplicate or FK error**: One of these trainings might already exist or a course might be missing. Fix the course name in the script or add the missing course to `trng_course_tbl`.
- **Course_id 65 already used**: The script adds course 65 for row 66. If 65 is already taken, add the course “PRP's Effectiveness Checks, and Auditing Skills & Techniques” manually with another `course_id` and change the row 66 line in the script to use that `course_id`.
