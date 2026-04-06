# Data Request for Admin Panel Development

## Message to Senior:

---

**Subject:** Request for Database Tables Data for Admin Panel Mapping

Sir,

I am working on the new **React Admin Panel** and need the database table data/structure for proper mapping. 

Currently, I have received:
- ✅ `trng_users` - User data

I need the following additional tables to complete the admin panel:

---

### 📋 Required Data Tables:

| # | Table Name | Purpose in Admin Panel | Priority |
|---|------------|----------------------|----------|
| 1 | **trng_courses** | Course catalog management | High |
| 2 | **trng_trainings** | Training batches/schedules | High |
| 3 | **trng_enrollments** | Student enrollments | High |
| 4 | **trng_orders** | Order/Payment records | High |
| 5 | **trng_categories** | Course categories | Medium |
| 6 | **trng_coupons** | Discount coupons | Medium |
| 7 | **trng_company_tbl** | Company/Partner data | Medium |
| 8 | **trng_pages** | CMS pages content | Low |
| 9 | **trng_mail_templates** | Email templates | Low |
| 10 | **trng_subscribers** | Newsletter subscribers | Low |

---

### 🎯 Admin Panel Sections That Need Data:

```
┌─────────────────────────────────────────────────────────┐
│                    ADMIN PANEL                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  📊 DASHBOARD                                           │
│     └─ Need: courses count, trainings count,           │
│              students count, revenue data               │
│                                                         │
│  👥 USERS (Have Data ✅)                                │
│     └─ trng_users table                                │
│                                                         │
│  📚 COURSES (Need Data ❌)                              │
│     └─ Need: trng_courses table                        │
│                                                         │
│  🎓 TRAININGS (Need Data ❌)                            │
│     └─ Need: trng_trainings table                      │
│                                                         │
│  📝 ENROLLMENTS (Need Data ❌)                          │
│     └─ Need: trng_enrollments table                    │
│                                                         │
│  💰 ORDERS (Need Data ❌)                               │
│     └─ Need: trng_orders table                         │
│                                                         │
│  🏢 COMPANY (Need Data ❌)                              │
│     └─ Need: trng_company_tbl table                    │
│                                                         │
│  🎟️ COUPONS (Need Data ❌)                              │
│     └─ Need: trng_coupons table                        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

### 📤 How to Export (for Senior's Reference):

**Option 1: Using Adminer/phpMyAdmin**
- Export each table as SQL file

**Option 2: Using MySQL Command**
```sql
-- Export specific tables
mysqldump -u username -p database_name table_name > table_name.sql

-- Example:
mysqldump -u root -p sft_trainings trng_courses > trng_courses.sql
mysqldump -u root -p sft_trainings trng_trainings > trng_trainings.sql
mysqldump -u root -p sft_trainings trng_orders > trng_orders.sql
```

**Option 3: Export All Tables**
```sql
mysqldump -u root -p sft_trainings > all_tables.sql
```

---

### ✅ What I Will Do With This Data:

1. **Map data structure** to React components
2. **Create API endpoints** for each table
3. **Build CRUD operations** in admin panel
4. **Display real data** in dashboard statistics
5. **Ensure compatibility** with existing PHP system

---

### 📅 Timeline:

Once I receive the data, I can complete the mapping within **2-3 days**.

---

Thank you, Sir.

**Aditi Mehra**

---

## Short WhatsApp Message:

```
Sir, I have completed the admin panel structure with user data (trng_users).

For complete mapping, I need a few more table exports:

1. trng_courses (courses)
2. trng_trainings (training batches)
3. trng_orders (payments)
4. trng_enrollments (student registrations)
5. trng_company_tbl (companies)
6. trng_coupons (discount codes)

Can you please export these tables from Adminer/phpMyAdmin as SQL files?

This will help me map the data properly with the new admin panel.
```

---
