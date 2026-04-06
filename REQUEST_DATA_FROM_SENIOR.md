# Request for Data & Info – LMS Project

**Hi, I’m building the LMS (login + registration + admin panel) and need the following from you so the project can use real data and go to AWS.**

Please share whatever you have for each section below. If something is not available, just say “N/A” or “we’ll share later.”

---

## 1. Database access (for development / AWS)

- **Host** (e.g. `localhost` or server IP or RDS endpoint):  
- **Port** (usually 3306):  
- **Database name**:  
- **Username**:  
- **Password**:  

*(Or confirm if I should use the same DB we used for login/registration testing.)*

---

## 2. User / registration data

We already have:

- Login: email or mobile + password  
- Registration: name, mobile, email, password, date of birth, industry, designation, experience, country, user type (Individual/Organization), referrer code (for Organization)

Please confirm or add:

- Any **extra fields** we must collect at registration (e.g. company name, address, GST, etc.)?  
- Any **mandatory fields** we’re missing from the form?  
- Latest **user dump** (e.g. `trng_users` table export) so we can test with real data and match your system.

---

## 3. Other tables and data (courses, enrollments, etc.)

To show real courses and enrollments in the app and admin, please share:

- **List of tables** you use (e.g. `trng_users`, `trng_roles`, `trng_courses`, `trng_enrollments`, …).  
- **Sample or full export** (SQL dump or CSV) for:
  - Courses (or training batches)  
  - Enrollments (user ↔ course/training)  
  - Any other table the LMS should display or manage  

If you have an existing **db-setup.sql** or **schema + sample data**, that would be enough.

---

## 4. Admin / business rules

- Should **admin** be able to create/edit/delete users, courses, trainings, enrollments? Any restrictions (e.g. cannot delete main admin)?  
- Any **status** or **role** values we must support (e.g. Active/Inactive, Admin/Student/Trainer)?  
- Where does **“My Learning”** or **course progress** come from? (table name or API – we can map it.)

---

## 5. AWS deployment

- Who will deploy on AWS (me or your team)?  
- If your team will deploy: I have prepared **DEPLOY_FOR_AWS.md** in the project with all steps and env template.  
- Do you already have **RDS** (or any MySQL on AWS) we should use, or should we create a new database for this LMS?

---

## Summary – what I need from you

| Item | What I need |
|------|-------------|
| DB access | Host, port, DB name, username, password (or “use existing”) |
| Registration | Confirm/add required fields; latest user dump if possible |
| Other data | Table list + dumps/schema for courses, enrollments, etc. |
| Admin rules | What admin can do; status/roles to support; “My Learning” source |
| AWS | Who deploys; use existing RDS or create new; use DEPLOY_FOR_AWS.md |

Once I have this, I’ll wire the login/registration and admin to your data and keep the project ready for AWS deployment.

Thanks.
