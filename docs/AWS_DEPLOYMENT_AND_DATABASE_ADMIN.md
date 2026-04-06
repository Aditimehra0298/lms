# AWS Deployment & Database Administration

Use this when deploying the LMS to AWS and for ongoing database administration.

---

## 1. Database on AWS (Amazon RDS – MySQL)

### Create RDS MySQL instance

1. In **AWS Console** → **RDS** → **Create database**.
2. Choose **MySQL** (e.g. 8.0).
3. **Templates**: Production or Dev/Test as needed.
4. **Settings**:
   - DB instance identifier: e.g. `sft-lms-db`
   - Master username: e.g. `admin` (or your choice)
   - Master password: set a strong password (store in Secrets Manager later if you prefer)
5. **Instance configuration**: Pick instance class (e.g. db.t3.micro for dev).
6. **Storage**: Enable storage autoscaling if needed.
7. **Connectivity**:
   - VPC: same as your app (EC2/ECS) or allow access from app’s security group.
   - **Public access**: Yes only if you need to connect from your laptop; otherwise No and use private subnet.
   - **VPC security group**: Create new or use existing. **Inbound rule**: allow MySQL/Aurora (port **3306**) from your **app server’s security group** (or from your IP for admin access).
8. **Database name**: create a database, e.g. `sft_trainings` (or create it after launch with SQL below).
9. Create the database and wait until “Available”.

### Get RDS endpoint

- In RDS → **Databases** → select your DB → copy **Endpoint** (e.g. `sft-lms-db.xxxxxx.region.rds.amazonaws.com`).
- Use this as `DB_HOST` in your backend.

---

## 2. Database administration (setup & ongoing)

### First-time setup (tables + data)

**Option A – From your machine (with RDS publicly accessible or VPN)**

1. Install MySQL client if needed:  
   `brew install mysql-client` (Mac) or use MySQL Workbench.
2. Connect (replace with your RDS endpoint, user, password):
   ```bash
   mysql -h your-rds-endpoint.region.rds.amazonaws.com -P 3306 -u admin -p
   ```
3. Create database and user if needed:
   ```sql
   CREATE DATABASE IF NOT EXISTS sft_trainings;
   USE sft_trainings;
   ```
4. Import schema and data:
   - From project: run `backend/db-setup.sql` for full schema (roles, categories, courses, trainings, etc.).
   - Then import `trng_users (1).sql` for users (if your dump uses a different DB name, run it after `USE sft_trainings;`).
   ```bash
   mysql -h your-rds-endpoint -P 3306 -u admin -p sft_trainings < backend/db-setup.sql
   mysql -h your-rds-endpoint -P 3306 -u admin -p sft_trainings < "trng_users (1).sql"
   ```

**Option B – From EC2/ECS in same VPC (no public RDS)**

- Run the same `mysql` commands from an EC2 instance or a one-off task that can reach RDS on 3306 (same VPC + security group allowing 3306 from app).

### Ongoing database administration

| Task | How |
|------|-----|
| **View / edit data** | Use the **Admin Panel** in the app: Manage Users, Manage User Type (roles), Manage Category, Manage Course, Manage Training, Manage Enroll Candidate, Company List. All read from the RDS database. |
| **Backups** | RDS automated backups (enable in RDS console). Optional: export with `mysqldump` and store in S3. |
| **Restore** | Restore from RDS snapshot, or re-import SQL into a new/empty database. |
| **Users / permissions** | Create limited DB users in MySQL if needed (e.g. read-only for reporting). |
| **Monitoring** | RDS → Monitoring (CPU, connections, storage). CloudWatch alarms for high connections or errors. |
| **Schema changes** | Run SQL migrations (e.g. new `.sql` files) the same way you ran `db-setup.sql`, or use a migration tool. |

---

## 3. Backend on AWS (EC2, ECS, or Elastic Beanstalk)

### Environment variables (no hardcoded credentials)

Set these in your deployment (EC2 user data, ECS task definition, Elastic Beanstalk config, or Parameter Store / Secrets Manager):

| Variable | Example (production) |
|----------|----------------------|
| `DB_HOST` | `sft-lms-db.xxxxxx.ap-south-1.rds.amazonaws.com` |
| `DB_PORT` | `3306` |
| `DB_USER` | Your RDS master username |
| `DB_PASSWORD` | Your RDS master password (prefer Secrets Manager) |
| `DB_NAME` | `sft_trainings` |
| `PORT` | `5001` (or 80/443 if behind a reverse proxy) |
| `NODE_ENV` | `production` |
| `JWT_SECRET` | Long random string (e.g. from `openssl rand -base64 32`) |
| `CORS_ORIGIN` | `https://your-frontend-domain.com` |

- Never commit `.env` or put production passwords in code.
- For production, consider **AWS Secrets Manager** for `DB_PASSWORD` and `JWT_SECRET` and load them at startup.

### Quick EC2 example

1. Launch EC2 (Amazon Linux 2 or Ubuntu).
2. Install Node.js, clone repo, `npm install` in project root and in `backend`.
3. Set env vars (e.g. in `backend/.env` or export in a start script).
4. Run backend: `cd backend && node server.js` (or use PM2/systemd).
5. Security group: allow inbound 5001 (or 80) from your load balancer / frontend origin only.

---

## 4. Frontend on AWS (S3 + CloudFront or Amplify)

1. Build: `npm run build` (Vite).
2. Set **API URL** for production:  
   In project root `.env` (or build env):  
   `VITE_API_URL=https://your-backend-domain.com/api`
3. Deploy `dist/` to S3 + CloudFront, or use Amplify.  
4. Ensure `CORS_ORIGIN` on the backend includes your frontend origin (e.g. `https://your-app.cloudfront.net`).

---

## 5. Admin panel = database administration

- **Login as admin** (role_id = 1) and open **Admin**.
- **Manage Users** – all rows from `trng_users` (view, add, edit, delete, logout, status).
- **Manage User Type** – `trng_roles`.
- **Manage Category** – `trng_categories`.
- **Manage Course** – `trng_courses`.
- **Manage Training** – `trng_trainings`.
- **Manage Enroll Candidate** – `trng_enrollments`.
- **Company List** – `trng_company_tbl`.

All of this reads/writes the database on your AWS RDS instance. No separate “database administration” app is required for day-to-day data management.

---

## 6. Checklist for AWS + database

- [ ] RDS MySQL created; security group allows 3306 from app (and optionally your IP for admin).
- [ ] Database `sft_trainings` created; `db-setup.sql` and user dump imported.
- [ ] Backend env vars set (DB_*, PORT, JWT_SECRET, CORS_ORIGIN); no credentials in code.
- [ ] Backend deployed and can connect to RDS (check logs: “MySQL Database connected”).
- [ ] Frontend built with correct `VITE_API_URL` and deployed.
- [ ] Admin login works; Manage Users and other sections show data from RDS.
- [ ] RDS backups enabled; monitoring/alarms configured as needed.
