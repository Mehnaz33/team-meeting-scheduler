# Team Meeting Scheduler - MERN Stack Application

A full-stack web application for managing team meetings with authentication and role-based access control. Built with React, Node.js, Express, and MongoDB.

## 🎯 Overview

The Team Meeting Scheduler application allows teams to easily schedule, reschedule, and cancel meetings. Admins have full control over meeting management, while members can view all meetings in real time.

## ✨ Key Features

- **User Authentication**: JWT-based secure login/signup system
- **Role-Based Access Control**: Different permissions for admin and member users
- **Meeting Management**: Create, read, update, and delete meetings (admin only)
- **Real-Time Meeting View**: All users can view upcoming meetings
- **Responsive UI**: Mobile-friendly design using Tailwind CSS
- **Toast Notifications**: User-friendly feedback for all actions
- **Meeting Status Tracking**: Track meeting status (Scheduled, Rescheduled, Cancelled)
- **Participant Management**: Assign multiple participants to meetings

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **CORS**: Cross-Origin Resource Sharing enabled

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Notifications**: React Toastify
- **Date Handling**: date-fns

## 📁 Project Structure

```
team-meeting-scheduler/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Meeting.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── meetings.js
│   ├── middleware/
│   │   └── auth.js
│   ├── config/
│   │   └── db.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── MeetingForm.jsx
│   │   │   ├── MeetingList.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── dateUtils.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── vite-env.d.ts
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB running locally on port 27017

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   Edit `backend/.env`:
   ```env
   MONGODB_URI=mongodb://localhost:27017/team-meeting-scheduler
   JWT_SECRET=your_super_secret_jwt_key_change_in_production
   PORT=5000
   ```

5. **Start the backend server**
   ```bash
   npm run dev
   # or
   npm start
   ```
   Server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file**
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Application will run on `http://localhost:3000`

## 📖 Usage Guide

### Demo Accounts

The backend is pre-configured with demo accounts for testing:

**Admin Account:**
- Email: `admin@example.com`
- Password: `123456`
- Role: Admin (can create, edit, delete meetings)

**Member Account:**
- Email: `member@example.com`
- Password: `123456`
- Role: Member (can only view meetings)

### User Registration

1. Click on "Sign Up" on the login page
2. Enter your name, email, and password
3. Confirm your password
4. Click "Sign Up" button
5. You'll be registered as a member by default

### Creating Meetings (Admin Only)

1. Log in as an admin user
2. Click "+ New Meeting" button on the dashboard
3. Fill in:
   - Meeting Title
   - Date
   - Time
   - Participants (comma-separated email addresses)
   - Description (optional)
4. Click "Create Meeting"

### Editing Meetings (Admin Only)

1. Click "Edit" on any meeting card
2. Update the details
3. Click "Update Meeting"

### Deleting Meetings (Admin Only)

1. Click "Delete" on any meeting card
2. Confirm the deletion

### Viewing Meetings (All Users)

- All authenticated users can see all meetings
- Meetings are organized by:
  - **Upcoming Meetings**: Future scheduled meetings
  - **Past Meetings**: Meetings that have already occurred
  - **Cancelled Meetings**: Cancelled meetings

## 🔐 Authentication & Authorization

### JWT Token Flow

1. User registers/logs in
2. Backend creates JWT token with user ID and role
3. Token is stored in localStorage on the frontend
4. Token is sent with every API request in Authorization header
5. Backend verifies token before processing requests

### Role-Based Access Control

**Admin Permissions:**
- Create meetings
- Edit meetings
- Delete meetings
- View all meetings

**Member Permissions:**
- View meetings only

## 📡 API Documentation

### Authentication Routes

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "member" (optional, defaults to "member")
}

Response:
{
  "message": "User registered successfully",
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member"
  }
}
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response:
{
  "message": "Login successful",
  "token": "eyJhbGc...",
  "user": {
    "id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member"
  }
}
```

### Meeting Routes

#### Get All Meetings
```
GET /api/meetings
Authorization: Bearer {token}

Response:
{
  "message": "Meetings retrieved successfully",
  "meetings": [...]
}
```

#### Create Meeting (Admin Only)
```
POST /api/meetings
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Q4 Planning",
  "date": "2024-12-15",
  "time": "10:30",
  "participants": ["john@example.com", "jane@example.com"],
  "description": "Quarterly planning meeting"
}

Response:
{
  "message": "Meeting created successfully",
  "meeting": {...}
}
```

#### Update Meeting (Admin Only)
```
PUT /api/meetings/{id}
Authorization: Bearer {token}
Content-Type: application/json

{
  "title": "Updated Title",
  "date": "2024-12-16",
  "time": "14:00",
  "participants": ["john@example.com"],
  "description": "Updated description",
  "status": "Rescheduled"
}

Response:
{
  "message": "Meeting updated successfully",
  "meeting": {...}
}
```

#### Delete Meeting (Admin Only)
```
DELETE /api/meetings/{id}
Authorization: Bearer {token}

Response:
{
  "message": "Meeting deleted successfully",
  "meeting": {...}
}
```

## 🗄️ Database Schemas

### User Schema
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  role: String (enum: ["admin", "member"], default: "member"),
  timestamps: { createdAt, updatedAt }
}
```

### Meeting Schema
```javascript
{
  title: String (required),
  date: Date (required),
  time: String (required, HH:MM format),
  participants: [String] (required),
  description: String,
  status: String (enum: ["Scheduled", "Rescheduled", "Cancelled"], default: "Scheduled"),
  createdBy: ObjectId (reference to User),
  timestamps: { createdAt, updatedAt }
}
```

## 🔧 Development Commands

### Backend Commands
```bash
# Start development server with auto-reload
npm run dev

# Start production server
npm start
```

### Frontend Commands
```bash
# Start development server
npm run dev

# Build for production
npm build

# Preview production build
npm preview
```

## 🚀 Deployment

### Backend Deployment (Heroku/Render)

1. Push code to GitHub
2. Connect repository to Heroku/Render
3. Set environment variables:
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Your secret key
   - `PORT`: 5000 (or your preferred port)
4. Deploy

### Frontend Deployment (Netlify/Vercel)

1. Build the frontend: `npm run build`
2. Deploy `dist` folder to Netlify/Vercel
3. Set environment variable: `VITE_API_URL` to your backend URL

## 📝 Example .env Files

### backend/.env
```
MONGODB_URI=mongodb://localhost:27017/team-meeting-scheduler
JWT_SECRET=your_jwt_secret_key_change_in_production
PORT=5000
NODE_ENV=development
```

### frontend/.env
```
VITE_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally
- Check MongoDB URI in `.env` file
- Verify MongoDB is listening on port 27017

### CORS Error
- Ensure backend and frontend are running on correct ports
- Check CORS configuration in `server.js`

### Token Expired Error
- Clear localStorage in browser DevTools
- Log in again to get a new token

### Port Already in Use
- Change port in `.env` or kill process using the port
- Backend: PORT environment variable
- Frontend: Check `vite.config.js`

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)

## 📞 Support

For issues or questions, please create an issue in the repository or contact the development team.

---

**Built with ❤️ for Team Collaboration**
