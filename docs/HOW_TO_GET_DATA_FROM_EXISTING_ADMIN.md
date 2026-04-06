# How to Get Data from the Existing Admin Panel (MySQL)

The existing admin runs on MySQL. You need to **export** that database (or the tables you need) so you can import into your project. Below are three ways to do it.

---

## Option 1: You have MySQL login (host, user, password)

If your senior gave you **database host, username, and password**, you can export data yourself.

### A. Using command line (mysqldump)

On your Mac (install MySQL client if needed: `brew install mysql-client`):

```bash
# Export full database (all tables)
mysqldump -h HOST -P 3306 -u USERNAME -p DATABASE_NAME > full_export.sql

# Example:
mysqldump -h 192.168.1.10 -P 3306 -u admin -p sft_trainings > full_export.sql
```

To export **only specific tables** (roles, categories, courses, etc.):

```bash
mysqldump -h HOST -P 3306 -u USERNAME -p DATABASE_NAME trng_roles trng_categories trng_courses trng_trainings trng_enrollments trng_company_tbl > admin_tables_export.sql
```

Replace `HOST`, `USERNAME`, `DATABASE_NAME` with the values from your senior. You will be asked for the password. Then you can import `full_export.sql` or `admin_tables_export.sql` into your local MySQL or RDS (see your project’s setup guide).

---

### B. Using phpMyAdmin (if the existing server has it)

1. Open phpMyAdmin in the browser (e.g. `http://their-server/phpmyadmin`).
2. Log in with the MySQL username and password.
3. Click the **database name** (e.g. `sft_trainings`) in the left sidebar.
4. To export **full database**: click **Export** tab → **Go** (Quick export is fine).
5. To export **only some tables**: select the tables (e.g. `trng_roles`, `trng_courses`, …) with the checkboxes → click **Export** tab → **Go**.
6. Save the `.sql` file. Use it to import into your project’s database.

---

### C. Using MySQL Workbench (GUI)

1. Install [MySQL Workbench](https://dev.mysql.com/downloads/workbench/).
2. **Database** → **Connect to Database** → enter host, port (3306), username, password.
3. After connecting, go to **Server** → **Data Export**.
4. Select the **database** and the **tables** you need (e.g. `trng_roles`, `trng_categories`, `trng_courses`, `trng_trainings`, `trng_enrollments`, `trng_company_tbl`).
5. Choose **Export to Self-Contained File** and pick a path (e.g. `admin_export.sql`).
6. Click **Start Export**. Use the saved `.sql` file to import into your project.

---

## Option 2: You don’t have MySQL access (only the admin UI)

If you **cannot** log in to MySQL or phpMyAdmin:

- You **cannot** create the data from the admin panel yourself; the data lives in the database, not in the UI.
- Ask your senior to either:
  - Give you **DB host, username, password** so you can export as in Option 1, or  
  - **Export the database (or the needed tables)** and send you the `.sql` file.

You can send them **ASK_SENIOR_FOR_ADMIN_DATA.md** and add: *“Please export these tables from our MySQL database and send the SQL file: trng_roles, trng_company_tbl, trng_categories, trng_courses, trng_trainings, trng_enrollments. If you use phpMyAdmin: select the database → Export → Go and send the file.”*

---

## Option 3: Import the exported file into your project

Once you have a `.sql` file (from you or from your senior):

**Local MySQL:**

```bash
mysql -h localhost -P 3306 -u root -p sft_trainings < full_export.sql
```

**AWS RDS:**

```bash
mysql -h YOUR_RDS_ENDPOINT -P 3306 -u admin -p sft_trainings < full_export.sql
```

After that, your new admin panel (which reads from the same tables) will show the data from the existing admin.

---

## Summary

| Your situation | What to do |
|----------------|------------|
| You have DB host + user + password | Use **Option 1** (mysqldump, phpMyAdmin, or MySQL Workbench) to export, then import into your DB (Option 3). |
| You only have the admin UI, no DB access | Use **Option 2**: ask senior to export and send the `.sql` file, then you import (Option 3). |

The “data from admin panel” is just the **MySQL data**; creating/exporting that data means **exporting from the existing database** using one of the methods above.
