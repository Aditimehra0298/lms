# What We Need to Complete the New Admin Panel & Dashboard

**Context:** You use an admin panel in MySQL (existing system). We are building a new, better admin panel (React + Node). You already gave us **user data** (`trng_users`) – thank you. Our admin panel has more sections that are **still empty** because we don’t have the data yet. We need the rest of the data so we can complete the admin panel and map it with the dashboard (same as your system).

---

## What We Already Have

- **User data** – `trng_users` (login, registration, Manage Users in admin works with this).

---

## What We Need From You (So Admin Panel Is Not Empty)

Our admin panel has these sections. We need **data or SQL export** for each so we can show real data like you have in your MySQL admin:

| Our admin section       | Table name (we use)   | What we need from you |
|-------------------------|------------------------|------------------------|
| **Manage User Type**    | `trng_roles`          | List of roles (Admin, Student, Trainer, etc.) – table rows or SQL export |
| **Company List**        | `trng_company_tbl`    | Companies/corporates – table data or SQL export |
| **Manage Category**     | `trng_categories`     | Course categories (e.g. E-Learning, Classroom) – table data or SQL export |
| **Manage Course**       | `trng_courses`        | All courses – table data or SQL export |
| **Manage Training**     | `trng_trainings`      | Training batches/sessions – table data or SQL export |
| **Manage Enroll Candidate** | `trng_enrollments` | Who is enrolled in which training/course – table data or SQL export |

**Easiest for us:** If you can give **one SQL dump (or export) of the full database** (or at least these tables: `trng_roles`, `trng_company_tbl`, `trng_categories`, `trng_courses`, `trng_trainings`, `trng_enrollments`), we will import it and our admin panel will no longer be empty.

If table names are different in your system, just tell us: **your table name** → **what it is** (e.g. “courses”, “batches”, “enrollments”), and we’ll map them.

---

## What We Need to Map Dashboard (Same as Your System)

- **“My Learning” / user’s courses** – Which table (or query) in your MySQL holds “courses this user is enrolled in” or “user’s progress”? We want the dashboard to show the same as your system.
- **Explore Courses** – We already use `trng_courses` and `trng_categories`; once you give that data, it will show. Confirm if we should use any other table (e.g. only “active” or “published” courses).

---

## Summary – One Ask

**Please send:**

1. **Data for:** Roles, Companies, Categories, Courses, Trainings, Enrollments (SQL dump or export of these tables from your MySQL admin database).
2. **Mapping for dashboard:** Which table(s) = “user’s enrolled courses” / “My Learning” so we can complete the dashboard the same way as yours.

Once we have this, we will complete the admin panel (no empty sections) and map it with the dashboard.

Thanks.
