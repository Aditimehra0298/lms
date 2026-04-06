# Reset MySQL Root Password (Mac)

Do these steps **once** so the backend can connect. After this, root password will be **mypass123** (matches your `.env`).

---

## Method A: If you use Homebrew MySQL

**1. Stop MySQL**
```bash
brew services stop mysql
```

**2. Start MySQL without password check** (leave this terminal open)
```bash
sudo mysqld_safe --skip-grant-tables --skip-networking &
```
Wait about 5 seconds.

**3. In a NEW terminal**, connect (no password – just press Enter if it asks):
```bash
mysql -u root
```

**4. In the MySQL prompt**, run these lines one by one:
```sql
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'mypass123';
FLUSH PRIVILEGES;
EXIT;
```

**5. Stop the safe server** (go back to the first terminal and run):
```bash
sudo killall mysqld
```
(If it says “no process found”, that’s ok.)

**6. Start MySQL normally**
```bash
brew services start mysql
```

**7. Restart your backend**
```bash
cd /Users/aditimehra/Documents/lms/backend
npm run dev
```
You should see: **MySQL Database connected successfully!**

---

## Method B: If MySQL was installed from .dmg (Oracle)

**1. Stop MySQL**
- Open **System Settings** → find **MySQL** → Stop  
  **or** run:
```bash
sudo /usr/local/mysql/support-files/mysql.server stop
```

**2. Start without password check** (leave this terminal open)
```bash
sudo /usr/local/mysql/bin/mysqld_safe --skip-grant-tables &
```
Wait about 5 seconds.

**3. In a NEW terminal:**
```bash
/usr/local/mysql/bin/mysql -u root
```

**4. In the MySQL prompt:**
```sql
FLUSH PRIVILEGES;
ALTER USER 'root'@'localhost' IDENTIFIED BY 'mypass123';
FLUSH PRIVILEGES;
EXIT;
```

**5. Stop the safe server**
```bash
sudo killall mysqld
```

**6. Start MySQL normally**
- From System Settings → MySQL → Start  
  **or:**
```bash
sudo /usr/local/mysql/support-files/mysql.server start
```

**7. Restart backend** (same as step 7 in Method A).

---

## Check that it worked

```bash
mysql -u root -pmypass123 -e "SELECT 1;"
```
If that runs without “Access denied”, the password is set. Then start the backend and try logging in to the app.
