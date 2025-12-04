# Worddee.ai Architecture & Design

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     User Browser                            │
│                (Next.js Frontend - Port 3000)               │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────────┐  ┌──────────────┐  ┌──────────────┐    │
│  │  Home Page     │  │ Word of Day  │  │  Dashboard   │    │
│  │   /            │  │  /word-of... │  │  /dashboard  │    │
│  └────────────────┘  └──────────────┘  └──────────────┘    │
│                           │                      │           │
│                           ↓                      ↓           │
│                  ┌─────────────────────┐                    │
│                  │   API Calls via      │                    │
│                  │   Axios (HTTP/REST)  │                    │
│                  └─────────────────────┘                    │
└────────────────────────────────┬──────────────────────────────┘
                                 │
                                 ↓
┌─────────────────────────────────────────────────────────────┐
│               FastAPI Backend (Port 8000)                   │
│                  Python 3.11+ with FastAPI                  │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              API Endpoints                           │   │
│  │  • GET /api/word → Random vocabulary                │   │
│  │  • POST /api/validate-sentence → AI scoring         │   │
│  │  • GET /api/summary → Learning statistics           │   │
│  │  • GET /health → Health check                       │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│                           ↓                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │    Submission History & Database                     │   │
│  │    (In-memory for development,                       │   │
│  │     PostgreSQL recommended for production)           │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│    ┌──────────────────────┴──────────────────────┐           │
│    │                                              │           │
└────┼──────────────────────────────────────────────┼───────────┘
     │                                              │
     ↓                                              ↓
┌──────────────────────────────┐         ┌──────────────────────┐
│    n8n Workflow Engine       │         │  Vocabulary Database │
│    (Port 5678)               │         │  (Local/In-Memory)   │
│                              │         │                      │
│ • Webhook Receiver           │         │  • 8 Pre-loaded      │
│ • Request Router             │         │    words             │
│ • OpenAI Integration         │         │  • Definitions       │
│ • Response Processor         │         │  • Examples          │
│                              │         │                      │
│ Calls ↓                      │         │                      │
└──────────┬───────────────────┘         └──────────────────────┘
           │
           ↓
    ┌──────────────────────┐
    │   OpenAI API         │
    │   (GPT-3.5-turbo)    │
    │                      │
    │ • Grammar checking   │
    │ • Scoring logic      │
    │ • Suggestions        │
    │ • Corrections        │
    └──────────────────────┘
```

## Data Flow Diagram

### 1. Get Word Flow
```
User visits /word-of-the-day
    │
    ↓
Frontend → GET /api/word
    │
    ↓
Backend → Random word from vocabulary
    │
    ↓
Frontend ← Word { id, word, definition, example }
    │
    ↓
Display word to user
```

### 2. Validate Sentence Flow
```
User submits sentence
    │
    ↓
Frontend → POST /api/validate-sentence { word, sentence }
    │
    ↓
Backend checks if n8n available
    ├─ YES: HTTP POST to n8n webhook
    │   │
    │   ↓
    │ n8n receives request
    │   │
    │   ↓
    │ Call OpenAI API with prompt
    │   │
    │   ↓
    │ Parse response to JSON
    │   │
    │   ↓
    │ Return to backend
    │
    └─ NO: Use fallback heuristic scoring
    │
    ↓
Backend stores in history
    │
    ↓
Frontend ← { score, level, suggestion, corrected_sentence }
    │
    ↓
Display feedback component
```

### 3. Dashboard Flow
```
User visits /dashboard
    │
    ↓
Frontend → GET /api/summary
    │
    ↓
Backend calculates statistics from submission history
    │
    ├─ Total sentences submitted
    ├─ Average score
    ├─ Level distribution
    └─ Weekly progress
    │
    ↓
Frontend ← Summary data
    │
    ↓
Display charts and statistics
```

## Component Architecture (Frontend)

```
App (Next.js)
├── app/
│   ├── layout.tsx (Root Layout)
│   │   └── Provides global context
│   │
│   ├── page.tsx (Home Page)
│   │   ├── Navigation cards
│   │   └── Project overview
│   │
│   ├── word-of-the-day/
│   │   └── page.tsx
│   │       ├── useEffect → fetch word
│   │       ├── Word display card
│   │       ├── Sentence input form
│   │       ├── Submit handler
│   │       ├── <Feedback /> (conditional)
│   │       └── Next button
│   │
│   └── dashboard/
│       └── page.tsx
│           ├── useEffect → fetch summary
│           ├── Stats cards
│           ├── <ProgressChart /> component
│           ├── Level distribution
│           └── Refresh button
│
└── components/
    ├── Feedback.tsx
    │   ├── Score circle
    │   ├── Level display
    │   ├── Suggestion box
    │   └── Corrected sentence
    │
    └── ProgressChart.tsx
        ├── Recharts LineChart
        ├── Data transformation
        └── Interactive tooltips
