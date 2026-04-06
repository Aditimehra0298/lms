# Today's Report – LMS Admin & Categories

**Date:** February 19, 2025  

---

## 1. Manage Category – show all 12 entries

**Issue:** Manage Category tab showed only 6–7 entries instead of the expected 12.

**What was done:**

- **Data check:** Confirmed `axgvfugpcw (2).sql` has all 12 categories (lines 109–120) with the correct names:
  - 1 SOCIAL AUDITORY, 2 ISO:27001 INFORMATION, 3 ESG…, 4 ISO:9001, 5 test category, 6 Environment, 7 ISO 22000, 8 ISO 14971, 9 Certificate of Completion, 10 ISO 45001, 11 Cybersecurity, 12 Food Safety.
- **Backend changes (`backend/routes/data.js`):**
  - Categories API now reads from `trng_category_tbl` first using **cursor-based pagination** (chunk size 4) so all 12 rows are returned even if the DB or view has a row limit.
  - **Stopped adding “Category #0”** from courses into the list so the count is no longer 6+1=7.
  - **Route order:** `POST /api/categories/sync` is registered **before** `GET /categories` so the sync route is always found.
- **Sync endpoint:** Added **POST `/api/categories/sync`** (admin-only):
  - Ensures all 12 categories exist in `trng_category_tbl` (insert/update).
  - Tries to add primary key on `category_id` if missing so `ON DUPLICATE KEY UPDATE` works.
- **Import script:** `backend/scripts/import-12-categories.sql` already had all 12 categories; added a short comment listing them and a note about adding the primary key if needed.
- **Frontend:** In Admin Panel → Manage Category, added a **“Sync 12 categories”** button that calls the sync API and refreshes the list.

**Files touched:**  
`backend/routes/data.js`, `backend/scripts/import-12-categories.sql`, `src/services/api.js` (syncCategories), `src/components/AdminPanel.jsx` (Sync button + handler).

---

## 2. Site not loading (localhost refused to connect)

**Issue:** Browser showed “This site can’t be reached”, “localhost refused to connect”, ERR_CONNECTION_REFUSED.

**What was done:**

- Backend was running on port 5001; the **frontend (Vite) was not running** on port 5173.
- Started the frontend with `npm run dev` in the project root so the app is available at **http://localhost:5173**.

**Takeaway:** For the full app you need both:
- Backend: `cd backend && npm start` (port 5001).
- Frontend: `npm run dev` (port 5173).

---

## 3. “Route POST /api/categories/sync not found”

**Issue:** After adding the sync feature, calling the sync endpoint returned “Route POST /api/categories/sync not found”.

**What was done:**

- Verified that `POST /categories/sync` is defined and registered on the data router (route list printed with a small Node script).
- Moved the **sync route above** `GET /categories` in `backend/routes/data.js` so it is registered first.
- Advised **restarting the backend** so the running process loads the latest code; otherwise the old process without the sync route can still run and return 404.

**Action for you:** Restart the backend after any backend code changes so the new routes (including `/api/categories/sync`) are active.

---

## Summary

| Item | Status |
|------|--------|
| 12 categories in dump & import script | Done |
| Backend: cursor-based categories fetch + no “Category #0” | Done |
| POST /api/categories/sync + Sync button in UI | Done |
| Route order fix for sync | Done |
| Frontend started (site loading) | Done |
| Backend restart needed for sync route | Your side |

---

## Optional: run sync from terminal

If you prefer to sync categories without the UI:

```bash
# After logging in as admin, use your token:
curl -X POST http://localhost:5001/api/categories/sync \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"
```

Or run the SQL script on your database:

```bash
mysql -u YOUR_USER -p YOUR_DATABASE < backend/scripts/import-12-categories.sql
```
