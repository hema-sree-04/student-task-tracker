# Student Task Tracker

A simple MERN stack app to keep track of college assignments, lab records, and project deadlines.

## Stack

- MongoDB + Mongoose
- Express.js
- React (Vite)
- Node.js

## Features

- Add, edit, and delete tasks (title, subject, due date, priority, optional note)
- Mark tasks as done / pending
- Filter by status (`All`, `Pending`, `Done`) or subject
- Search by task title, subject, or note
- Overdue highlight on pending tasks past their due date

## Folder Structure

```
server/
  models/Task.js       Mongoose schema
  routes/tasks.js      CRUD API routes (/api/tasks)
  server.js            Express app and MongoDB connection
  .env.example         Environment variable template
client/
  src/components/
    TaskForm.jsx       Add / edit task form
    TaskList.jsx       Task table
  src/api.js           fetch helpers for backend API
  src/App.jsx          Main component and filters
  src/App.css          Plain CSS styles
```

## Setup

### 1. Backend

```bash
cd server
npm install
copy .env.example .env
```

Update `MONGO_URI` in `server/.env` if you are using MongoDB Atlas instead of a local MongoDB instance.

Start the server:

```bash
npm run dev
```

It runs on `http://localhost:5000`.

### 2. Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser. Requests to `/api` are proxied to `http://localhost:5000` by Vite (`client/vite.config.js`).

## API Endpoints

- `GET /api/tasks` - list tasks (optional query params: `status`, `subject`, `search`)
- `POST /api/tasks` - add a task
- `PUT /api/tasks/:id` - update a task or toggle `completed`
- `DELETE /api/tasks/:id` - delete a task
