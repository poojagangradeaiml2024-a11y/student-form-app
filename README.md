# student-form-app
# Student Registration Portal

A student admission form built with React, Express and MongoDB.

## Features
- Form with Personal, Academic and Contact sections
- Input validation for email, mobile number and PIN code
- Unique roll number check
- Data saved in MongoDB Atlas
- List of registered students

## Tech Stack
- Frontend: React (Vite)
- Backend: Node.js, Express (REST API)
- Database: MongoDB Atlas

## API Endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | /api/students | Get all students |
| POST | /api/students | Add a new student |

## How to Run
1. Create `backend/.env` with `PORT=5000` and `MONGO_URI=your_connection_string`
2. Backend: `cd backend && npm install && node server.js`
3. Frontend (new terminal): `cd frontend && npm install && npm run dev`