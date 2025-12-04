# Worddee.ai - API Configuration & Testing Guide

## API Base URLs

### Development
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8000
- **n8n**: http://localhost:5678
- **API Docs**: http://localhost:8000/docs (Swagger)
- **API ReDoc**: http://localhost:8000/redoc

## Environment Configuration

### Frontend (.env.local)
```bash
# API endpoint
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (.env)
```bash
# n8n webhook configuration
N8N_WEBHOOK_URL=http://localhost:5678/webhook/sentence-validation

# Environment
FASTAPI_ENV=development
```

## Complete API Specification

### 1. Get Random Word

**Endpoint**: `GET /api/word`

**Description**: Fetch a random vocabulary word

**Request**:
```bash
curl -X GET http://localhost:8000/api/word
```

**Response** (200):
```json
{
  "id": "word_001",
  "word": "serendipity",
  "definition": "The occurrence of events by chance in a happy or beneficial way",
  "example": "Meeting her at the café was pure serendipity."
}
```

**Status Codes**:
- 200: Success

---

### 2. Validate Sentence

**Endpoint**: `POST /api/validate-sentence`

**Description**: Submit a sentence for AI validation and scoring

**Request**:
```bash
curl -X POST http://localhost:8000/api/validate-sentence \
  -H "Content-Type: application/json" \
  -d '{
    "word": "serendipity",
    "sentence": "I had a serendipitous encounter with my friend at the mall."
  }'
