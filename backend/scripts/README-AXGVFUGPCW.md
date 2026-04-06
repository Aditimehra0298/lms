# Using senior's admin data (axgvfugpcw)

The file `axgvfugpcw (2).sql` has been imported into MySQL database **axgvfugpcw** and wired to your admin panel.

## What was done

1. **Imported** the full dump into database `axgvfugpcw` (43 tables).
2. **Compatibility layer** in `backend/scripts/axgvfugpcw-admin-views.sql`:
   - Views: `trng_roles`, `trng_categories`, `trng_courses`, `trng_trainings`, `trng_enrollments` map senior's table/column names to what the admin panel expects.
   - `trng_company_tbl` was altered to add missing columns (referrer_code, contact_person, email, phone, city, country, status, etc.).
3. **Backend** is pointed at this DB: `backend/.env` has `DB_NAME=axgvfugpcw`.

## Data now in admin panel

- **Users:** 545 (including admin: admin@gmail.com)
- **Roles:** 7
- **Categories:** 6
- **Courses:** 59
- **Trainings:** 64
- **Enrollments:** 442
- **Companies:** 2

## Restart backend

After changing `DB_NAME`, restart the backend so it connects to `axgvfugpcw`:

```bash
cd backend
npm run dev
```

Then open the admin panel and log in with the existing admin account (e.g. admin@gmail.com and the password from the senior's system).

## Switching back to sft_trainings

To use the previous database again, set in `backend/.env`:

```env
DB_NAME=sft_trainings
```

and restart the backend.

## Re-running import on another machine

1. Create DB and import the dump:
   ```bash
   mysql -u root -p -e "CREATE DATABASE axgvfugpcw CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
   mysql -u root -p --default-character-set=utf8mb4 --max_allowed_packet=512M axgvfugpcw < "axgvfugpcw (2).sql"
   ```
2. Apply the compatibility layer:
   ```bash
   mysql -u root -p axgvfugpcw < backend/scripts/axgvfugpcw-admin-views.sql
   ```
3. Set `DB_NAME=axgvfugpcw` in `backend/.env` and restart the backend.

## Review & Rating: add or fix missing data from dump

If the admin **Review & Rating** tab is missing some entries, load the review table from the dump:

```bash
mysql -u root -p axgvfugpcw < backend/scripts/import-review-rating-from-dump.sql
```

- The script uses **CREATE TABLE IF NOT EXISTS** and **INSERT IGNORE**, so it creates the table if missing and adds only rows that don’t already exist (by `rating_id`).
- Data is taken from `axgvfugpcw (2).sql` (all review/rating rows from `trng_user_review_rating_tbl`).
- Restart the backend after importing; the Review Rating tab will show all entries (cursor-based fetch works around any 50-row limit).
