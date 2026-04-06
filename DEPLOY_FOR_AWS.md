# Deploy LMS on AWS – Guide for Deployment Team

**Hand this file to whoever deploys the app on AWS.** It has all steps, commands, and config in one place.

---

## What This Project Is

- **Frontend**: React (Vite). Build output: `dist/`
- **Backend**: Node.js + Express. Runs in `backend/` folder. Port: **5001** (or set via `PORT`)
- **Database**: MySQL. Must be reachable from the backend (e.g. **Amazon RDS**).

All credentials and URLs are set via **environment variables** (no hardcoded secrets).

---

## 1. Create MySQL Database on AWS (RDS)

1. AWS Console → **RDS** → **Create database**
2. **Engine**: MySQL 8.0
3. **Settings**: Set master username and password. Note the **password**.
4. **Connectivity**:  
   - Enable **Public access** if you will import data from outside AWS.  
   - After creation, edit the **security group** → **Inbound rules** → Add: **MySQL/Aurora**, port **3306**, Source = IP or security group of the server that will run the backend (and, for one-time import, your machine).
5. **Additional configuration** → **Initial database name**: `sft_trainings`
6. Create and wait until **Available**. Copy the **Endpoint** (e.g. `xxx.region.rds.amazonaws.com`).

---

## 2. Import Data into the Database

From a machine that can reach RDS on port 3306 (your laptop or an EC2 in the same VPC):

```bash
# From project root (replace ENDPOINT and PASSWORD)
mysql -h ENDPOINT -P 3306 -u admin -p sft_trainings < backend/db-setup.sql
mysql -h ENDPOINT -P 3306 -u admin -p sft_trainings < "trng_users (1).sql"
```

Example:

```bash
mysql -h sft-lms-db.xxxxxx.ap-south-1.rds.amazonaws.com -P 3306 -u admin -p sft_trainings < backend/db-setup.sql
mysql -h sft-lms-db.xxxxxx.ap-south-1.rds.amazonaws.com -P 3306 -u admin -p sft_trainings < "trng_users (1).sql"
```

If `trng_users (1).sql` fails (e.g. missing `trng_company_tbl`), run `backend/db-setup.sql` first (it creates all tables), then run the `trng_users` import again.

---

## 3. Backend Environment Variables

Create a file **`backend/.env`** on the server where the backend will run (or set these in your deployment platform: EC2 user data, ECS task definition, Elastic Beanstalk, etc.). **Do not commit `.env`.**

Copy this block and fill in the values:

```env
# Database (use RDS endpoint and password from Step 1)
DB_HOST=your-rds-endpoint.region.rds.amazonaws.com
DB_PORT=3306
DB_USER=admin
DB_PASSWORD=your_rds_master_password
DB_NAME=sft_trainings

# Server
PORT=5001
NODE_ENV=production

# Security – use a long random string (e.g. run: openssl rand -base64 32)
JWT_SECRET=replace-with-a-long-random-secret

# Frontend URL (so backend allows requests from the deployed frontend)
CORS_ORIGIN=https://your-frontend-domain.com
```

- **DB_HOST**: RDS endpoint from Step 1  
- **DB_PASSWORD**: RDS master password  
- **JWT_SECRET**: Generate with `openssl rand -base64 32`  
- **CORS_ORIGIN**: Full URL of the deployed frontend (no trailing slash), e.g. `https://app.example.com`

---

## 4. Run the Backend on AWS

Example for **EC2**:

```bash
cd /path/to/lms/backend
npm install --production
node server.js
```

Or with **PM2**:

```bash
npm install -g pm2
cd /path/to/lms/backend
npm install --production
pm2 start server.js --name lms-api
pm2 save
pm2 startup
```

- Ensure the server’s **security group** allows inbound **5001** (or 80/443 if you put a reverse proxy in front).  
- Ensure RDS security group allows **3306** from this server’s security group (or IP).

You should see in logs: **MySQL Database connected** and **Server running on http://localhost:5001**.

---

## 5. Build and Deploy the Frontend

On a machine with Node.js (your laptop or a build server):

1. Set the API URL and build:
   ```bash
   cd /path/to/lms
   echo "VITE_API_URL=https://your-backend-api-url.com/api" > .env
   npm install
   npm run build
   ```
2. **Deploy the `dist/` folder** to your hosting (e.g. S3 + CloudFront, or Amplify).  
   - **your-backend-api-url.com** must be the URL where the backend is reachable (e.g. EC2 public IP, load balancer, or API gateway).

---

## 6. Verify After Deployment

1. Open the **frontend URL** in a browser.  
2. Go to **Login** → use **admin@gmail.com** / **admin123**.  
3. You should be redirected to **Admin**.  
4. In the sidebar, open **Database administration**. You should see **Connected** and the database host (your RDS endpoint).  
5. Use **Manage Users**, **Manage Course**, etc. – all data comes from the database.

---

## 7. Quick Reference

| Item | Where |
|------|--------|
| Backend code | `backend/` |
| Backend entry | `backend/server.js` |
| Frontend build | `npm run build` → `dist/` |
| Env template | `backend/.env` (from section 3 above) |
| DB schema + seed | `backend/db-setup.sql` |
| User data import | `trng_users (1).sql` |
| Default admin login | admin@gmail.com / admin123 |

---

## 8. If Something Fails

- **Backend cannot connect to DB**: Check RDS security group allows 3306 from backend server; check `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` in `backend/.env`.  
- **Frontend cannot call API**: Check `VITE_API_URL` in build and `CORS_ORIGIN` in backend `.env` (must match frontend origin).  
- **Login fails**: Ensure `trng_users (1).sql` was imported and RDS is the same DB the backend uses (check **Database administration** in Admin).

---

**End of deployment guide.** Use this file as the single reference for deploying the LMS on AWS.
