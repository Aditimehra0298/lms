# Importing existing Admin Panel data (non‑tech friendly)

You received a full database export like `axgvfugpcw (2).sql`. Your **admin panel shows data only after MySQL has that data**, because the backend reads from MySQL and the UI reads from the backend APIs.

This guide gives a “copy file → run 1 command” workflow.

## What you need on the server

- A running **MySQL** server (or MariaDB).
- The backend `.env` filled correctly:
  - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`
  - `DB_NAME` (the database you want to import into)

## Step 1: Upload the SQL file to the server

Put your dump somewhere like:

- `~/db-dumps/axgvfugpcw.sql`

Keep the filename simple (no spaces) if possible.

## Step 2 (recommended): Import into its own DB first

If your dump says “Database: `axgvfugpcw`”, import into a DB named `axgvfugpcw` first (safer), then point the backend to it.

From `backend/`:

```bash
chmod +x ./scripts/import-sql-dump.sh
./scripts/import-sql-dump.sh --file "~/db-dumps/axgvfugpcw.sql" --db axgvfugpcw --fresh --yes
```

Then set in `backend/.env`:

```env
DB_NAME=axgvfugpcw
```

Restart the backend (see below).

## Step 3: Restart the backend

```bash
cd backend
npm run dev
```

On a real server you usually run:

```bash
npm start
```

or restart via your process manager (pm2/systemd).

## “I want to overwrite my current DB”

If you are **100% sure** you want to replace the current DB contents, use `--fresh --yes`.

This will:

- drop the database
- recreate it
- import the SQL dump

## If import fails

Big dumps can fail because of:

- views/triggers/procedures with `DEFINER=...`
- MySQL vs MariaDB differences
- foreign keys / table order

If you paste the first error line, we can adjust the import options or strip problematic statements safely.

