# React Website with Authentication

A full-stack React website with MongoDB, Express, JWT authentication, and protected routes.

## Project Structure

```
├── frontend/                      # React frontend
│   ├── src/
│   │   ├── components/            # React components
│   │   │   ├── Header.js
│   │   │   ├── Hero.js
│   │   │   ├── About.js
│   │   │   └── Footer.js
│   │   ├── pages/                 # Page components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   └── Dashboard.js
│   │   ├── context/               # Context API
│   │   │   └── AuthContext.js
│   │   ├── styles/                # CSS files
│   │   ├── App.js                 # Main app with routing
│   │   └── index.js               # Entry point
│   └── package.json
│
└── backend/                       # Express backend
    ├── models/                    # MongoDB models
    │   └── User.js
    ├── routes/                    # API routes
    │   └── auth.js
    ├── middleware/                # Custom middleware
    │   └── auth.js
    ├── server.js                  # Main server file
    ├── package.json
    └── .env                       # Environment variables
```

## Features

✅ User Registration & Login
✅ JWT Authentication
✅ Protected Routes
✅ Responsive Design
✅ MongoDB Integration
✅ Express Backend API
✅ Context API for State Management

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas connection)
- npm or yarn

## Backend Setup

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your MongoDB URI:
```
MONGODB_URI=mongodb://localhost:27017/website
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

## Frontend Setup

1. Install dependencies in the root directory:
```bash
npm install
```

2. Start the React development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication Routes

- **POST** `/api/auth/register` - Register a new user
  - Body: `{ name, email, password }`
  
- **POST** `/api/auth/login` - Login user
  - Body: `{ email, password }`
  
- **GET** `/api/auth/me` - Get current user (requires token)
  - Header: `Authorization: Bearer <token>`
  
- **POST** `/api/auth/logout` - Logout user

## How to Use

1. **Homepage**: Visit the home page to see the website content
2. **Sign Up**: Click "Sign Up" to create a new account
3. **Login**: Use your email and password to login
4. **Dashboard**: After login, access your dashboard
5. **Logout**: Click logout to exit

## Security Features

- Passwords are hashed using bcryptjs
- JWT tokens for secure authentication
- Protected routes that require authentication
- Token stored in localStorage
- CORS enabled for frontend-backend communication

## Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

## Dependencies

### Frontend
- react
- react-dom
- react-router-dom

### Backend
- express
- mongoose
- bcryptjs
- jsonwebtoken
- cors
- dotenv

## Notes

- Change the JWT_SECRET in production
- Use MongoDB Atlas for production databases
- Update API_URL in AuthContext.js if backend runs on different port
- Ensure MongoDB is running before starting the backend

Enjoy building! 🚀
