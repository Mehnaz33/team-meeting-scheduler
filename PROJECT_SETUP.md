# Automated Fees Management System - Complete Setup Guide

A production-ready full-stack application for managing student fees with AI-powered facial recognition.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend (Vite)                    │
│  • Admin Dashboard    • Student Portal                      │
│  • TailwindCSS        • Real-time Updates                   │
└──────────────────┬────────────────────────────────────────┘
                   │
                   ▼
┌─���───────────────────────────────────────────────────────────┐
│           Express.js Backend (Node.js)                      │
│  • REST API          • Authentication                       │
│  • Payment Gateway   • Database Integration                 │
│  • Facial Recognition Proxy                                 │
└──────────────────┬────────────────────────────────────────┘
                   │
    ┌──────────────┴──────────────┐
    ▼                             ▼
┌──────────────┐        ┌──────────────────────┐
│  MongoDB     │        │  Flask Service       │
│  Database    │        │  (Facial Recognition)│
│              │        │  • Face Registration │
│  • Students  │        │  • Face Verification │
│  • Fees      │        │  • OpenCV + face_rec │
│  • Payments  │        │                      │
└───────────���──┘        └──────────────────────┘
```

## 📋 Prerequisites

### Required Software

- **Node.js**: v18+ (with pnpm package manager)
- **Python**: 3.8+ (for Flask service)
- **MongoDB**: Local or Atlas connection string
- **Git**: For version control

### System Requirements

- **RAM**: Minimum 4GB
- **Disk Space**: 2GB (includes all dependencies)
- **OS**: Linux, macOS, or Windows

### Linux/Ubuntu Additional Dependencies

```bash
sudo apt-get update
sudo apt-get install -y python3-dev libsm6 libxext6 libxrender-dev
```

## 🚀 Quick Start

### 1. Frontend & Backend Setup

```bash
# Install dependencies
pnpm install

# Start the development server (frontend + backend together)
pnpm run dev
```

The application will be available at `http://localhost:8080`

### 2. Flask Facial Recognition Service (Optional but Recommended)

In a new terminal:

```bash
# Navigate to Flask service directory
cd flask-service

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start Flask service
python app.py
```

Flask service will run at `http://localhost:5000`

### 3. Configure MongoDB

#### Option A: Local MongoDB

```bash
# Install MongoDB (if not already installed)
# On macOS with Homebrew:
brew install mongodb-community
brew services start mongodb-community

# On Ubuntu:
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

The backend will automatically connect to `mongodb://localhost:27017/fees-management`

#### Option B: MongoDB Atlas (Cloud)

1. Create an account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Copy the connection string
4. Set environment variable:

```bash
export MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/fees-management"
```

### 4. Verify Setup

Visit in your browser:
- Frontend: `http://localhost:8080`
- Flask Health: `http://localhost:5000/health`

## 🎯 Default Admin Credentials

The admin dashboard is available at the home page. Initial data is populated with mock data.

## 📱 Key Features

### Admin Dashboard
- ✅ Dashboard with summary cards and charts
- ✅ Manage students (create, read, update, delete)
- ✅ Manage fees structure
- ✅ Track payments
- ✅ View analytics and reports

### Student Portal
- ✅ Registration with facial recognition
- ✅ Login with Challan Number + facial verification
- ✅ View fees and payment history
- ✅ Online payment (mock gateway)
- ✅ Download receipts
- ✅ Profile management

### Payment Processing
- ✅ Mock JazzCash integration
- ✅ Mock Easypaisa integration
- ✅ Bank Transfer simulation
- ✅ Credit Card processing
- ✅ PDF receipt generation

### Facial Recognition
- ✅ Face registration during signup
- ✅ Face verification during login
- ✅ Fallback to Challan Number authentication
- ✅ Real-time face detection via webcam

## 🛠️ Development Commands

```bash
# Start development server
pnpm run dev

# Build for production
pnpm run build

# Start production server
pnpm run start

# Run tests
pnpm run test

# Type checking
pnpm run typecheck

# Format code
pnpm run format.fix
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/fees-management

# Flask Service
FLASK_SERVICE_URL=http://localhost:5000

# Server
PORT=8080
NODE_ENV=development
PING_MESSAGE=pong

# Payment Gateway (when using real services)
JAZZCASH_API_KEY=your_key_here
EASYPAISA_API_KEY=your_key_here
```

## 📊 API Endpoints

