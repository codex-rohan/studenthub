# CampusHub (`studenthub`)

CampusHub is a full-stack campus management web application built with **React + Vite** on the frontend and **Node.js + Express + MySQL** on the backend. It provides a unified portal for students and campus staff (Administrators, Faculty, and Hostel Wardens).

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [1. Database Setup](#1-database-setup)
  - [2. Backend Setup](#2-backend-setup)
  - [3. Frontend Setup](#3-frontend-setup)
- [API Endpoints](#api-endpoints)
- [Frontend Routes & Demo Credentials](#frontend-routes--demo-credentials)
- [Available Scripts](#available-scripts)
- [Current Implementation Notes](#current-implementation-notes)

---

## Features

### Landing Page (`/`)
- Responsive landing page introducing CampusHub with smooth-scroll navigation (`Home`, `Login Portals`, `About`).
- Portal selector cards routing users to the **Student Portal** (`/student-login`) or **Staff Portal** (`/staff-login`).

### Student Portal (`/student-login` & `/student-dashboard`)
- **Student Login**: Form with Student ID/Email input, password visibility toggle (`Show`/`Hide`), loading state, and `sessionStorage`-backed session state.
- **Dashboard Overview**: Summary stat cards (Total Attendance, Classes Attended, Pending Requests, Hostel Status), quick action buttons, and a recent attendance table.
- **My Profile**: View and inline-edit student profile details (`full_name`, `department`) persisted in `sessionStorage`.
- **Attendance**: Subject-wise attendance breakdown with dynamically computed attendance percentage and status (`Good` for `>= 75%`, `Low` otherwise).
- **Results**: Subject-wise marks table with Pass/Fail status (`>= 40`), total marks, overall percentage, and computed overall grade (`O`, `A`, `B+`, `B`, `C`, `D`, `F`).

### Staff Portal (`/staff-login`)
- Staff login interface with Staff ID/Email input and password visibility toggle.
- Designed to automatically identify staff roles (`ADMIN`, `FACULTY`, `WARDEN`) upon backend authentication.

### Backend & Authentication (`backend/`)
- Express REST API with CORS and JSON request parsing.
- MySQL database connectivity verification endpoint (`/api/db-test`).
- JWT-based login endpoint (`/api/auth/login`) using `bcryptjs` password verification and 1-hour token expiration.
- Interactive CLI utility (`backend/create-test-user.js`) to seed student accounts with hashed passwords into MySQL.

---

## Tech Stack

### Frontend
- **React** (`^19.3.1`) & **React DOM** (`^19.3.1`)
- **React Router DOM** (`^7.18.5`)
- **Vite** (`^8.3.5`)
- **ESLint** (`^10.13.0`) with React Hooks & React Refresh plugins

### Backend
- **Node.js** & **Express** (`^5.3.0`)
- **MySQL2** (`^3.24.6`)
- **JSON Web Token (`jsonwebtoken`)** (`^9.0.3`)
- **bcryptjs** (`^3.0.3`)
- **CORS** (`^2.8.6`)
- **dotenv** (`^18.0.9`)
- **Nodemon** (`^3.1.14`, dev dependency)

---

## Project Structure

```text
campushub-new/
├── backend/
│   ├── routes/
│   │   └── auth.js             # POST /api/auth/login route (JWT + bcryptjs)
│   ├── create-test-user.js     # CLI script to create a student user in MySQL
│   ├── db.js                   # MySQL connection configuration
│   ├── package.json            # Backend dependencies and scripts
│   └── server.js               # Express app entry point (port 5001 by default)
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/                 # Static images and SVGs
│   ├── pages/
│   │   ├── BackendTest.jsx     # Component to verify backend connectivity
│   │   ├── StaffLogin.jsx      # Staff portal login page
│   │   ├── StudentDashboard.css
│   │   ├── StudentDashboard.jsx# Student dashboard, profile, attendance & results
│   │   └── StudentLogin.jsx    # Student portal login page
│   ├── services/
│   │   ├── auth.js             # loginUser() helper for /api/auth/login
│   │   └── backend.js          # checkBackend() helper for backend health check
│   ├── App.css
│   ├── App.jsx                 # Home landing page & React Router routes
│   ├── index.css
│   └── main.jsx                # React application entry point
├── eslint.config.js
├── index.html
├── package.json                # Frontend dependencies and scripts
└── vite.config.js
```

---

## Prerequisites

- **Node.js** (v18+ recommended) and **npm**
- **MySQL Server** running locally

---

## Getting Started

### 1. Database Setup

Create a MySQL database named `campushub`. Based on the queries in `backend/routes/auth.js` and `backend/create-test-user.js`, the `users` table expects the following columns:

```sql
CREATE DATABASE IF NOT EXISTS campushub;
USE campushub;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  login_id VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('STUDENT', 'ADMIN', 'FACULTY', 'WARDEN') NOT NULL DEFAULT 'STUDENT',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Update the MySQL connection settings in `backend/db.js` (`host`, `user`, `password`, `database`) to match your local MySQL credentials.

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` with:

```env
PORT=5001
JWT_SECRET=your_jwt_secret_here
```

*(Optional)* Create a student account in the database using the interactive script:

```bash
node create-test-user.js
```

Start the backend server:

```bash
# Development mode (with nodemon)
npm run dev

# Or production mode
npm start
```

The backend will run on `http://localhost:5001` (or the `PORT` configured in `backend/.env`).

### 3. Frontend Setup

From the project root (`campushub-new/`):

```bash
npm install
npm run dev
```

Vite will start the development server (typically at `http://localhost:5173`).

---

## API Endpoints

Base URL: `http://localhost:5001`

| Method | Endpoint | Description | Request Body / Response |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Backend health/welcome check | Returns `"Welcome to CampusHub Backend!"` |
| `GET` | `/api/db-test` | Tests MySQL database connection (`SELECT 1`) | `{ success: true, message: "CampusHub Database is connected!" }` |
| `POST` | `/api/auth/login` | Authenticates an active user and issues a 1h JWT | Body: `{ "login_id": "...", "password": "..." }`<br>Response: `{ success, message, token, user: { id, full_name, role } }` |

---

## Frontend Routes & Demo Credentials

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `Home` (`src/App.jsx`) | Landing page and portal selection |
| `/student-login` | `StudentLogin` | Student sign-in page |
| `/staff-login` | `StaffLogin` | Staff sign-in page |
| `/student-dashboard` | `StudentDashboard` | Student dashboard and academic views |

### Demo Student IDs (Frontend Mode)
In `src/pages/StudentLogin.jsx`, student authentication currently uses built-in demo records (with any non-empty password) when backend `loginUser` is commented out:

| Student ID | Name | Department | Institute | Semester |
| :--- | :--- | :--- | :--- | :--- |
| `STU001` | Rohan Nag | CSDA | IIT Patna | 6th Semester |
| `STU002` | Amit Kumar | CSE | IIT Patna | 4th Semester |
| `STU003` | Priya Sharma | ECE | IIT Patna | 5th Semester |

---

## Available Scripts

### Frontend (project root)
- `npm run dev` — Start the Vite development server with HMR
- `npm run build` — Build the production bundle to `dist/`
- `npm run lint` — Run ESLint across the frontend codebase
- `npm run preview` — Preview the production build locally

### Backend (`backend/`)
- `npm run dev` — Start the Express server with `nodemon`
- `npm start` — Start the Express server with `node server.js`

---

## Current Implementation Notes

- **Student & Staff Auth Integration**: `src/services/auth.js` implements `loginUser(login_id, password, portal)` targeting `http://localhost:5001/api/auth/login` and enforces role checks (`STUDENT` for the student portal; `ADMIN`, `FACULTY`, `WARDEN` for the staff portal). Currently, `StudentLogin.jsx` uses local demo objects and `StaffLogin.jsx` displays a placeholder submission message until wired to `loginUser`.
- **Dashboard Modules**: `My Profile`, `Attendance`, and `Results` render dedicated views in `StudentDashboard.jsx`. Additional sidebar items (`Courses`, `Hostel`, `Room Requests`, `Leave Applications`, `Complaints`, `Mess Menu`, `Announcements`) currently display the main dashboard overview as placeholders.
