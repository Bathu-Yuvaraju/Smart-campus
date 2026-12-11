# Smart Campus Communication, Grievance and Service Management System

A full-stack production-ready MERN application for managing campus services, grievances, and institutional communication.

## 🚀 Features

- **RBAC**: Student, Staff/Admin, HOD, and Super Admin roles.
- **Grievance Management**: Submit, track, and resolve campus issues with status history.
- **Suggestion Module**: Student-driven ideas with a liking system and status tracking.
- **Canteen Ordering**: Digital menu with real-time order tracking and management.
- **Information Broadcast**: Targeted announcements for exams, events, and academic updates.
- **Modern UI**: Dashboard built with Vite, React, Tailwind CSS, and Framer Motion.
- **Secure Backend**: Node.js/Express with JWT, Mongoose, and centralized error handling.

## 🛠️ Project Structure

```bash
├── backend/
│   ├── config/      # DB and Winston logger config
│   ├── controllers/ # Business logic
│   ├── middleware/  # Auth, Error, RBAC
│   ├── models/      # Mongoose Schemas
│   ├── routes/      # Express API routes
│   └── utils/       # Helpers and seeding
└── frontend/
    ├── src/
    │   ├── components/ # Atomic and layout components
    │   ├── context/    # Global state (Auth)
    │   ├── pages/      # Smart components/pages
    │   └── assets/     # Images and styles
    └── public/
```

## ⚙️ Setup Instructions

### Backend Setup
1. `cd backend`
2. `npm install`
3. Create a `.env` file (copied from template)
4. Seed initial data: `node utils/seeder.js`
5. Start dev server: `npm run dev`

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. Start dev server: `npm run dev`

### Default Credentials (after seeding)
- **Student**: `student@campus.com` / `password123`
- **HOD**: `hod@campus.com` / `password123`
- **Admin**: `admin@campus.com` / `password123`

## 📊 Tech Stack
- **Frontend**: Vite, React, React Router, Tailwind CSS, Lucide Icons, Framer Motion.
- **Backend**: Node.js, Express.js, MongoDB, Mongoose, JWT, Winston, Morgan.
- **Tools**: Morgan, Winston, bcryptjs, Axios, React Hook Form.

## 📋 API Documentation
- `POST /api/v1/auth/login`: Authenticate user
- `POST /api/v1/auth/register`: Create a new user
- `GET /api/v1/grievances`: Fetch grievances (filtered by role)
- `POST /api/v1/broadcasts`: Create institutional announcement (Admin only)
- `GET /api/v1/canteen/menu`: Fetch the canteen menu
- `POST /api/v1/suggestions`: Submit a new suggestion (Student only)
"# cam" 
"# cam" 
