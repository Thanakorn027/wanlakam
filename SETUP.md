# Worddee.ai - Setup & Development Guide

## Quick Start (5 minutes)

### 1. Start Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```
Backend runs on: http://localhost:8000

### 2. Start Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:3000

### 3. Visit http://localhost:3000 🎉

## Detailed Setup

### System Requirements
- **Node.js**: 18.x or higher
- **Python**: 3.9 or higher
- **npm/yarn**: Latest version
- **macOS/Linux/Windows**: All supported

### Frontend Installation (Next.js)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

**Available Scripts:**
- `npm run dev` - Start development server with hot reload
- `npm run build` - Create optimized production build
- `npm start` - Run production server
- `npm run lint` - Run ESLint

### Backend Installation (FastAPI)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# macOS/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env

# Start server
python main.py
```

**Server will start at:** http://localhost:8000
**API Documentation:** http://localhost:8000/docs (Swagger UI)
**Alternative docs:** http://localhost:8000/redoc (ReDoc)

### n8n Setup (Optional - For AI Integration)

#### Using Docker (Recommended)
```bash
# Pull n8n image
docker pull n8n

# Run n8n container
docker run -d --name n8n -p 5678:5678 n8n

# Access n8n at http://localhost:5678
```

#### Manual Setup
1. Download from https://n8n.io/
2. Install and run
3. Access at http://localhost:5678

#### Configure Workflow

1. Open http://localhost:5678
2. Create a new workflow
3. Add nodes as shown in `n8n-workflow.json`
4. Set OpenAI API credentials
5. Deploy the workflow
6. Copy webhook URL to backend `.env`

## Project Structure Details

### Frontend (`/frontend`)
```
frontend/
├── app/
│   ├── page.tsx              # Home page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── word-of-the-day/
│   │   └── page.tsx          # Challenge page
│   └── dashboard/
│       └── page.tsx          # Dashboard page
├── components/               # Reusable React components
│   ├── Feedback.tsx
│   └── ProgressChart.tsx
├── styles/                   # CSS Modules
│   ├── home.module.css
│   ├── word-of-the-day.module.css
│   ├── dashboard.module.css
│   ├── feedback.module.css
│   └── progress-chart.module.css
├── lib/                      # Utilities
├── package.json
├── tsconfig.json
└── next.config.js
```

### Backend (`/backend`)
```
backend/
├── main.py                   # FastAPI application
├── requirements.txt          # Python dependencies
└── .env.example             # Environment template
```

## API Reference

### Endpoints

#### 1. Get Random Word
```
GET /api/word
Response Status: 200
Response Body:
{
  "id": "word_001",
  "word": "serendipity",
  "definition": "The occurrence of events by chance in a happy or beneficial way",
  "example": "Meeting her at the café was pure serendipity."
}
```

#### 2. Validate Sentence
```
POST /api/validate-sentence
Request Body:
{
  "word": "serendipity",
  "sentence": "I had a serendipitous encounter with my friend."
}
Response Status: 200
Response Body:
{
  "score": 8.5,
  "level": "Intermediate",
  "suggestion": "Try using more complex sentence structures.",
  "corrected_sentence": "I had a serendipitous encounter with my friend."
}
```

#### 3. Get Learning Summary
```
GET /api/summary
Response Status: 200
Response Body:
{
  "total_sentences": 15,
  "average_score": 7.5,
  "level_distribution": {
    "Beginner": 3,
    "Intermediate": 8,
    "Advanced": 4
  },
  "weekly_progress": [
    {"date": "2024-12-05", "score": 7.2},
    {"date": "2024-12-06", "score": 7.8}
  ]
}
```

#### 4. Health Check
```
GET /health
Response Status: 200
Response Body:
{
  "status": "healthy"
}
```

## Workflow

### User Journey

1. **Visit Home Page** → http://localhost:3000
2. **Click "Word of the Day"** → Get random word
3. **Type Sentence** → Using the word
4. **Click "Check Sentence"** → Submit to backend
5. **Backend validates** → Calls n8n webhook (if available)
6. **Receive AI Feedback** → Score, suggestions, corrections
7. **View Dashboard** → Track progress over time

### Data Flow

```
Frontend (Next.js)
    ↓
