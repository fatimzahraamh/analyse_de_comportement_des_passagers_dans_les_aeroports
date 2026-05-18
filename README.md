# Airport Behavior Analysis System

A comprehensive AI-powered system for analyzing passenger behavior in airports using Google GenAI, inspired by research on real-time video analysis, emotion recognition, and security monitoring.

## Features

- **Real-time Dashboard**: Monitor passenger flow, alerts, and system statistics
- **Emotion Analysis**: Track passenger emotions across different airport zones
- **Camera Feed Management**: View and manage multiple camera feeds with AI detection
- **Alert System**: Real-time security alerts with severity levels
- **Google GenAI Integration**: AI-powered behavior analysis and recommendations
- **Synthetic Data Generation**: Demo data based on research findings (88%+ detection accuracy, 25 FPS processing)

## Technologies

### Frontend
- React 18
- Vite
- TailwindCSS
- Recharts (data visualization)
- Lucide React (icons)

### Backend
- Flask (Python)
- Google Generative AI (Gemini Pro)
- Flask-CORS
- NumPy & Pandas (data processing)

## Research-Based Features

Based on the research report, this system implements:

1. **YOLOv8-style Detection**: Real-time person detection simulation
2. **DeepSORT Tracking**: Movement pattern analysis
3. **CNN Emotion Recognition**: Multi-emotion classification (happy, neutral, sad, angry, fear, surprise)
4. **Alert Generation**: Security incident detection with confidence scores
5. **Heat Map Analysis**: Zone-based activity monitoring
6. **Real-time Processing**: 25 FPS video processing simulation

## Setup Instructions

### Prerequisites
- Node.js 18+
- Python 3.10+
- Google AI API Key (optional for full AI features)

### Backend Setup

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Configure Google GenAI (optional):
```bash
cp .env.example .env
# Edit .env and add your GOOGLE_API_KEY
```

3. Start the backend server:
```bash
python app.py
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Install Node dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Statistics
- `GET /api/stats` - System statistics (passengers, alerts, accuracy)
- `GET /api/health` - Health check

### Data
- `GET /api/passengers` - Passenger behavior data
- `GET /api/alerts` - Security alerts
- `GET /api/emotions` - Emotion analysis data
- `GET /api/cameras` - Camera status and feeds

### AI Analysis
- `POST /api/analyze` - Analyze behavior using Google GenAI

## Usage

1. Open `http://localhost:3000` in your browser
2. Navigate between tabs:
   - **Dashboard**: Overview with statistics and charts
   - **Camera Feeds**: View simulated camera feeds with detection
   - **Emotion Analysis**: Emotion distribution by zone
   - **Alerts**: Security alert management

## Synthetic Data

The system generates synthetic data based on research findings:
- Detection accuracy: 85-92% (research target: 88%+)
- Processing speed: 25 FPS (as per research)
- Multiple airport zones: Check-in, Security, Gates, Baggage, Arrivals
- Emotion categories: 6 types with confidence scores
- Alert types: 5 categories with severity levels

## Google GenAI Integration

The system uses Google's Gemini Pro model for:
- Behavior pattern analysis
- Risk assessment
- Security recommendations
- Natural language insights

**Note**: Without a Google API key, the system falls back to rule-based analysis.

## Project Structure

```
├── app.py                 # Flask backend with GenAI integration
├── requirements.txt       # Python dependencies
├── .env.example          # Environment variables template
├── package.json          # Node dependencies
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # TailwindCSS configuration
├── index.html            # HTML entry point
└── src/
    ├── main.jsx          # React entry point
    ├── index.css         # Global styles
    ├── App.jsx           # Main application component
    └── components/
        ├── Dashboard.jsx      # Statistics and charts
        ├── AlertPanel.jsx     # Alert management
        ├── EmotionAnalysis.jsx # Emotion tracking
        └── CameraFeed.jsx     # Camera monitoring
```

## Research Reference

This system is based on research findings for airport passenger behavior analysis using:
- YOLOv8 for real-time object detection
- DeepSORT for multi-object tracking
- CNN (FER-2013) for emotion recognition
- ASP.NET Core architecture pattern
- SQL Server for data persistence (simulated here)

## License

This is a demonstration project for educational purposes.