### Students
- `GET /api/students` - List all students
- `GET /api/students/:id` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Fees
- `GET /api/fees` - List all fees
- `GET /api/fees/:id` - Get fee by ID
- `GET /api/fees/semester/:semester` - Get fee by semester
- `POST /api/fees` - Create new fee structure
- `PUT /api/fees/:id` - Update fee
- `DELETE /api/fees/:id` - Delete fee

### Payments
- `GET /api/payments` - List all payments
- `GET /api/payments/:id` - Get payment by ID
- `GET /api/payments/student/:studentId` - Get student's payments
- `POST /api/payments` - Create payment record
- `PUT /api/payments/:id` - Update payment status
- `DELETE /api/payments/:id` - Delete payment

### Facial Recognition
- `POST /api/facial-recognition/register` - Register student's face
- `POST /api/facial-recognition/verify` - Verify student's face
- `GET /api/facial-recognition/status` - Check service status

### Payment Gateway
- `POST /api/payments/gateway` - Process payment
- `GET /api/payments/gateway/status/:transactionId` - Check payment status

## 📁 Project Structure

```
├── client/                 # React SPA frontend
│   ├── components/         # Reusable UI components
│   ├── pages/             # Route pages
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utilities
│   └── App.tsx            # Main app component
├── server/                 # Express backend
│   ├── routes/            # API route handlers
│   ├── db.ts              # MongoDB connection
│   └── index.ts           # Server setup
├── shared/                 # Shared types
│   └── api.ts             # API interfaces
├── flask-service/          # Python facial recognition
│   ├── app.py             # Flask app
│   └── requirements.txt    # Python dependencies
└── public/                 # Static assets
```

## 🧪 Testing

### Test Admin Features
1. Go to `http://localhost:8080`
2. View the admin dashboard with mock data
3. Try adding/editing students, fees, payments

### Test Student Features
1. Navigate to `/student-register`
2. Fill in registration form
3. Upload a face photo (or any image for testing)
4. Go to `/student-login`
5. Enter Challan Number (from registration)
6. Click "Open Camera" and capture image
7. View student dashboard with payment options

### Test Payments
1. From student dashboard, click "Pay Fees"
2. Select semester and payment method
3. Click "Proceed to Payment"
4. Mock gateway will process (with 90-98% success rate)

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: Cannot connect to MongoDB
```
**Solution:**
- Ensure MongoDB is running: `mongosh` or `mongo`
- Check connection string in `.env`
- Verify network connectivity for MongoDB Atlas

### Flask Service Not Available
```
Error: Cannot connect to Flask service
```
**Solution:**
- Start Flask service: `cd flask-service && python app.py`
- Check port 5000 is not in use
- Verify Python dependencies: `pip install -r requirements.txt`

### Face Recognition Failed
```
Error: No faces detected in image
```
**Solution:**
- Ensure good lighting and image quality
- Face should be clear and not covered
- Try with a different photo
- Use fallback Challan Number authentication

### Port Already in Use
```
Error: Port 8080 (or 5000) already in use
```
**Solution:**
- Find process: `lsof -i :8080`
- Kill process: `kill -9 <PID>`
- Or change port in DevServerControl

## 📈 Production Deployment

### Using Netlify
1. Connect repository to Netlify
2. Set build command: `pnpm run build`
3. Set publish directory: `dist`
4. Deploy!

### Using Vercel
1. Connect repository to Vercel
2. Vercel will auto-detect configuration
3. Deploy!

### Docker Deployment
Create a `Dockerfile` and `docker-compose.yml` for containerized deployment (coming soon).

## 🔐 Security Considerations

1. **Never commit `.env` file**
2. **Use HTTPS in production**
3. **Implement rate limiting** on API endpoints
4. **Validate all user inputs** server-side
5. **Encrypt sensitive data** at rest
6. **Use secure payment gateways** in production
7. **Implement CORS properly** for your domain
8. **Hash passwords** if implementing custom auth

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Flask Documentation](https://flask.palletsprojects.com/)
- [TailwindCSS Documentation](https://tailwindcss.com/)
- [face_recognition Library](https://github.com/ageitgey/face_recognition)

## 💬 Support

For issues or questions:
1. Check the troubleshooting section
2. Review API documentation
3. Check Flask service README
4. Create an issue on GitHub

## 📝 License

This project is provided as-is for educational purposes.

## 🎓 Educational Notes

This system demonstrates:
- Full-stack web development (React + Express)
- Database design and relationships
- RESTful API architecture
- Machine learning integration (facial recognition)
- Payment gateway integration
- Modern frontend frameworks
- Backend server management
- Python-Node.js integration

Happy coding! 🚀
