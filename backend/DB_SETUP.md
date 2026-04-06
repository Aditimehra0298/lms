# Fix: Access denied for user 'root'@'localhost'

This means MySQL is rejecting the username/password in `backend/.env`. Fix it in one of these ways:

---

## Option 1: Use the correct MySQL password in `.env`

1. Open **`backend/.env`** (create it from `backend/.env.example` if needed).

2. Set the **same password** you use to log into MySQL:

   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_actual_mysql_password
   DB_NAME=sft_trainings
   ```

3. **No quotes** around the password. If the password is empty, use:
   ```env
   DB_PASSWORD=
   ```

4. Save the file and restart the backend: `npm run dev`.

5. Test the connection:
   ```bash
   cd backend && node scripts/test-db-connection.js
   ```

---

## Option 2: Check what password MySQL expects

1. In Terminal, try logging in with the same user and password you put in `.env`:

   ```bash
   mysql -u root -p
   ```
   Enter the password when prompted. If this fails, the password in `.env` is wrong.

2. If you **don’t know** the root password:
   - On Mac with Homebrew MySQL: see [Reset MySQL root password](https://dev.mysql.com/doc/refman/8.0/en/resetting-permissions.html) or search “reset mysql root password mac”.
   - Or create a **new user** (Option 3) and use that in `.env` instead of `root`.

---

## Option 3: Create a dedicated user (recommended)

1. Log into MySQL as root (or another admin user):

   ```bash
   mysql -u root -p
   ```

2. Run (replace `your_password` and `sft_trainings` if you use different names):

   ```sql
   CREATE DATABASE IF NOT EXISTS sft_trainings;
   CREATE USER IF NOT EXISTS 'lms_user'@'localhost' IDENTIFIED BY 'your_password';
   GRANT ALL PRIVILEGES ON sft_trainings.* TO 'lms_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```

3. In **`backend/.env`** use that user and password:

   ```env
   DB_USER=lms_user
   DB_PASSWORD=your_password
   DB_NAME=sft_trainings
   ```

4. Restart the backend and run the test script:

   ```bash
   cd backend && node scripts/test-db-connection.js
   ```

---

## Quick test

From the backend folder:

```bash
cd backend
node scripts/test-db-connection.js
```

- If it prints **"✅ Connection successful"**, your `.env` is correct. Restart the server and reload the app.
- If it prints **"Access denied"**, the password or user in `.env` is wrong; fix it using one of the options above.
