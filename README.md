# Claims Management System

A full-stack enterprise-style Claims Management application built with:

- React (Frontend)
- Node.js + Express (Backend)
- Microsoft SQL Server
- JWT Authentication
- Server-side Pagination & Filtering
- Custom CSS UI Styling

---

## Features

## Authentication
- JWT-based login
- Role-based access (Admin / Agent)
- Protected API routes

## Claims Management
- Create claims
- View claims list
- Server-side pagination
- Status filtering
- Auto-refresh after creation
- Empty state handling

## Professional UX
- Loading states
- Error handling
- Disabled buttons during submit
- Clean modern UI layout

---

## Architecture

React UI
│
▼
Node.js Express API
│
▼
SQL Server Database


# Authentication Flow:

Login → JWT Token → Protected API → Database


---

## Database Design

Tables:
- Users
- Claims
- ClaimNotes
- AuditLogs

Supports:
- Foreign key relationships
- Indexed columns
- Server-side pagination (OFFSET/FETCH)

---

## Setup Instructions

## 1️⃣ Clone Repository


git clone https://github.com/gkiran-dev/claim-management-system.git
cd claim_management_system

# Backend Setup
cd backend
npm install

# Update database config in:
backend/src/config/db.js

Make sure SQL Server is running and TCP/IP enabled.

# Start backend:
npm run dev

# Frontend Setup
cd frontend
npm install
npm start

# Open:
http://localhost:3000


# Test Login Credentials

| Username | Role  |
| -------- | ----- |
| admin    | Admin |
| agent    | Agent |


# API Endpoints
Authentication
POST /api/auth/login
Claims
GET    /api/claims?page=1&pageSize=5&status=New
POST   /api/claims


# Future Enhancements
Okta Authentication Integration
Azure App Service Deployment
Docker Support
Role-based UI permissions
Production-grade logging
CI/CD pipeline

# Author
Built as a hands-on full-stack enterprise practice project.

# License
MIT