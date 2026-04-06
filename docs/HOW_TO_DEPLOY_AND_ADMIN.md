# How to Deploy LMS to AWS and Do Database Administration

Follow these steps in order.

---

## Part 1: Create the database on AWS (RDS)

### Step 1 – Create RDS MySQL

1. Log in to **AWS Console** → search **RDS** → **Create database**.
2. **Engine**: MySQL 8.0.
3. **Templates**: e.g. **Dev/Test** (or Production if needed).
4. **Settings**:
   - **DB instance identifier**: e.g. `sft-lms-db`
   - **Master username**: e.g. `admin`
   - **Master password**: choose a strong password and **save it** (you need it for `.env`)
5. **Instance configuration**: e.g. **db.t3.micro** (free tier eligible).
6. **Connectivity**:
   - **Public access**: **Yes** (so you can connect from your laptop to import data; you can turn this off later).
   - **VPC security group**: Create new. After DB is created, edit this security group and add **Inbound rule**: Type = **MySQL/Aurora**, Port **3306**, Source = **My IP** (or **0.0.0.0/0** only for first-time setup; restrict later).
7. **Additional configuration** → **Initial database name**: `sft_trainings`.
8. Click **Create database**. Wait until status is **Available**.

### Step 2 – Get the RDS endpoint

1. In RDS → **Databases** → click your DB name.
2. Copy **Endpoint** (e.g. `sft-lms-db.xxxxxx.ap-south-1.rds.amazonaws.com`).  
   You will use this as `DB_HOST`.

---

## Part 2: Put your data into the database

### Step 3 – Connect and create database (if you didn’t in Step 1)

From your **Mac/laptop** (with MySQL client installed):

```bash
# Install MySQL client if needed (Mac)
brew install mysql-client

# Connect (replace ENDPOINT, USER, PASSWORD with your RDS values)
mysql -h YOUR_RDS_ENDPOINT -P 3306 -u admin -p
```

Enter the master password. Then in the MySQL prompt:

```sql
CREATE DATABASE IF NOT EXISTS sft_trainings;
USE sft_trainings;
EXIT;
```

### Step 4 – Import schema and user data

From your **project folder** (same machine):

```bash
# 1. Import full schema (roles, categories, courses, trainings, enrollments, etc.)
mysql -h YOUR_RDS_ENDPOINT -P 3306 -u admin -p sft_trainings < backend/db-setup.sql

# 2. Import users (trng_users table + data)
mysql -h YOUR_RDS_ENDPOINT -P 3306 -u admin -p sft_trainings < "trng_users (1).sql"
```

Use the same endpoint, user, and password. If `trng_users (1).sql` has `trng_company_tbl` missing and the dump fails, create that table first (see `backend/db-setup.sql` for `trng_company_tbl`), then import again.

### Step 5 – Check data

```bash
mysql -h YOUR_RDS_ENDPOINT -P 3306 -u admin -p sft_trainings -e "SELECT COUNT(*) FROM trng_users; SELECT COUNT(*) FROM trng_roles;"
```

You should see user count and roles count.

---

## Part 3: Run the app locally against AWS database

### Step 6 – Backend .env (point to RDS)

1. Copy the example file:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Edit `backend/.env` and set:

   ```env
   DB_HOST=your-rds-endpoint.region.rds.amazonaws.com
   DB_PORT=3306
   DB_USER=admin
   DB_PASSWORD=your_rds_master_password
   DB_NAME=sft_trainings
   PORT=5001
   JWT_SECRET=any-long-random-string-for-production
   CORS_ORIGIN=http://localhost:5173
   ```

3. Save the file (do not commit it).

### Step 7 – Start backend and frontend

```bash
# Terminal 1 – backend
cd backend
npm install
npm run dev
```

You should see: **MySQL Database connected** and **Server running on http://localhost:5001**.

```bash
# Terminal 2 – frontend (from project root)
npm install
npm run dev
```

Open **http://localhost:5173** → Login → use **admin@gmail.com** / **admin123** → go to **Admin** → open **Database administration**. You should see **Connected** and the RDS host. All admin sections (Manage Users, Roles, Courses, etc.) now use the AWS database.

---

## Part 4: Deploy app to AWS (backend + frontend)

### Step 8 – Backend on EC2 (example)

1. **Launch EC2**: Amazon Linux 2 or Ubuntu, e.g. t2.micro.
2. **SSH in** and install Node.js (e.g. nvm + Node 18).
3. Clone your repo (or copy files) into e.g. `/home/ec2-user/lms`.
4. Set **environment variables** (same as Step 6, but use your **production** URL in `CORS_ORIGIN`):
   - Either create `backend/.env` on the server with `DB_HOST`, `DB_PASSWORD`, `JWT_SECRET`, `CORS_ORIGIN`, etc.
   - Or use `export DB_HOST=...` etc. before starting the app.
5. **RDS security group**: Add an **Inbound rule** for MySQL (3306) from this EC2’s **security group** (so the app server can connect to RDS).
6. Run the backend:
   ```bash
   cd /home/ec2-user/lms/backend
   npm install --production
   node server.js
   ```
   Or use **PM2**: `pm2 start server.js --name lms-api`.
7. Open **port 5001** (or 80 if you use a reverse proxy) in the EC2 security group for your load balancer or frontend origin.

### Step 9 – Frontend (build and deploy)

1. On your **laptop** (or CI), set the API URL and build:
   ```bash
   # Create .env in project root (or set in build env)
   echo "VITE_API_URL=https://your-backend-url.com/api" > .env
   npm run build
   ```
2. Upload the **`dist/`** folder to **S3** and attach a **CloudFront** distribution (or use **Amplify**). Your frontend URL might be e.g. `https://your-app.cloudfront.net`.
3. In backend `.env` on EC2, set:
   ```env
   CORS_ORIGIN=https://your-app.cloudfront.net
   ```
   Restart the backend.

---

## Part 5: Database administration (daily use)

- **From the app**: Log in as **Admin** → open **Database administration** in the sidebar. You’ll see connection status (e.g. RDS host) and links to:
  - Manage Users  
  - Manage User Type (Roles)  
  - Company List  
  - Manage Category / Course / Training  
  - Manage Enroll Candidate  

  All of these read and write the **AWS RDS** database.

- **Backups**: In AWS RDS → your DB → **Maintenance & backups** → enable **Automated backups** and set retention (e.g. 7 days).

- **From your laptop** (if RDS is publicly accessible and you added “My IP” to the security group):
  ```bash
  mysql -h YOUR_RDS_ENDPOINT -P 3306 -u admin -p sft_trainings
  ```
  Then run any `SELECT` / `UPDATE` / schema changes you need.

---

## Quick checklist

| Step | What to do |
|------|------------|
| 1–2 | Create RDS MySQL, note endpoint, open 3306 in security group |
| 3–5 | Connect with `mysql`, create DB, import `db-setup.sql` and `trng_users (1).sql` |
| 6–7 | Set `backend/.env` (DB_HOST = RDS endpoint, DB_PASSWORD, JWT_SECRET), run backend + frontend locally and test Admin → Database administration |
| 8–9 | Deploy backend on EC2 (env vars, open 5001/80), build frontend with `VITE_API_URL`, deploy to S3/CloudFront, set `CORS_ORIGIN` |
| 5 | Use **Database administration** in Admin for daily DB management; use RDS backups and `mysql` for advanced admin |

If you tell me where you are (e.g. “I’m at Step 4” or “I only have local running”), I can give the exact commands for your case.