Backend (FastAPI)
    ↓
n8n (Workflow Automation)
    ↓
OpenAI API (GPT-3.5-turbo)
    ↓
Response → Backend → Frontend
```

## Testing

### Manual Testing

1. **Test Home Page**
   - Visit http://localhost:3000
   - Click navigation cards

2. **Test Word Challenge**
   - Click "Word of the Day"
   - Type any sentence using the word
   - Click "Check Sentence"
   - View feedback

3. **Test Dashboard**
   - Click "Dashboard"
   - Should show statistics
   - (Will be empty until you submit sentences)

4. **Test API Directly**

```bash
# Get a word
curl http://localhost:8000/api/word

# Get summary (will work without n8n)
curl http://localhost:8000/api/summary

# Check health
curl http://localhost:8000/health
```

### Testing with n8n

```bash
# Validate sentence (requires n8n and OpenAI key)
curl -X POST http://localhost:8000/api/validate-sentence \
  -H "Content-Type: application/json" \
  -d '{
    "word": "serendipity",
    "sentence": "Meeting her was serendipity."
  }'
```

## Troubleshooting

### Problem: "Cannot GET /api/word"
- ✅ Check backend is running on http://localhost:8000
- ✅ Check no CORS errors in browser console
- ✅ Verify port 8000 is not used by another application

### Problem: "Network Error" when submitting
- ✅ Ensure backend server is running
- ✅ Check API_URL in frontend configuration
- ✅ Verify CORS headers are correct

### Problem: n8n webhook not working
- ✅ Ensure n8n is running on http://localhost:5678
- ✅ Check webhook URL in backend .env file
- ✅ Verify OpenAI API key is configured in n8n
- ✅ Check n8n workflow is deployed

### Problem: "Module not found" (Python)
- ✅ Ensure virtual environment is activated
- ✅ Run `pip install -r requirements.txt` again
- ✅ Check Python version is 3.9+

### Problem: Frontend won't start
- ✅ Ensure Node.js 18+ is installed
- ✅ Run `npm install` again
- ✅ Check port 3000 is not in use
- ✅ Clear `.next` folder and reinstall

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (.env)
```
N8N_WEBHOOK_URL=http://localhost:5678/webhook/sentence-validation
FASTAPI_ENV=development
```

## Performance Tips

### Frontend Optimization
- Images: Use next/image for automatic optimization
- Code splitting: Next.js does this automatically
- CSS: CSS Modules for scoped styling

### Backend Optimization
- Add caching for word list
- Implement pagination for history
- Use async operations

## Security Considerations

### Before Production:
1. ✅ Remove default CORS allow_origins=["*"]
2. ✅ Add authentication (JWT tokens)
3. ✅ Use HTTPS only
4. ✅ Validate all user inputs
5. ✅ Rate limit API endpoints
6. ✅ Add environment variable validation
7. ✅ Use database instead of in-memory storage

## Deployment

### Deploy Frontend to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel
```

### Deploy Backend to Heroku
```bash
# Create Procfile
echo "web: gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app" > Procfile

# Deploy with Heroku CLI
heroku create
git push heroku main
```

## Development Best Practices

### Frontend
- Use TypeScript for type safety
- Follow component composition patterns
- Use CSS Modules for styling
- Implement error boundaries
- Add loading states

### Backend
- Use Pydantic models for validation
- Add proper logging
- Document endpoints with docstrings
- Use environment variables for config
- Handle exceptions gracefully

## Additional Resources

- **Next.js**: https://nextjs.org/docs
- **FastAPI**: https://fastapi.tiangolo.com/
- **n8n**: https://docs.n8n.io/
- **Recharts**: https://recharts.org/
- **TypeScript**: https://www.typescriptlang.org/docs/

## Support & Help

1. Check README.md for overview
2. Review this SETUP.md file
3. Check API documentation at http://localhost:8000/docs
4. Review browser console for frontend errors
5. Check terminal output for backend errors

## Next Steps

1. ✅ Set up development environment
2. ✅ Install all dependencies
3. ✅ Run frontend and backend
4. ✅ Test all API endpoints
5. ✅ Configure n8n (optional)
6. ✅ Test user workflows
7. ✅ Deploy to production

Good luck! 🚀
