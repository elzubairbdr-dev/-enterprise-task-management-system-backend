Task Management System — Backend

A REST API for managing projects and tasks, with JWT authentication and role-based access control.

Tech Stack

• Node.js, Express 5
• MongoDB with Mongoose
• JWT, bcrypt
• Joi (validation on auth routes)
• Helmet, CORS, express-rate-limit, Morgan

Features

• User registration and login
• Roles: admin, manager, member
• Project management (name, description, owner, members)
• Task management with status, priority, due date and assignee
• Rate limiting: 100 requests per 15 minutes per IP

Getting Started

Requires Node.js 20.19+ and a MongoDB instance with TLS enabled (for example, MongoDB Atlas).

git clone https://github.com/elzubairbdr-dev/-enterprise-task-management-system-backend.git
cd -- -enterprise-task-management-system-backend
npm install
npm run dev

Create a .env file in the project root:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=1d

API Endpoints

All /api/project and /api/task routes require Authorization: Bearer <token>.

Method	Endpoint	Access
POST	/api/auth/register	Public
POST	/api/auth/login	Public
GET	/api/project	Authenticated
GET	/api/project/:id	Authenticated
POST	/api/project	Admin
PUT	/api/project/:id	Admin
DELETE	/api/project/:id	Admin
GET	/api/task	Authenticated
POST	/api/task	Admin, Manager
PUT	/api/task/:id	Admin, Manager
DELETE	/api/task/:id	Admin, Manager

Project Structure

src/
  config/        Database connection
  middlewares/   Auth, validation, error handling
  modules/       auth, users, projects, tasks
  utils/         Hashing, tokens, response helpers

Author

Elzubair Bader Dirar Mahgoub — GitHub · LinkedIn
