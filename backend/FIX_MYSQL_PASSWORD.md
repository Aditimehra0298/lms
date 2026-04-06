# Fix: Access denied for user 'root'@'localhost' (using password: YES)

MySQL is rejecting the password in `backend/.env`. Use one of the options below.

---

## Option 1: You know your MySQL password

1. Open **Terminal** and run:
   ```bash
   mysql -u root -p
   ```
2. Type the password you use to log in. If it works, that’s your MySQL root password.
3. Open **`backend/.env`** and set:
   ```env
   DB_PASSWORD=that_exact_password
   ```
   (No spaces, no quotes unless the password has spaces.)
4. Save the file. Restart the backend: `cd backend && npm run dev`.

---

## Option 2: You don’t know the password / it never worked

### On Mac (Homebrew MySQL)

1. Stop MySQL:
   ```bash
   brew services stop mysql
   ```
2. Start MySQL without permission checks:
   ```bash
   mysqld_safe --skip-grant-tables &
   ```
3. Connect (no password):
   ```bash
   mysql -u root
   ```
4. Set a new password:
   ```sql
   FLUSH PRIVILEGES;
   ALTER USER 'root'@'localhost' IDENTIFIED BY 'mypass123';
   EXIT;
   ```
5. Stop the safe server and start MySQL normally:
   ```bash
   killall mysqld
   brew services start mysql
   ```
6. In **`backend/.env`** set:
   ```env
   DB_PASSWORD=mypass123
   ```
7. Restart the backend.

### On Mac (MySQL installed from .dmg)

- Use the same `ALTER USER` idea after logging in as root (with or without `--skip-grant-tables` if you’re locked out).
- Then set `DB_PASSWORD` in `backend/.env` to that new password.

---

## Option 3: Use a different MySQL user

If you have another user (e.g. `admin`) that can log in:

1. In **`backend/.env`** set:
   ```env
   DB_USER=admin
   DB_PASSWORD=that_user_password
   ```
2. Ensure that user can use the `sft_trainings` database:
   ```sql
   GRANT ALL ON sft_trainings.* TO 'admin'@'localhost';
   FLUSH PRIVILEGES;
   ```
3. Save `.env` and restart the backend.

---

## Check that it works

After updating `backend/.env` and restarting:

```bash
cd backend
npm run dev
```

You should see: **MySQL Database connected successfully!**

Then try logging in to the app again.
