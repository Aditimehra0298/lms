# LMS Rebuild / Full Setup Guide

Use this when you rebuild the project or set up from scratch. Follow in order.

---

## 1. Database (MySQL)

1. **Create database**
   ```sql
   CREATE DATABASE IF NOT EXISTS sft_trainings;
   USE sft_trainings;
   ```

2. **Import tables and data**
   - Import `trng_users (1).sql` (creates `trng_users` + data).
   - If you have more dumps (e.g. `trng_roles`, `trng_courses`, `trng_enrollments`), import those too.

3. **Check**
   ```sql
   SELECT COUNT(*) FROM trng_users;
   -- Should show your user count (e.g. 579)
   ```

---

## 2. Backend

1. **Go to backend folder**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure via .env (no hardcoded credentials)**  
   Copy `backend/.env.example` to `backend/.env` and set:
   - `DB_PASSWORD` (required)
   - Optionally `DB_HOST`, `DB_USER`, `DB_NAME`, `PORT`, `CORS_ORIGIN`

4. **Start backend**
   ```bash
   npm run dev
   ```
   You should see: `MySQL Database connected` and `Server running on http://localhost:5001`.

---

## 3. Frontend

1. **Optional – API URL**  
   For local dev the app uses `http://localhost:5001/api` by default. To override (e.g. for production), copy `.env.example` to `.env` and set `VITE_API_URL` to your backend URL.

2. **From project root**
   ```bash
   cd ..
   npm install
   npm run dev
   ```
   App runs at **http://localhost:5173**.

---

## 4. Map database ↔ app

| What              | Where it comes from        | Where it’s used                    |
|-------------------|----------------------------|------------------------------------|
| **Login**         | `trng_users` (email/mobile + password hash) | Backend `POST /api/auth/login`     |
| **Admin – users** | `trng_users`               | Backend `GET/PUT/DELETE /api/users` → Admin Panel “Manage User Data” |
| **Dashboard**     | (Later: enrollments, courses) | Frontend Dashboard (when you connect APIs) |

- **Login:** Uses `trng_users.email`, `trng_users.mobile`, `trng_users.password` (SHA1). No extra mapping.
- **Admin panel:** Already uses `GET /api/users` and `PUT /api/users/:id`. Ensure backend `config/db.js` (or `.env`) points to the same DB you imported.

---

## 5. Test logins (after DB import)

| Role   | Email                     | Password   |
|--------|---------------------------|------------|
| Admin  | admin@gmail.com           | admin123   |
| User   | ajaysrivastava47@gmail.com| 123456     |

Login at **http://localhost:5173/login** → Admin goes to `/admin`, others to `/dashboard`.

---

## 6. If you get a fresh DB dump later

1. Replace or re-import your SQL (e.g. new `trng_users (1).sql`).
2. Restart backend: `cd backend && npm run dev`.
3. No frontend code change needed; admin and login keep using the same APIs and DB.

---

**Short checklist when rebuilding**

- [ ] MySQL running, database `sft_trainings` created  
- [ ] `trng_users` (and any other tables) imported  
- [ ] `backend/.env` or `config/db.js` has correct DB credentials  
- [ ] Backend: `npm run dev` → connected to DB, port 5001  
- [ ] Frontend: `npm run dev` → port 5173  
- [ ] Login with admin / Ajay → works and redirects correctly  
