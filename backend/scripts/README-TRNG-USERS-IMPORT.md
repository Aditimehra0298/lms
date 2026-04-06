# Import trng_users data into Manage Users

So that **all users from `trng_users (1).sql` show in Admin → Manage Users**, run the import against the **same database** the app uses.

## Recommended: one command (uses app DB)

From the **backend** directory:

```bash
npm run import-users
```

Or:

```bash
node scripts/run-import-trng-users.js
```

This script uses the same `backend/.env` (DB_NAME, DB_HOST, DB_USER, DB_PASSWORD) as the app. It runs the **full** `trng_users (1).sql` (DROP TABLE + CREATE TABLE + INSERT), so the table is recreated and all ~563 rows are loaded. Then refresh **Admin → Manage Users** in the browser.

**Requirement:** The file `trng_users (1).sql` must be in the **project root** (same folder as `backend/`), e.g. `lms/trng_users (1).sql`.

---

## Alternative: SQL-only import

- **`import-trng-users.sql`** – INSERT IGNORE only (table must already exist). Use with:
  ```bash
  ./scripts/import-sql-dump.sh --file "./scripts/import-trng-users.sql"
  ```
- **Full dump** – To load everything (including creating the table) with the shell script:
  ```bash
  ./scripts/import-sql-dump.sh --file "../trng_users (1).sql"
  ```
  (Use the same DB name as in `.env`.)

## Why data might not show

1. **Import was not run** – Run `npm run import-users` from `backend/`.
2. **Wrong database** – The app reads from `DB_NAME` in `backend/.env`. The import must run against that same database; the Node script above does this.
3. **Wrong file location** – `run-import-trng-users.js` looks for `trng_users (1).sql` in the project root.
4. **Cache** – Hard-refresh the Manage Users page (e.g. Ctrl+Shift+R) after importing.
