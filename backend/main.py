from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import uvicorn
import numpy as np
import random

# Initialize FastAPI app
app = FastAPI(title="AI Backend API")

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mock AI functionality for lightweight testing
# We'll use these instead of the actual models for now
def mock_sentiment_analysis(text):
    sentiments = [
        {"label": "POSITIVE", "score": random.uniform(0.7, 0.99)},
        {"label": "NEGATIVE", "score": random.uniform(0.7, 0.99)}
    ]
    return [random.choice(sentiments)]

def mock_text_classification(text):
    categories = [
        {"label": "TECHNOLOGY", "score": random.uniform(0.7, 0.99)},
        {"label": "BUSINESS", "score": random.uniform(0.7, 0.99)},
        {"label": "ENTERTAINMENT", "score": random.uniform(0.7, 0.99)},
        {"label": "HEALTH", "score": random.uniform(0.7, 0.99)}
    ]
    return [random.choice(categories)]

def mock_text_generation(prompt, max_length=50):
    responses = [
        f"{prompt} This is a generated response that simulates AI text generation. The content is created for testing purposes only.",
        f"{prompt} Here's some mock generated text to demonstrate the application functionality without loading heavy models.",
        f"{prompt} Testing the text generation feature with this simulated response. In a production environment, this would use actual AI models."
    ]
    return [{"generated_text": random.choice(responses)[:max_length]}]

# Define request models
class TextRequest(BaseModel):
    text: str

class GenerationRequest(BaseModel):
    prompt: str
    max_length: Optional[int] = 50

# Define API endpoints
@app.get("/")
def read_root():
    return {"message": "Welcome to the AI Backend API"}

@app.post("/analyze-sentiment")
def analyze_sentiment(request: TextRequest):
    try:
        # Using mock function instead of actual model
        result = mock_sentiment_analysis(request.text)
        return {"result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing sentiment: {str(e)}")

@app.post("/classify-text")
def classify_text(request: TextRequest):
    try:
        # Using mock function instead of actual model
        result = mock_text_classification(request.text)
        return {"result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error classifying text: {str(e)}")

@app.post("/generate-text")
def generate_text(request: GenerationRequest):
    try:
        # Using mock function instead of actual model
        result = mock_text_generation(
            request.prompt, 
            max_length=request.max_length
        )
        return {"result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating text: {str(e)}")

if __name__ == "__main__":
    print("Starting AI Backend API with mock AI functionality...")
    print("Server running at http://localhost:8000")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)