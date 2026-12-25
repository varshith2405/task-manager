# Student Task Manager

A full-stack MERN application designed to help students organize and manage their academic activities, including assignments, exams, projects, and personal tasks.

## Features

- **User Authentication:** Secure user registration and login using JWT.
- **Authorization:** Protected routes and user-specific task access.
- **Task Management:** Create, read, update, and delete tasks (CRUD).
- **Priority Management:** Categorize tasks as Low, Medium, or High priority.
- **Status Tracking:** Track tasks as Pending, In Progress, or Completed.
- **Due Date Management:** Set deadlines and monitor upcoming and overdue tasks.
- **Task Categories:** Organize tasks into Assignments, Exams, Projects, and Personal activities.

## Tech Stack

**Frontend**
- React.js
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication**
- JSON Web Tokens (JWT)
- bcrypt

## Project Structure

```text
student-task-manager/
├── client/          # React frontend
├── server/          # Node.js and Express backend
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── controllers/
│   └── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd student-task-manager
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the server directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student-task-manager
JWT_SECRET=your_jwt_secret
```

### 4. Start the backend

```bash
npm run dev
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

## Future Improvements

- Dashboard with detailed task statistics.
- Task filtering and search functionality.
- Email and deadline reminders.
- Responsive UI improvements.

## Author

**Varshith Reddy**

