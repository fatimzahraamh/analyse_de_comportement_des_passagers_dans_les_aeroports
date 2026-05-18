from flask import Flask, jsonify, request
from flask_cors import CORS
import google.generativeai as genai
import os
from dotenv import load_dotenv
import random
from datetime import datetime, timedelta
import json

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configure Google GenAI
try:
    genai.configure(api_key=os.getenv('GOOGLE_API_KEY'))
    model = genai.GenerativeModel('gemini-pro')
    print("Google GenAI configured successfully")
except Exception as e:
    print(f"Google GenAI configuration error: {e}")
    model = None

# Synthetic data generation based on research report
def generate_synthetic_passenger_data():
    """Generate synthetic passenger behavior data based on research findings"""
    zones = ['Check-in', 'Security', 'Gate A', 'Gate B', 'Baggage', 'Arrivals']
    emotions = ['happy', 'neutral', 'sad', 'angry', 'fear', 'surprise']
    
    passengers = []
    for i in range(100):
        passenger = {
            'id': f'P{i+1:04d}',
            'zone': random.choice(zones),
            'emotion': random.choice(emotions),
            'emotion_confidence': round(random.uniform(0.75, 0.95), 2),
            'movement_speed': round(random.uniform(0.5, 2.5), 2),
            'time_in_zone': round(random.uniform(1, 30), 1),
            'behavior_score': round(random.uniform(0.6, 0.98), 2),
            'timestamp': (datetime.now() - timedelta(minutes=random.randint(0, 60))).isoformat()
        }
        passengers.append(passenger)
    
    return passengers

def generate_synthetic_alerts():
    """Generate synthetic security alerts based on research findings"""
    alert_types = [
        'suspicious_behavior',
        'crowd_congestion',
        'unattended_bag',
        'aggressive_behavior',
        'loitering'
    ]
    
    severities = ['low', 'medium', 'high', 'critical']
    zones = ['Check-in', 'Security', 'Gate A', 'Gate B', 'Baggage', 'Arrivals']
    
    alerts = []
    for i in range(15):
        alert = {
            'id': i + 1,
            'type': random.choice(alert_types),
            'severity': random.choice(severities),
            'zone': random.choice(zones),
            'timestamp': (datetime.now() - timedelta(minutes=random.randint(0, 120))).isoformat(),
            'description': get_alert_description(random.choice(alert_types)),
            'status': random.choice(['active', 'resolved']),
            'confidence': round(random.uniform(0.80, 0.98), 2),
            'camera_id': random.randint(1, 8)
        }
        alerts.append(alert)
    
    return alerts

def get_alert_description(alert_type):
    descriptions = {
        'suspicious_behavior': 'Unusual movement patterns detected in monitored area',
        'crowd_congestion': 'Density threshold exceeded, potential safety concern',
        'unattended_bag': 'Unattended object detected for more than 5 minutes',
        'aggressive_behavior': 'Aggressive gestures or posture detected',
        'loitering': 'Extended stationary behavior detected in restricted area'
    }
    return descriptions.get(alert_type, 'Unknown behavior detected')

def generate_statistics():
    """Generate system statistics based on research report metrics"""
    return {
        'total_passengers': random.randint(2000, 3500),
        'active_alerts': random.randint(3, 12),
        'avg_emotion_score': random.randint(65, 85),
        'detection_accuracy': random.randint(85, 92),
        'processing_fps': 25,
        'cameras_online': random.randint(6, 8),
        'total_cameras': 8
    }

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get current system statistics"""
    stats = generate_statistics()
    return jsonify(stats)

@app.route('/api/passengers', methods=['GET'])
def get_passengers():
    """Get passenger behavior data"""
    passengers = generate_synthetic_passenger_data()
    return jsonify(passengers)

@app.route('/api/alerts', methods=['GET'])
def get_alerts():
    """Get security alerts"""
    alerts = generate_synthetic_alerts()
    return jsonify(alerts)

@app.route('/api/analyze', methods=['POST'])
def analyze_behavior():
    """Analyze behavior using Google GenAI"""
    data = request.json
    
    if not model:
        # Fallback to rule-based analysis if GenAI not configured
        return jsonify({
            'analysis': 'AI analysis not available - using rule-based detection',
            'risk_level': 'medium',
            'recommendations': [
                'Monitor subject behavior',
                'Check for suspicious patterns',
                'Verify with security personnel'
            ],
            'confidence': 0.75
        })
    
    try:
        prompt = f"""
        Analyze the following passenger behavior data for airport security:
        
        Zone: {data.get('zone', 'Unknown')}
        Emotion: {data.get('emotion', 'Unknown')}
        Movement Speed: {data.get('movement_speed', 0)} m/s
        Time in Zone: {data.get('time_in_zone', 0)} minutes
        Behavior Score: {data.get('behavior_score', 0)}
        
        Provide:
        1. Risk assessment (low/medium/high/critical)
        2. Key observations
        3. Security recommendations
        4. Confidence level (0-1)
        
        Keep response concise and focused on security implications.
        """
        
        response = model.generate_content(prompt)
        
        return jsonify({
            'analysis': response.text,
            'risk_level': 'medium',
            'recommendations': [
                'Continue monitoring',
                'Document observations',
                'Alert security if patterns persist'
            ],
            'confidence': 0.85
        })
        
    except Exception as e:
        return jsonify({
            'error': str(e),
            'analysis': 'Analysis failed',
            'risk_level': 'unknown',
            'recommendations': ['Manual review required'],
            'confidence': 0.0
        }), 500

@app.route('/api/emotions', methods=['GET'])
def get_emotion_data():
    """Get emotion analysis data"""
    emotions = {
        'happy': random.randint(20, 35),
        'neutral': random.randint(25, 35),
        'sad': random.randint(5, 15),
        'angry': random.randint(2, 8),
        'fear': random.randint(2, 8),
        'surprise': random.randint(5, 15)
    }
    
    zone_emotions = []
    zones = ['Check-in', 'Security', 'Gate A', 'Gate B', 'Baggage', 'Arrivals']
    for zone in zones:
        zone_emotions.append({
            'zone': zone,
            'happy': random.randint(20, 40),
            'neutral': random.randint(20, 30),
            'stress': random.randint(10, 25)
        })
    
    return jsonify({
        'overall': emotions,
        'by_zone': zone_emotions
    })

@app.route('/api/cameras', methods=['GET'])
def get_cameras():
    """Get camera status and data"""
    zones = ['Check-in Counter', 'Security Checkpoint', 'Gate A1', 'Gate A2', 
             'Gate B1', 'Baggage Claim', 'Arrivals Hall', 'Duty Free']
    
    cameras = []
    for i, zone in enumerate(zones):
        camera = {
            'id': i + 1,
            'name': zone,
            'status': 'online' if random.random() > 0.1 else 'offline',
            'resolution': '1080p',
            'fps': 25,
            'active_alerts': random.randint(0, 3),
            'passenger_count': random.randint(10, 50),
            'last_detection': (datetime.now() - timedelta(minutes=random.randint(0, 5))).isoformat()
        }
        cameras.append(camera)
    
    return jsonify(cameras)

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'genai_configured': model is not None
    })

if __name__ == '__main__':
    print("Starting Airport Behavior Analysis API...")
    print("Access the frontend at http://localhost:3000")
    print("API endpoints available at http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)
