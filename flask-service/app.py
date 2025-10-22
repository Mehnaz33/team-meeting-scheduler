import os
import base64
import cv2
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
import face_recognition
from io import BytesIO
from PIL import Image
import pickle
import logging

app = Flask(__name__)
CORS(app)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# In-memory storage for face encodings (in production, use database)
FACE_ENCODINGS_FILE = "face_encodings.pkl"
face_encodings_db = {}

def load_face_encodings():
    """Load face encodings from file"""
    global face_encodings_db
    if os.path.exists(FACE_ENCODINGS_FILE):
        try:
            with open(FACE_ENCODINGS_FILE, 'rb') as f:
                face_encodings_db = pickle.load(f)
                logger.info(f"Loaded {len(face_encodings_db)} face encodings")
        except Exception as e:
            logger.error(f"Error loading face encodings: {e}")
            face_encodings_db = {}

def save_face_encodings():
    """Save face encodings to file"""
    try:
        with open(FACE_ENCODINGS_FILE, 'wb') as f:
            pickle.dump(face_encodings_db, f)
            logger.info("Face encodings saved")
    except Exception as e:
        logger.error(f"Error saving face encodings: {e}")

def base64_to_image(base64_string):
    """Convert base64 string to OpenCV image"""
    try:
        # Remove data URL prefix if present
        if base64_string.startswith('data:image'):
            base64_string = base64_string.split(',')[1]
        
        image_data = base64.b64decode(base64_string)
        image = Image.open(BytesIO(image_data))
        
        # Convert PIL image to numpy array
        image_array = np.array(image)
        
        # Convert RGB to BGR for OpenCV
        if len(image_array.shape) == 3 and image_array.shape[2] == 3:
            image_array = cv2.cvtColor(image_array, cv2.COLOR_RGB2BGR)
        
        return image_array
    except Exception as e:
        logger.error(f"Error converting base64 to image: {e}")
        return None

def get_face_encoding(image):
    """Get face encoding from image"""
    try:
        # Convert BGR to RGB for face_recognition
        rgb_image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        
        # Find face locations
        face_locations = face_recognition.face_locations(rgb_image, model="hog")
        
        if not face_locations:
            logger.warning("No faces detected in image")
            return None
        
        # Get face encodings
        face_encodings = face_recognition.face_encodings(rgb_image, face_locations)
        
        if not face_encodings:
            logger.warning("Could not encode face")
            return None
        
        return face_encodings[0]
    except Exception as e:
        logger.error(f"Error getting face encoding: {e}")
        return None

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "service": "facial-recognition"}), 200

@app.route('/api/facial-recognition/register', methods=['POST'])
def register_face():
    """Register a student's face"""
    try:
        data = request.json
        
        if not data or 'image' not in data or 'student_id' not in data:
            return jsonify({"success": False, "message": "Missing required fields"}), 400
        
        image = base64_to_image(data['image'])
        if image is None:
            return jsonify({"success": False, "message": "Invalid image"}), 400
        
        face_encoding = get_face_encoding(image)
        if face_encoding is None:
            return jsonify({"success": False, "message": "Could not detect face in image"}), 400
        
        student_id = data['student_id']
        
        # Store encoding
        face_encodings_db[student_id] = face_encoding.tolist()
        save_face_encodings()
        
        logger.info(f"Face registered for student {student_id}")
        return jsonify({
            "success": True,
            "message": "Face registered successfully",
            "student_id": student_id
        }), 200
    
    except Exception as e:
        logger.error(f"Error registering face: {e}")
        return jsonify({"success": False, "message": str(e)}), 500

@app.route('/api/facial-recognition/verify', methods=['POST'])
def verify_face():
    """Verify a student's face"""
    try:
        data = request.json
        
        if not data or 'image' not in data:
            return jsonify({"success": False, "message": "Missing image"}), 400
        
        image = base64_to_image(data['image'])
        if image is None:
            return jsonify({"success": False, "message": "Invalid image"}), 400
        
        face_encoding = get_face_encoding(image)
        if face_encoding is None:
            return jsonify({"success": False, "message": "Could not detect face in image"}), 400
        
        # Compare with stored encodings
        best_match = None
        best_distance = float('inf')
        
        for student_id, stored_encoding in face_encodings_db.items():
            stored_encoding_array = np.array(stored_encoding)
            
            # Calculate face distance
            distance = face_recognition.face_distance([stored_encoding_array], face_encoding)[0]
            
            # Check if match (distance < 0.6 is typically a match)
            if distance < best_distance:
                best_distance = distance
                best_match = student_id if distance < 0.6 else None
        
        if best_match is None:
            logger.warning(f"Face verification failed - no match found (best distance: {best_distance})")
            return jsonify({
                "success": False,
                "message": "Face not recognized. Please try again or register."
            }), 401
        
        logger.info(f"Face verified for student {best_match}")
        return jsonify({
            "success": True,
            "message": "Face verified successfully",
            "student_id": best_match
        }), 200
    
    except Exception as e:
        logger.error(f"Error verifying face: {e}")
        return jsonify({"success": False, "message": str(e)}), 500

@app.route('/api/facial-recognition/stats', methods=['GET'])
def get_stats():
    """Get statistics about registered faces"""
    return jsonify({
        "total_registered": len(face_encodings_db),
        "registered_students": list(face_encodings_db.keys())
    }), 200

if __name__ == '__main__':
    load_face_encodings()
    app.run(host='0.0.0.0', port=5000, debug=True)
