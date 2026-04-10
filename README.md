# Study Learning Platform - MERN Stack

A full-stack learning platform built with MongoDB, Express.js, React.js, and Node.js (MERN stack).

## Project Structure

```
study-platform/
├── server/                 # Node.js + Express Backend
│   ├── config/
│   │   └── database.js     # MongoDB connection
│   ├── controllers/        # Business logic
│   │   ├── authController.js
│   │   ├── courseController.js
│   │   └── enrollmentController.js
│   ├── middleware/
│   │   └── auth.js         # JWT authentication middleware
│   ├── models/             # MongoDB schemas
│   │   ├── User.js
│   │   ├── Course.js
│   │   └── Enrollment.js
│   ├── routes/             # API endpoints
│   │   ├── authRoutes.js
│   │   ├── courseRoutes.js
│   │   └── enrollmentRoutes.js
│   ├── .env                # Environment variables
│   ├── server.js           # Main server file
│   └── package.json
│
└── client/                 # React.js Frontend
    ├── public/
    │   ├── index.html
    │   └── manifest.json
    ├── src/
    │   ├── api/
    │   │   └── index.js    # API client with axios
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Signup.js
    │   │   ├── AdminLogin.js
    │   │   ├── UserDashboard.js
    │   │   └── AdminDashboard.js
    │   ├── styles/
    │   │   ├── Navbar.css
    │   │   ├── Auth.css
    │   │   ├── Home.css
    │   │   └── Dashboard.css
    │   ├── utils/
    │   │   └── auth.js     # Auth utility functions
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── .gitignore
    ├── package.json
    └── README.md
```

## Features

### 🔐 Authentication
- **User Registration & Login**: Create account with name, email, and password
- **Admin Login**: Hardcoded credentials (username: admin, password: admin@123)
- **JWT Token-based Authentication**: Secure API endpoints with JWT tokens
- **Password Hashing**: Passwords are hashed using bcryptjs

### 👤 User Features
- View all available courses
- Enroll in multiple courses
- View enrolled courses
- Unenroll from courses
- User-friendly dashboard

### 🛠️ Admin Features
- Add new courses with name, description, and price
- View all courses
- Edit courses
- Delete courses
- View all user enrollments with user details
- Enrollment analytics

### 🌐 Backend (Node.js + Express)

#### Models
- **User Model**: Stores user information and enrolled courses
- **Course Model**: Stores course details
- **Enrollment Model**: Tracks user-course relationships

#### API Endpoints

**Authentication**
```
POST   /api/auth/signup          - User registration
POST   /api/auth/login           - User login
POST   /api/auth/admin-login     - Admin login
GET    /api/auth/me              - Get current user (Protected)
```

**Courses**
```
GET    /api/courses              - Get all courses
GET    /api/courses/:id          - Get single course
POST   /api/courses              - Create course (Admin only)
PUT    /api/courses/:id          - Update course (Admin only)
DELETE /api/courses/:id          - Delete course (Admin only)
GET    /api/courses/:id/enrollments - Get course enrollments (Admin only)
```

**Enrollments**
```
POST   /api/enrollments          - Enroll in course (User)
GET    /api/enrollments/user/my-enrollments - Get user enrollments
GET    /api/enrollments          - Get all enrollments (Admin only)
DELETE /api/enrollments/:courseId - Unenroll from course
```

### ⚛️ Frontend (React.js)

#### Pages
- **Home**: Landing page with features and navigation
- **Login**: User login page
- **Signup**: User registration page
- **Admin Login**: Admin login (accessible via `/admin-login`)
- **User Dashboard**: View and manage course enrollments
- **Admin Dashboard**: Manage courses and view enrollments

#### Features
- React Router for navigation
- Axios for API calls
- JWT token management
- Protected routes
- Loading and error states
- Responsive design with CSS

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Account (for cloud database)

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (already provided, update if needed):
```env
PORT=5000
MONGODB_URI=mongodb+srv://reksitrajan01:8n4SHiaJfCZRrimg@cluster0.mperr.mongodb.net/tnsmp?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_change_in_production_12345
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin@123
```

4. Start the server:
```bash
npm start
# For development with hot reload:
npm run dev
```

Server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## How to Use

### User Flow

1. **Signup**: 
   - Visit `http://localhost:3000/signup`
   - Fill in name, email, and password
   - Submit to create account

2. **Login**:
   - Visit `http://localhost:3000/login`
   - Enter email and password
   - Access user dashboard

3. **Dashboard**:
   - View all available courses
   - Click "Enroll Now" to enroll in a course
   - View your enrolled courses in "My Courses" tab
   - Click "Unenroll" to unenroll from a course

### Admin Flow

1. **Admin Login**:
   - Visit `http://localhost:3000/admin-login`
   - Username: `admin`
   - Password: `admin@123`
   - Access admin dashboard

2. **Manage Courses**:
   - Add new courses with name, description, and price
   - Edit existing courses
   - Delete courses

3. **View Enrollments**:
   - Switch to "View Enrollments" tab
   - See all user enrollments with user details and dates

## API Request Examples

### User Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### User Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Admin Login
```bash
curl -X POST http://localhost:5000/api/auth/admin-login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin@123"
  }'
```

### Get All Courses
```bash
curl http://localhost:5000/api/courses
```

### Create Course (Admin)
```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "React Basics",
    "description": "Learn React from scratch",
    "price": 49.99
  }'
```

### Enroll in Course
```bash
curl -X POST http://localhost:5000/api/enrollments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "courseId": "COURSE_ID"
  }'
```

### Get User Enrollments
```bash
curl http://localhost:5000/api/enrollments/user/my-enrollments \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Technologies Used

### Backend
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB ODM
- **JWT**: Token-based authentication
- **bcryptjs**: Password hashing
- **express-validator**: Input validation
- **cors**: Cross-origin resource sharing

### Frontend
- **React.js**: UI library
- **React Router**: Client-side routing
- **Axios**: HTTP client
- **CSS3**: Styling

## Environment Variables

### Server (.env)
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin@123
```

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT-based authentication
- ✅ Protected API endpoints (middleware)
- ✅ Input validation (backend & frontend)
- ✅ CORS enabled
- ✅ Secure token storage in localStorage
- ✅ Role-based access control (User vs Admin)

## Error Handling

- Comprehensive error messages
- Validation errors displayed to users
- Try-catch blocks in all controllers
- Loading states during API calls
- Error boundaries in React

## Future Enhancements

- Add course ratings and reviews
- Implement course progress tracking
- Add course search and filtering
- Implement payment integration
- Add email verification
- Add password reset functionality
- Add user profile management
- Implement course certificates
- Add discussion forums
- Mobile app version

## Troubleshooting

### Port 5000 already in use
```bash
# Change PORT in .env file
PORT=5001
```

### MongoDB connection error
- Check your MONGODB_URI in .env
- Ensure MongoDB cluster is running
- Check network access in MongoDB Atlas

### CORS errors
- Ensure frontend and backend are running on correct ports
- Check CORS configuration in server.js

### Token not working
- Clear localStorage and login again
- Check JWT_SECRET in .env
- Verify token expiration time

## License

MIT License - Feel free to use this project for learning and development.

## Support

For issues and questions, please refer to the error messages in the console and browser developer tools.

---

Happy Learning! 📚
