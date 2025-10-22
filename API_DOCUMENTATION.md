# Fees Management System - API Documentation

Complete API reference for the Automated Fees Management System.

## Base URL

```
Development: http://localhost:8080
Production: https://your-domain.com
```

## Authentication

Currently, the API is open (no authentication required). In production, implement:
- JWT tokens
- Session management
- Role-based access control (Admin vs Student)

## Response Format

All responses follow a standard format:

### Success Response
```json
{
  "message": "Success message",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "message": "Error description",
  "error": "error_code"
}
```

---

## Student Endpoints

### List All Students
```http
GET /api/students
```

**Response:**
```json
{
  "message": "Students retrieved successfully",
  "students": [
    {
      "_id": "mongodb_id",
      "rollNumber": "NIDA-11-7",
      "name": "Ahmed Hassan",
      "email": "ahmed@example.com",
      "phone": "03001234567",
      "department": "Engineering",
      "semester": 4,
      "status": "Active",
      "enrollmentDate": "2023-01-15"
    }
  ]
}
```

---

### Get Student by ID
```http
GET /api/students/:id
```

**Parameters:**
- `id` (string, required) - MongoDB ObjectId

**Response:**
```json
{
  "message": "Student retrieved successfully",
  "data": {
    "_id": "mongodb_id",
    "rollNumber": "NIDA-11-7",
    "name": "Ahmed Hassan",
    "email": "ahmed@example.com",
    "phone": "03001234567",
    "department": "Engineering",
    "semester": 4,
    "status": "Active",
    "enrollmentDate": "2023-01-15"
  }
}
```

---

### Create Student
```http
POST /api/students
Content-Type: application/json

{
  "name": "Ali Mohammed",
  "rollNumber": "NIDA-12-5",
  "email": "ali@example.com",
  "phone": "03009876543",
  "department": "Business",
  "semester": 3
}
```

**Response:**
```json
{
  "message": "Student created successfully",
  "data": {
    "_id": "new_id",
    "name": "Ali Mohammed",
    "rollNumber": "NIDA-12-5",
    "email": "ali@example.com",
    "phone": "03009876543",
    "department": "Business",
    "semester": 3,
    "status": "Active",
    "enrollmentDate": "2024-01-15"
  }
}
```

---

### Update Student
```http
PUT /api/students/:id
Content-Type: application/json

{
  "semester": 4,
  "status": "Inactive"
}
```

**Response:** Updated student object

---

### Delete Student
```http
DELETE /api/students/:id
```

**Response:**
```json
{
  "message": "Student deleted successfully"
}
```

---

## Fee Endpoints

### List All Fees
```http
GET /api/fees
```

**Response:**
```json
{
  "message": "Fees retrieved successfully",
  "fees": [
    {
      "_id": "fee_id",
      "semester": "Fall 2024",
      "tuitionFee": 8000,
      "hostelFee": 2000,
      "transportFee": 500,
      "totalFee": 10500
    }
  ]
}
```

---

### Get Fee by Semester
```http
GET /api/fees/semester/Fall2024
```

**Response:** Single fee object

---

### Create Fee Structure
```http
POST /api/fees
Content-Type: application/json

{
  "semester": "Spring 2024",
  "tuitionFee": 8000,
  "hostelFee": 2000,
  "transportFee": 500
}
```

**Response:** Created fee object

---

### Update Fee
```http
PUT /api/fees/:id
Content-Type: application/json

{
  "tuitionFee": 9000,
  "hostelFee": 2200,
  "transportFee": 600
}
```

**Response:** Updated fee object

---

### Delete Fee
```http
DELETE /api/fees/:id
```

---

## Payment Endpoints

### List All Payments
```http
GET /api/payments
```

**Response:**
```json
{
  "message": "Payments retrieved successfully",
  "payments": [
    {
      "_id": "payment_id",
      "studentId": "student_id",
      "studentName": "Ahmed Hassan",
      "amount": 10500,
      "paymentMethod": "JazzCash",
      "status": "Paid",
      "transactionId": "TXN-123456",
      "date": "2024-01-15"
    }
  ]
}
```

---

### Get Student Payments
```http
GET /api/payments/student/:studentId
```

**Response:** Array of payments for the student

---

