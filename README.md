# React Frontend with Python AI Backend

This project combines a React frontend with a Python backend that provides AI functionality using Hugging Face Transformers.

## Project Structure

- `frontend/` - React application
- `backend/` - Python FastAPI application with AI capabilities

## Features

- Sentiment Analysis
- Text Classification
- Text Generation

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install Python dependencies:
   ```
   pip install -r requirements.txt
   ```

3. Start the backend server:
   ```
   python main.py
   ```
   The backend will run on http://localhost:8000

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install Node.js dependencies:
   ```
   npm install
   ```

3. Start the React development server:
   ```
   npm start
   ```
   The frontend will run on http://localhost:3000

## Using the Application

1. Open your browser and go to http://localhost:3000
2. Choose between the three AI features:
   - Sentiment Analysis: Analyze the sentiment of text (positive/negative)
   - Text Classification: Classify text into categories
   - Text Generation: Generate text based on a prompt

## API Endpoints

- `GET /` - Welcome message
- `POST /analyze-sentiment` - Analyze sentiment of provided text
- `POST /classify-text` - Classify provided text
- `POST /generate-text` - Generate text based on a prompt

## Technologies Used

- Frontend: React, JavaScript, CSS
- Backend: Python, FastAPI
- AI: Hugging Face Transformers