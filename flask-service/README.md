# Facial Recognition Service (Flask)

This is a Python Flask service that provides facial recognition and verification capabilities for the Automated Fees Management System.

## Features

- **Face Registration**: Encode and store student face data
- **Face Verification**: Verify student identity through facial recognition
- **Mock Mode**: Fallback to database-based authentication if service is unavailable

## Prerequisites

- Python 3.8+
- pip or poetry
- libsm6 library (for OpenCV on Linux systems)

### Linux/Ubuntu Dependencies

```bash
sudo apt-get install libsm6 libxext6 libxrender-dev
```

## Installation

1. Create a virtual environment:

```bash
cd flask-service
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

## Running the Service

```bash
python app.py
```

The service will start on `http://localhost:5000` by default.

## Configuration

Set the following environment variables (optional):

- `FLASK_ENV=development` - Set to development or production
- `FLASK_DEBUG=True` - Enable Flask debug mode
- `FLASK_SERVICE_URL` - URL of this service (used by Express backend)

## API Endpoints

### Health Check
```
GET /health
```

### Register Face
```
POST /api/facial-recognition/register
```

**Request Body:**
```json
{
  "image": "base64_encoded_image",
  "student_id": "mongodb_student_id"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Face registered successfully",
  "student_id": "mongodb_student_id"
}
```

### Verify Face
```
POST /api/facial-recognition/verify
```

**Request Body:**
```json
{
  "image": "base64_encoded_image"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Face verified successfully",
  "student_id": "mongodb_student_id"
}
```

### Statistics
```
GET /api/facial-recognition/stats
```

**Response:**
```json
{
  "total_registered": 5,
  "registered_students": ["student_id_1", "student_id_2", ...]
}
```

## How It Works

1. **Registration**: When a student registers, their face image is:
   - Converted from base64 to an image format
   - Processed by face_recognition library to generate face encoding
   - Stored in `face_encodings.pkl` file (in production, use database)

2. **Verification**: During login:
   - Student submits their Challan Number
   - Camera captures their face
   - Image is converted to base64 and sent to Flask service
   - Flask service compares the face encoding against stored encodings
   - Returns student ID if match is found (distance < 0.6)

3. **Fallback Mode**: If Flask service is not available:
   - Express backend falls back to simple Challan Number matching
   - No facial recognition, but system still functions

## Performance Considerations

- Face encoding takes 1-2 seconds per image
- Verification is fast (< 100ms per comparison)
- Suitable for small to medium deployments (up to ~1000 students)
- For larger deployments, consider:
  - Using PostgreSQL/MongoDB for storing encodings
  - Implementing vector similarity search (e.g., FAISS)
  - Deploying on GPU-enabled hardware

## Troubleshooting

### No faces detected
- Ensure image quality is good
- Face should be clear and well-lit
- Try uploading a different photo

### Verification fails
- Check if face encoding was properly registered
- Ensure lighting conditions are similar to registration
- Try registering with a new photo

### Service won't start
- Check if port 5000 is already in use
- Ensure all dependencies are installed: `pip install -r requirements.txt`
- Check Python version: `python --version` (should be 3.8+)

## Security Notes

- Face encodings are NOT the original images - they cannot be reversed
- In production, encrypt the `face_encodings.pkl` file
- Implement rate limiting on verification endpoint
- Add authentication to registration endpoint
- Use HTTPS in production

## Future Enhancements

- Database storage of face encodings
- Vector similarity search for faster verification
- Liveness detection to prevent spoofing
- Multi-face support per student
- Performance metrics and logging
- Docker deployment