### Create Payment
```http
POST /api/payments
Content-Type: application/json

{
  "studentId": "student_id",
  "amount": 10500,
  "paymentMethod": "JazzCash",
  "transactionId": "optional_txn_id"
}
```

**Response:** Created payment object

---

### Update Payment Status
```http
PUT /api/payments/:id
Content-Type: application/json

{
  "status": "Paid"
}
```

**Response:** Updated payment object

---

### Delete Payment
```http
DELETE /api/payments/:id
```

---

## Analytics Endpoints

### Get Dashboard Statistics
```http
GET /api/analytics/dashboard
```

**Response:**
```json
{
  "message": "Dashboard statistics retrieved successfully",
  "stats": {
    "totalStudents": 1250,
    "feesCollected": 5450000,
    "pendingPayments": 1230000,
    "currentSemesterRevenue": 1310000,
    "monthlyData": [
      {
        "month": "Jan",
        "collected": 45000,
        "pending": 12000
      }
    ],
    "departmentData": [
      {
        "department": "Engineering",
        "revenue": 185000
      }
    ]
  }
}
```

---

## Facial Recognition Endpoints

### Register Student Face
```http
POST /api/facial-recognition/register
Content-Type: application/json

{
  "studentId": "student_id",
  "faceImage": "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Face registered successfully",
  "student_id": "student_id"
}
```

---

### Verify Student Face
```http
POST /api/facial-recognition/verify
Content-Type: application/json

{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Facial verification successful",
  "studentId": "student_id",
  "student": { /* student object */ }
}
```

---

### Get Service Status
```http
GET /api/facial-recognition/status
```

**Response:**
```json
{
  "status": "connected",
  "service": "Flask Facial Recognition",
  "details": {
    "status": "healthy",
    "service": "facial-recognition"
  }
}
```

---

## Payment Gateway Endpoints

### Process Payment
```http
POST /api/payments/gateway
Content-Type: application/json

{
  "studentId": "student_id",
  "amount": 10500,
  "paymentMethod": "JazzCash"
}
```

**Payment Methods:**
- `JazzCash`
- `Easypaisa`
- `Bank Transfer`
- `Credit Card`

**Response:**
```json
{
  "success": true,
  "message": "Payment of ₹10500 processed successfully via JazzCash",
  "transactionId": "JC-1704067200000-abc123"
}
```

---

### Check Payment Status
```http
GET /api/payments/gateway/status/:transactionId
```

**Response:**
```json
{
  "success": true,
  "transactionId": "JC-1704067200000-abc123",
  "status": "Paid",
  "message": "Transaction JC-1704067200000-abc123 status: Paid"
}
```

---

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| 400 | Bad Request | Missing or invalid parameters |
| 401 | Unauthorized | Face verification failed |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Internal server error |

---

## Rate Limiting

Currently not implemented. In production, implement rate limiting:
- 100 requests per minute per IP
- 10 registration requests per hour
- 50 payment requests per hour

---

## CORS

CORS is enabled for all origins. In production, restrict to:
```
Allowed Origins: https://your-domain.com
Allowed Methods: GET, POST, PUT, DELETE
Allowed Headers: Content-Type
```

---

## Testing with cURL

### Create a student
```bash
curl -X POST http://localhost:8080/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Student",
    "rollNumber": "TEST-01-1",
    "email": "test@example.com",
    "phone": "03001234567",
    "department": "Engineering",
    "semester": 1
  }'
```

### Get all students
```bash
curl http://localhost:8080/api/students
```

### Get dashboard stats
```bash
curl http://localhost:8080/api/analytics/dashboard
```

---

## SDK Usage

### JavaScript/TypeScript

```typescript
import { Student, Payment, StudentResponse } from '@shared/api';

// Get all students
const response: StudentResponse = await fetch('/api/students').then(r => r.json());
const students: Student[] = response.students || [];

// Create payment
const paymentResponse = await fetch('/api/payments', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    studentId: 'student_id',
    amount: 10500,
    paymentMethod: 'JazzCash'
  })
});
```

---

## API Changelog

### v1.0.0 (Current)
- Initial release
- Student management
- Fee management
- Payment tracking
- Facial recognition
- Mock payment gateway
- Dashboard analytics

---

## Support

For API issues:
1. Check this documentation
2. Review error messages
3. Check server logs
4. Contact support team
