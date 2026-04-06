# SFT LMS Database Documentation
## Prepared by: Aditi Mehra
## Date: February 5, 2026

---

## 📊 Database Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        SFT LMS DATABASE STRUCTURE                           │
│                           Database: sft_lms                                 │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│    ┌──────────────────┐         ┌──────────────────┐                       │
│    │   trng_users     │         │   trng_roles     │                       │
│    ├──────────────────┤         ├──────────────────┤                       │
│    │ • id (PK)        │────────▶│ • id (PK)        │                       │
│    │ • candidate_name │         │ • role_name      │                       │
│    │ • email          │         │ • description    │                       │
│    │ • mobile         │         └──────────────────┘                       │
│    │ • password (SHA1)│                                                    │
│    │ • role_id (FK)───┘                                                    │
│    │ • status         │                                                    │
│    └────────┬─────────┘                                                    │
│             │                                                              │
│             │ (user enrolls in training)                                   │
│             ▼                                                              │
│    ┌──────────────────┐         ┌──────────────────┐                       │
│    │ trng_enrollments │         │  trng_trainings  │                       │
│    ├──────────────────┤         ├──────────────────┤                       │
│    │ • id (PK)        │         │ • id (PK)        │                       │
│    │ • user_id (FK)───┼────────▶│ • training_name  │                       │
│    │ • training_id(FK)│◀────────┤ • course_id (FK)─┼───┐                   │
│    │ • payment_status │         │ • start_date     │   │                   │
│    │ • amount         │         │ • end_date       │   │                   │
│    └──────────────────┘         │ • exam_date      │   │                   │
│                                 │ • status         │   │                   │
│                                 └──────────────────┘   │                   │
│                                                        │                   │
│                                 ┌──────────────────┐   │                   │
│                                 │  trng_courses    │◀──┘                   │
│                                 ├──────────────────┤                       │
│                                 │ • id (PK)        │                       │
│                                 │ • course_name    │                       │
│                                 │ • course_code    │                       │
│                                 │ • duration       │                       │
│                                 │ • price          │                       │
│                                 └──────────────────┘                       │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📋 Table Definitions

### 1. `trng_users` - User Accounts Table
**Purpose:** Stores all user accounts (Admin, Students, Trainers, etc.)

| Column | Type | Description |
|--------|------|-------------|
| `id` | INT (PK) | Unique user identifier |
| `candidate_name` | VARCHAR(255) | Full name |
| `email` | VARCHAR(255) | Email address (unique) |
| `mobile` | VARCHAR(255) | Phone number |
| `password` | VARCHAR(255) | SHA1 hashed password |
| `role_id` | INT | Role reference (1=Admin, 2=Student, etc.) |
| `date_of_birth` | DATE | Birth date |
| `industry` | VARCHAR(255) | Industry/sector |
| `designation` | VARCHAR(255) | Job title |
| `experience` | VARCHAR(255) | Work experience |
| `status` | INT | 1=Active, 0=Inactive |
| `date_added` | VARCHAR(255) | Registration date |

---

### 2. `trng_roles` - Role Definitions
**Purpose:** Defines user roles and permissions

| Column | Type | Description |
|--------|------|-------------|
| `id` | INT (PK) | Role identifier |
| `role_name` | VARCHAR(100) | Role name |
| `description` | VARCHAR(255) | Role description |

**Role IDs:**
- 1 = Admin (Full access)
- 2 = Student (Course access)
- 3 = Trainer (Teaching access)
- 4 = Marketing Executive
- 7 = General User

---

### 3. `trng_courses` - Course Catalog
**Purpose:** Stores all available courses

| Column | Type | Description |
|--------|------|-------------|
| `id` | INT (PK) | Course identifier |
| `course_name` | VARCHAR(255) | Course title |
| `course_code` | VARCHAR(50) | Short code (ISO9001-LA) |
| `description` | TEXT | Course details |
| `duration` | VARCHAR(100) | Course length |
| `price` | DECIMAL(10,2) | Course fee |
| `currency` | VARCHAR(10) | INR/USD |
| `status` | INT | 1=Active, 0=Inactive |

---

### 4. `trng_trainings` - Training Batches
**Purpose:** Scheduled training sessions