```

**Request Body**:
```json
{
  "word": "string (required)",
  "sentence": "string (required, must be 5+ characters)"
}
```

**Response** (200) - With n8n:
```json
{
  "score": 8.5,
  "level": "Intermediate",
  "suggestion": "Consider using more complex vocabulary or varied sentence structures.",
  "corrected_sentence": "I had a serendipitous encounter with my friend at the mall."
}
```

**Response** (200) - Fallback (without n8n):
```json
{
  "score": 7.0,
  "level": "Intermediate",
  "suggestion": "Try to make your sentence longer and more descriptive.",
  "corrected_sentence": "I had a serendipitous encounter with my friend at the mall."
}
```

**Status Codes**:
- 200: Success
- 422: Validation error (invalid request body)
- 500: Server error

**Scoring Logic** (Fallback):
- Base score: 5.0
- +2.0: Word is included in sentence
- +1.5: Sentence length 10-20 words
- +0.5: Sentence length 8-22 words
- +1.0: Sentence ends with punctuation (. ! ?)
- Max: 10.0

---

### 3. Get Learning Summary

**Endpoint**: `GET /api/summary`

**Description**: Get aggregated learning statistics

**Request**:
```bash
curl -X GET http://localhost:8000/api/summary
```

**Response** (200):
```json
{
  "total_sentences": 15,
  "average_score": 7.42,
  "level_distribution": {
    "Beginner": 2,
    "Intermediate": 9,
    "Advanced": 4
  },
  "weekly_progress": [
    {
      "date": "2024-12-03",
      "score": 6.8
    },
    {
      "date": "2024-12-04",
      "score": 7.5
    },
    {
      "date": "2024-12-05",
      "score": 8.2
    }
  ]
}
```

**Status Codes**:
- 200: Success
- 500: Server error

**Notes**:
- `weekly_progress` shows last 7 days
- `average_score` is average of all submissions
- `level_distribution` shows count per level

---

### 4. Health Check

**Endpoint**: `GET /health`

**Description**: Check backend service health

**Request**:
```bash
curl -X GET http://localhost:8000/health
```

**Response** (200):
```json
{
  "status": "healthy"
}
```

**Status Codes**:
- 200: Service healthy
- 503: Service unavailable

---

## API Error Responses

### 422 Validation Error
```json
{
  "detail": [
    {
      "loc": ["body", "word"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

### 500 Server Error
```json
{
  "detail": "Internal server error"
}
```

---

## Proficiency Levels

### Beginner (0.0 - 5.9)
- Basic sentence construction
- Simple vocabulary usage
- Basic punctuation
- Requires significant improvement

### Intermediate (6.0 - 7.9)
- Good sentence structure
- Proper word usage
- Generally correct grammar
- Some room for improvement

### Advanced (8.0 - 10.0)
- Excellent sentence construction
- Sophisticated vocabulary
- Complex structures
- Minimal errors

---

## Scoring Breakdowns

### AI Scoring (with n8n)
Scored by GPT-3.5-turbo considering:
- Grammar and syntax
- Word usage appropriateness
- Sentence complexity
- Vocabulary level
- Punctuation

### Fallback Scoring (without n8n)
Heuristic-based scoring considering:
- Target word inclusion
- Sentence length appropriateness
- Basic punctuation

---

## Testing Workflows

### Workflow 1: Complete User Journey

```bash
# 1. Get a word
curl -X GET http://localhost:8000/api/word

# 2. Submit a sentence (with the word from step 1)
curl -X POST http://localhost:8000/api/validate-sentence \
  -H "Content-Type: application/json" \
  -d '{
    "word": "serendipity",
    "sentence": "I met my best friend by serendipity."
  }'

# 3. Get updated summary
curl -X GET http://localhost:8000/api/summary
```

### Workflow 2: Multiple Submissions

```bash
# Submit multiple sentences
for i in {1..5}; do
  curl -X POST http://localhost:8000/api/validate-sentence \
    -H "Content-Type: application/json" \
    -d "{\"word\": \"ephemeral\", \"sentence\": \"The beauty of spring is ephemeral and fleeting.\"}"
  sleep 1
done

# Check summary
curl -X GET http://localhost:8000/api/summary
```

---

## Frontend API Integration

### Example Usage (Next.js)

```typescript
// Get a word
const response = await axios.get('http://localhost:8000/api/word');
const word = response.data;

// Submit sentence
const feedback = await axios.post(
  'http://localhost:8000/api/validate-sentence',
  {
    word: word.word,
    sentence: userSentence
  }
);

// Get summary
const summary = await axios.get('http://localhost:8000/api/summary');
```

---

## n8n Integration Points

### Webhook Configuration

**Webhook URL**: `http://localhost:5678/webhook/sentence-validation`

**Method**: POST

**Request Format**:
```json
{
  "word": "serendipity",
  "sentence": "I had a serendipitous encounter.",
  "timestamp": "2024-12-05T10:30:00"
}
```

**Expected Response Format**:
```json
{
  "score": 8.5,
  "level": "Intermediate",
  "suggestion": "Your suggestion here",
  "corrected_sentence": "Your corrected sentence here."
}
```

---

## CORS Configuration

Current setting allows all origins (development):
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

For production, update to:
```python
allow_origins=["https://yourdomain.com"],
allow_methods=["GET", "POST"],
allow_headers=["Content-Type"],
```

---

## Rate Limiting (Recommended for Production)

Add to requirements.txt:
```
slowapi==0.1.9
```

Use in main.py:
```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

@app.post("/api/validate-sentence")
@limiter.limit("10/minute")
async def validate_sentence(request, request_obj: SentenceValidationRequest):
    # Implementation
```

---

## Logging Configuration

Add logging to main.py:
```python
import logging

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('app.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)
logger.info("API request received")
```

---

## Monitoring & Metrics

### Key Metrics to Track
- API response time
- n8n webhook latency
- OpenAI API response time
- Error rates
- Total submissions per day

### Example Metrics Dashboard Query
```bash
# Get submissions in last 24 hours
# (Implementation depends on database)
SELECT COUNT(*) FROM submissions 
WHERE created_at > NOW() - INTERVAL '24 hours';
```

---

## Deployment Configuration

### Production Environment Variables

```bash
# Frontend
NEXT_PUBLIC_API_URL=https://api.worddee.com

# Backend
N8N_WEBHOOK_URL=https://n8n.worddee.com/webhook/sentence-validation
FASTAPI_ENV=production

# Database (PostgreSQL)
DATABASE_URL=postgresql://user:pass@localhost/worddee

# Security
SECRET_KEY=your-secret-key-here
ALLOWED_ORIGINS=https://worddee.com,https://www.worddee.com
```

---

For more information, see:
- README.md - Project overview
- SETUP.md - Installation guide
- ARCHITECTURE.md - System design
