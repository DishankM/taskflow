# TaskFlow - Task Management System

A comprehensive full-stack Task Management application built using the MERN stack (MongoDB, Express.js, React, Node.js). TaskFlow allows users to manage projects and tasks with complete authentication and authorization.

## Features

### Core Features

- **User Authentication**: Register, Login, Logout with JWT tokens
- **Password Security**: Password hashing using bcrypt
- **Protected Routes**: Secure access on both frontend and backend
- **User Profile Management**: Update profile information and password
- **Project CRUD Operations**: Create, Read, Update, Delete projects
- **Task Management**: Full task lifecycle management within projects
- **Task Status Tracking**: Todo, In Progress, Done statuses
- **Task Priority Levels**: Low, Medium, High priority options

## Tech Stack

### Backend

- **Node.js**
- **Express.js**
- **MongoDB**: Database
- **JWT**: Authentication
- **bcryptjs**: Password hashing

### Frontend

- **React**
- **React Router**
- **Vite**
- **Tailwind CSS**
- **Axios**
- **React Toastify**

## Project Structure

```
taskflow/
├── client/                 # React frontend (Vite)
│   ├── index.html          # Entry HTML (Vite requirement)
│   ├── vite.config.js      # Vite configuration
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   │   ├── auth/       # Authentication forms
│   │   │   ├── common/     # Shared UI components
│   │   │   ├── layout/     # Layout components
│   │   │   ├── projects/   # Project components
│   │   │   └── tasks/      # Task components
│   │   ├── context/        # React Context providers
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   └── utils/          # Utility functions
│   ├── .env.example        # Environment variables template
│   └── package.json
│
├── server/                 # Express backend (ES Modules)
│   ├── config/             # Configuration files
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── .env.example        # Environment variables template
│   ├── package.json
│   └── server.js
│
└── package.json            # Root package.json
```

## API Endpoints

### Authentication

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | /api/auth/register | Register new user |
| POST   | /api/auth/login    | User login        |
| GET    | /api/auth/me       | Get current user  |
| PUT    | /api/auth/profile  | Update profile    |
| PUT    | /api/auth/password | Update password   |

### Projects

| Method | Endpoint            | Description            |
| ------ | ------------------- | ---------------------- |
| GET    | /api/projects       | Get all user projects  |
| POST   | /api/projects       | Create new project     |
| GET    | /api/projects/:id   | Get single project     |
| PUT    | /api/projects/:id   | Update project         |
| DELETE | /api/projects/:id   | Delete project         |
| GET    | /api/projects/stats | Get project statistics |

### Tasks

| Method | Endpoint                      | Description          |
| ------ | ----------------------------- | -------------------- |
| GET    | /api/tasks/project/:projectId | Get tasks by project |
| POST   | /api/tasks                    | Create new task      |
| GET    | /api/tasks/:id                | Get single task      |
| PUT    | /api/tasks/:id                | Update task          |
| DELETE | /api/tasks/:id                | Delete task          |

````

## Installation

### Prerequisites
- Node.js (v20 or higher recommended for native features)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
```bash
git clone <repository-url>
cd taskflow
````

2. **Install dependencies**

````bash
# Install root dependencies
npm install


3. **Configure environment variables**

Create `.env` file in the `server` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/taskflow

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d

````

Create `.env` file in the `client` directory:

```env
# Vite Environment Variables
VITE_API_URL=http://localhost:5000
```

4. **Start MongoDB**

```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas connection string in .env
```

5. **Run the application**

```bash
# Or run separately:
# Terminal 1 - Server
npm run start:server

# Terminal 2 - Client
npm run start:client
```

6. **Access the application**

- Frontend: http://localhost:5173 (Vite default)
- Backend API: http://localhost:5000

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected API routes with middleware
- Protected frontend routes with PrivateRoute
- CORS configuration
- Input validation
