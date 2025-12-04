from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Optional
import random
from datetime import datetime, timedelta
import os
from dotenv import load_dotenv
import httpx

load_dotenv()

app = FastAPI(title="Worddee.ai API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sample vocabulary database
VOCABULARY = [
    {
        "id": "word_001",
        "word": "serendipity",
        "definition": "The occurrence of events by chance in a happy or beneficial way",
        "example": "Meeting her at the café was pure serendipity."
    },
    {
        "id": "word_002",
        "word": "ephemeral",
        "definition": "Lasting for a very short time; transitory",
        "example": "The beauty of cherry blossoms is ephemeral."
    },
    {
        "id": "word_003",
        "word": "eloquent",
        "definition": "Fluent or persuasive in speaking or writing",
        "example": "The speaker's eloquent words moved the entire audience."
    },
    {
        "id": "word_004",
        "word": "benevolent",
        "definition": "Kind and generous; showing compassion",
        "example": "The benevolent organization helps underprivileged children."
    },
    {
        "id": "word_005",
        "word": "meticulous",
        "definition": "Showing great attention to detail; very careful and precise",
        "example": "She was meticulous in her research methodology."
    },
    {
        "id": "word_006",
        "word": "nostalgia",
        "definition": "A sentimental longing for the past",
        "example": "The old photos brought a sense of nostalgia."
    },
    {
        "id": "word_007",
        "word": "perspicacious",
        "definition": "Having keen insight and understanding",
        "example": "His perspicacious observations revealed the problem."
    },
    {
        "id": "word_008",
        "word": "ubiquitous",
        "definition": "Present, appearing, or found everywhere",
        "example": "Smartphones are ubiquitous in modern society."
    },
]

# Data models
class Word(BaseModel):
    id: str
    word: str
    definition: str
    example: str

class SentenceValidationRequest(BaseModel):
    word: str
    sentence: str

class ValidationResponse(BaseModel):
    score: float
    level: str
    suggestion: str
    corrected_sentence: str

class SummaryData(BaseModel):
    total_sentences: int
    average_score: float
    level_distribution: Dict[str, int]
    weekly_progress: List[Dict]

# In-memory storage (replace with database in production)
submission_history = []

# Routes
@app.get("/")
async def root():
    return {"message": "Worddee.ai API", "version": "1.0.0"}

@app.get("/api/word")
async def get_word():
    """Fetch a random word"""
    word_data = random.choice(VOCABULARY)
    return Word(**word_data)

@app.post("/api/validate-sentence")
async def validate_sentence(request: SentenceValidationRequest):
    """
    Validate sentence using n8n AI feedback system
    """
    # Call n8n webhook to get AI feedback
    n8n_webhook_url = os.getenv("N8N_WEBHOOK_URL", "http://localhost:5678/webhook/sentence-validation")
    
    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(
                n8n_webhook_url,
                json={
                    "word": request.word,
                    "sentence": request.sentence,
                    "timestamp": datetime.now().isoformat()
                },
                timeout=30.0
            )
            
            if response.status_code == 200:
                ai_feedback = response.json()
                # Store in history
                submission_history.append({
                    "word": request.word,
                    "sentence": request.sentence,
                    "feedback": ai_feedback,
                    "timestamp": datetime.now().isoformat()
                })
                return ValidationResponse(**ai_feedback)
            else:
                # Fallback response if n8n fails
                return fallback_validation(request.word, request.sentence)
    except Exception as e:
        print(f"Error calling n8n: {e}")
        return fallback_validation(request.word, request.sentence)

def fallback_validation(word: str, sentence: str) -> ValidationResponse:
    """Fallback validation when n8n is not available"""
    # Simple heuristic-based scoring
    sentence_lower = sentence.lower()
    word_lower = word.lower()
    
    score = 5.0
    
    # Check if word is in sentence
    if word_lower in sentence_lower:
        score += 2.0
    
    # Check sentence length (between 10-20 words is good)
    word_count = len(sentence.split())
    if 10 <= word_count <= 20:
        score += 1.5
    elif 8 <= word_count <= 22:
        score += 0.5
    
    # Check for common grammar patterns
    if sentence.endswith('.') or sentence.endswith('!') or sentence.endswith('?'):
        score += 1.0
    
    # Determine level
    if score >= 8:
        level = "Advanced"
    elif score >= 6:
        level = "Intermediate"
    else:
        level = "Beginner"
    
    # Generate suggestion
    if word_lower not in sentence_lower:
        suggestion = f"Remember to include the word '{word}' in your sentence."
    elif word_count < 8:
        suggestion = "Try to make your sentence longer and more descriptive."
    elif word_count > 22:
        suggestion = "Your sentence is a bit long. Try to be more concise."
    else:
        suggestion = "Great effort! Consider using more varied vocabulary or complex sentence structures."
    
    # Generate corrected sentence (simple approach)
    corrected = sentence
    if not corrected[0].isupper():
        corrected = corrected[0].upper() + corrected[1:]
    if corrected[-1] not in '.!?':
        corrected += '.'
    
    return ValidationResponse(
        score=min(score, 10.0),
        level=level,
        suggestion=suggestion,
        corrected_sentence=corrected
    )

@app.get("/api/summary")
async def get_summary():
    """Get learning progress summary"""
    if not submission_history:
        return SummaryData(
            total_sentences=0,
            average_score=0.0,
            level_distribution={"Beginner": 0, "Intermediate": 0, "Advanced": 0},
            weekly_progress=[]
        )
    
    # Calculate statistics
    total = len(submission_history)
    scores = [item["feedback"]["score"] for item in submission_history]
    average_score = sum(scores) / len(scores) if scores else 0
    
    # Level distribution
    levels = [item["feedback"]["level"] for item in submission_history]
    level_distribution = {
        "Beginner": levels.count("Beginner"),
        "Intermediate": levels.count("Intermediate"),
        "Advanced": levels.count("Advanced")
    }
    
    # Weekly progress (last 7 days)
    weekly_progress = generate_weekly_progress(submission_history)
    
    return SummaryData(
        total_sentences=total,
        average_score=average_score,
        level_distribution=level_distribution,
        weekly_progress=weekly_progress
    )

def generate_weekly_progress(history: List[Dict]) -> List[Dict]:
    """Generate weekly progress data"""
    if not history:
        return []
    
    # Group by date
    daily_scores = {}
    for item in history:
        timestamp = item["timestamp"]
        date = timestamp.split("T")[0]
        score = item["feedback"]["score"]
        
        if date not in daily_scores:
            daily_scores[date] = []
        daily_scores[date].append(score)
    
    # Calculate daily averages
    result = []
    for date in sorted(daily_scores.keys())[-7:]:  # Last 7 days
        avg_score = sum(daily_scores[date]) / len(daily_scores[date])
        result.append({
            "date": date,
            "score": round(avg_score, 1)
        })
    
    return result

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