```

## API Model Schemas

### Word Model
```typescript
interface Word {
  id: string           // Unique identifier
  word: string         // The vocabulary word
  definition: string   // Word definition
  example: string      // Example sentence
}
```

### Validation Request
```typescript
interface SentenceValidationRequest {
  word: string        // Vocabulary word to use
  sentence: string    // User's sentence
}
```

### Validation Response
```typescript
interface ValidationResponse {
  score: number             // 0-10 score
  level: string             // Beginner/Intermediate/Advanced
  suggestion: string        // Improvement suggestion
  corrected_sentence: string // Corrected version
}
```

### Summary Model
```typescript
interface SummaryData {
  total_sentences: number                    // Total submitted
  average_score: number                      // Mean score
  level_distribution: Record<string, number> // Count by level
  weekly_progress: Array<{                   // Last 7 days
    date: string                             // YYYY-MM-DD
    score: number                            // Daily average
  }>
}
```

## Database Schema (Production)

### Submissions Table
```sql
CREATE TABLE submissions (
  id PRIMARY KEY,
  user_id INTEGER FOREIGN KEY,
  word_id INTEGER FOREIGN KEY,
  sentence TEXT,
  score DECIMAL(3,1),
  level VARCHAR(50),
  suggestion TEXT,
  corrected_sentence TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
);

CREATE TABLE users (
  id PRIMARY KEY,
  email VARCHAR(255) UNIQUE,
  username VARCHAR(100) UNIQUE,
  created_at TIMESTAMP
);

CREATE TABLE vocabulary (
  id PRIMARY KEY,
  word VARCHAR(100),
  definition TEXT,
  example TEXT,
  difficulty_level VARCHAR(50)
);
```

## State Management

### Frontend State
```
Word Component State:
├── word (current word)
├── sentence (user input)
├── feedback (AI response)
├── loading (fetch state)
├── submitting (submit state)
└── showFeedback (UI state)

Dashboard Component State:
├── summary (API response)
└── loading (fetch state)
```

### Backend State
```
In-Memory Storage:
└── submission_history (List of submissions)

Production (Database):
├── users table
├── submissions table
└── vocabulary table
```

## n8n Workflow Steps

### Node 1: Webhook
- Listen for POST requests
- Path: `/webhook/sentence-validation`
- Return input as is

### Node 2: OpenAI Integration
- Model: gpt-3.5-turbo
- System prompt: "You are an English teacher..."
- User message: Includes word and sentence
- Response format: JSON string

### Node 3: Function Node
- Parse OpenAI response
- Extract: score, level, suggestion, corrected_sentence
- Handle errors

### Node 4: Webhook Response
- Return parsed JSON to backend
- Set status code: 200

## Error Handling

### Frontend Error Handling
```
Try {
  ├── Fetch word/summary
  ├── Submit sentence
  └── Handle response
} Catch {
  ├── Network errors
  ├── API errors
  ├── Display user-friendly message
  └── Log to console
}
```

### Backend Error Handling
```
Try {
  ├── Get word
  ├── Call n8n
  ├── Parse response
  └── Store history
} Catch {
  ├── n8n unavailable → Use fallback
  ├── API error → Return error response
  ├── Invalid input → Return 422
  └── Server error → Return 500
}
```

## Performance Considerations

### Frontend Optimization
- ✅ Code splitting (per-page)
- ✅ CSS Modules (no global conflicts)
- ✅ Image optimization (next/image)
- ✅ Lazy loading (React.lazy)

### Backend Optimization
- ✅ In-memory word list (fast access)
- ✅ Async operations
- ✅ Webhook caching
- ✅ Connection pooling

### Scaling Strategy
1. **Database**: Replace in-memory with PostgreSQL
2. **Cache**: Add Redis for hot data
3. **API**: Add API rate limiting
4. **Frontend**: Deploy to CDN (Vercel/Cloudflare)
5. **Backend**: Scale with load balancer
6. **n8n**: Dedicated instance or cluster

## Security Architecture

### Frontend Security
- ✅ CORS for API calls
- ✅ Input validation
- ✅ XSS protection (React default)
- ✅ CSRF protection (axios headers)

### Backend Security
- ✅ CORS configuration
- ✅ Input validation (Pydantic)
- ✅ Rate limiting (add middleware)
- ✅ Authentication (JWT - add later)
- ✅ HTTPS only (production)

### n8n Security
- ✅ API key management
- ✅ Webhook authentication
- ✅ Environment variables
- ✅ TLS/SSL encryption

## Monitoring & Logging

### Frontend Metrics
- Page load time
- API response time
- User interactions
- Error rates

### Backend Metrics
- API endpoint latency
- n8n webhook response time
- Error types and frequencies
- Submission volume

### Logging
```python
# Backend logging
import logging
logger = logging.getLogger(__name__)
logger.info("Event message")
logger.error("Error occurred")
```

```typescript
// Frontend logging
console.log("Event message");
console.error("Error occurred");
```

---

For more details, see README.md and SETUP.md