| Column | Type | Description |
|--------|------|-------------|
| `id` | INT (PK) | Training identifier |
| `training_name` | VARCHAR(255) | Batch name |
| `course_id` | INT (FK) | Links to trng_courses |
| `start_date` | DATE | Training start |
| `end_date` | DATE | Training end |
| `exam_date` | DATE | Examination date |
| `trainer_id` | INT | Assigned trainer |
| `max_participants` | INT | Seat limit |
| `mode` | ENUM | Online/Offline/Hybrid |
| `status` | ENUM | Upcoming/Ongoing/Completed |

---

### 5. `trng_enrollments` - User Enrollments
**Purpose:** Tracks user course registrations

| Column | Type | Description |
|--------|------|-------------|
| `id` | INT (PK) | Enrollment identifier |
| `user_id` | INT (FK) | Links to trng_users |
| `training_id` | INT (FK) | Links to trng_trainings |
| `enrolled_date` | DATETIME | Registration timestamp |
| `payment_status` | ENUM | Pending/Paid/Refunded |
| `amount` | DECIMAL(10,2) | Paid amount |
| `certificate_issued` | INT | 1=Issued, 0=Not issued |

---

## 🔗 Data Flow Diagram

```
┌─────────────┐     Login      ┌─────────────────────┐
│    User     │ ─────────────▶ │   React Frontend    │
│  (Browser)  │                │  (localhost:5173)   │
└─────────────┘                └──────────┬──────────┘
                                          │
                                   API Calls
                                          │
                                          ▼
                               ┌─────────────────────┐
                               │  Node.js Backend    │
                               │  (localhost:5001)   │
                               │                     │
                               │  • Express Server   │
                               │  • JWT Auth         │
                               │  • SHA1 Password    │
                               └──────────┬──────────┘
                                          │
                                  MySQL Query
                                          │
                                          ▼
                               ┌─────────────────────┐
                               │   MySQL Database    │
                               │    (sft_lms)        │
                               │                     │
                               │  • trng_users       │
                               │  • trng_courses     │
                               │  • trng_trainings   │
                               │  • trng_enrollments │
                               └─────────────────────┘
```

---

## 🔐 Security Implementation

### Password Hashing
- **Algorithm:** SHA1 (compatible with existing PHP system)
- **Example:** `admin123` → `30bd1922dbeae4547b88256a0f35ce8ab91e7b1b`

### Authentication Flow
```
1. User enters email + password
2. Frontend sends to /api/auth/login
3. Backend hashes password with SHA1
4. Compares with stored hash in database
5. If match → Generate JWT token
6. Return token to frontend
7. Frontend stores token in localStorage
8. All API calls include token in header
```

---

## 📊 Sample Data

### Users (trng_users)
| ID | Name | Email | Role |
|----|------|-------|------|
| 1 | Admin | admin@gmail.com | Admin (1) |
| 110 | Jaiprakash Singh | jaybhatisingh@gmail.com | Student (2) |
| 121 | Marketing Executive | coordinator.sf@gmail.com | Marketing (4) |

### Courses (trng_courses)
| ID | Course Name | Code | Price |
|----|-------------|------|-------|
| 1 | ISO 14001:2015 EMS Internal Auditor | ISO14001-IA | ₹15,000 |
| 2 | ESG Management Development | ESG-MDP | ₹25,000 |
| 3 | ISO 9001:2015 QMS Lead Auditor | ISO9001-LA | ₹35,000 |

---

## 🔄 Compatibility with Existing System

This database structure is **100% compatible** with the existing PHP/MySQL system:

| Feature | Existing (PHP) | New (React + Node.js) |
|---------|---------------|----------------------|
| Password Hash | SHA1 | SHA1 ✅ |
| User Table | trng_users | trng_users ✅ |
| Role System | role_id | role_id ✅ |
| Session | PHP Session | JWT Token |

---

## 📁 Files Created

```
backend/
├── server.js              # Express server
├── db-setup.sql           # Database setup script ⭐
├── config/
│   └── db.js              # MySQL connection
├── routes/
│   ├── auth.js            # Login/Register APIs
│   └── users.js           # User CRUD APIs
└── middleware/
    └── auth.js            # JWT authentication
```

---

## ✅ Setup Commands

```bash
# 1. Create database
mysql -u root -p < backend/db-setup.sql

# 2. Configure credentials
# Create backend/.env with DB settings

# 3. Start backend server
cd backend && npm run dev

# 4. Start frontend
npm run dev
```

---

## 👨‍💻 Developed By
**Aditi Mehra**  
SFT Admin Panel - React + Node.js + MySQL

---
