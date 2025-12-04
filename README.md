# Worddee.ai - English Sentence Practice Platform

A full-stack web application built with **Next.js**, **FastAPI**, and **n8n** for practicing English sentence construction with AI-powered feedback and scoring.

## 🎯 Project Overview

Worddee.ai is an interactive platform that helps users improve their English writing skills by:
- Receiving a daily random vocabulary word
- Creating sentences using the word
- Getting AI-powered feedback with grammar corrections and improvement suggestions
- Tracking progress through a comprehensive dashboard with data visualization

## 📋 Features

### ✨ Main Features
1. **Word of the Day Challenge** - Get random vocabulary words and create sentences
2. **AI Feedback & Scoring** - Automatic grammar checking and proficiency scoring
3. **Learning Dashboard** - Visual progress tracking with charts and statistics
4. **Responsive Design** - Works on desktop, tablet, and mobile devices

### 📊 Dashboard Metrics
- Total sentences written
- Average proficiency score
- Level distribution (Beginner/Intermediate/Advanced)
- Weekly progress visualization

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Recharts** - Data visualization library
- **CSS Modules** - Scoped styling

### Backend
- **FastAPI** - Python web framework
- **Pydantic** - Data validation
- **CORS** - Cross-origin resource sharing

### AI Integration
- **n8n** - Workflow automation platform
- **OpenAI API** - GPT-3.5 Turbo for AI grading
- **Webhook** - Real-time communication between services

## 📦 Project Structure

```
wanlakam/
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App router pages
│   │   ├── page.tsx        # Home page
│   │   ├── layout.tsx      # Root layout
│   │   ├── globals.css     # Global styles
│   │   ├── word-of-the-day/
│   │   │   └── page.tsx    # Challenge page
│   │   └── dashboard/
│   │       └── page.tsx    # Dashboard page
│   ├── components/          # React components
│   │   ├── Feedback.tsx    # AI feedback display
│   │   └── ProgressChart.tsx # Chart visualization
│   ├── styles/             # CSS modules
│   ├── lib/                # Utility functions
│   ├── package.json
│   ├── tsconfig.json
│   └── next.config.js
│
├── backend/                 # FastAPI backend application
│   ├── main.py            # FastAPI application
│   ├── requirements.txt    # Python dependencies
│   └── .env.example       # Environment variables template
│
├── n8n-workflow.json       # n8n workflow configuration
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm/yarn
- Python 3.9+
- Docker (for n8n) - Optional
- OpenAI API key (for n8n integration)

### Installation

#### 1. Clone the Repository
```bash
cd /Users/thanakorn/Downloads/wanlakam
```

#### 2. Frontend Setup
```bash
cd frontend
npm install
# or
yarn install
```

#### 3. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
```

#### 4. n8n Setup (Optional - For AI Integration)
```bash
docker pull n8n
docker run -d --name n8n -p 5678:5678 n8n
# Access n8n at http://localhost:5678
```

Then import the `n8n-workflow.json` file into n8n and configure your OpenAI API key.

### Running the Application

#### Terminal 1 - Backend
```bash
cd backend
source venv/bin/activate
python main.py
# API will be available at http://localhost:8000
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
# App will be available at http://localhost:3000
```

#### Terminal 3 - n8n (if using AI integration)
```bash
docker start n8n
# Access at http://localhost:5678
```

## 🔌 API Endpoints

### Backend API (FastAPI)

#### Get Random Word
```
GET /api/word
Response: { id, word, definition, example }
```

#### Validate Sentence
```
POST /api/validate-sentence
Body: { word: string, sentence: string }
Response: { score: 0-10, level: string, suggestion: string, corrected_sentence: string }
```

#### Get Learning Summary
```
GET /api/summary
Response: { 
  total_sentences: number,
  average_score: number,
  level_distribution: { Beginner, Intermediate, Advanced },
  weekly_progress: [ { date, score } ]
}
```

#### Health Check
```
GET /health
Response: { status: "healthy" }
```

## 📱 Frontend Pages

### Home Page (/)
- Welcome screen with project introduction
- Navigation cards to Word of the Day and Dashboard

### Word of the Day (/word-of-the-day)
- Display random vocabulary word with definition and example
- Text area for user to input a sentence
- Submit button to check the sentence
- Real-time AI feedback with score, suggestions, and corrections

### Dashboard (/dashboard)
- Total sentences written counter
- Average proficiency score
- Weekly progress line chart
- Level distribution cards (Beginner/Intermediate/Advanced)
- Refresh button to update statistics

## 🤖 AI Feedback System

### n8n Workflow
The n8n workflow performs the following steps:

1. **Webhook Trigger** - Receives sentence validation requests
2. **OpenAI Integration** - Sends word and sentence to GPT-3.5-turbo
3. **Response Processing** - Parses AI feedback into structured JSON
4. **Webhook Response** - Returns formatted feedback to frontend

### Feedback Response Format
```json
{
  "score": 8.5,
  "level": "Intermediate",
  "suggestion": "Try using more complex sentence structures.",
  "corrected_sentence": "The renovated airport runway now serves commercial flights efficiently."
}
```

## 🎨 UI Components

### Feedback Component
Displays AI feedback with:
- Score visualization (circular progress indicator)
- Proficiency level
- Suggestions for improvement
- Corrected sentence example

### Progress Chart Component
Recharts-based line chart showing:
- Daily average scores
- 7-day historical data
- Interactive tooltips

## 🔧 Configuration

### Environment Variables

#### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

#### Backend (.env)
```
N8N_WEBHOOK_URL=http://localhost:5678/webhook/sentence-validation
FASTAPI_ENV=development
```

## 📈 Features in Detail

### Word Database
Pre-loaded with 8 high-value vocabulary words:
- Serendipity
- Ephemeral
- Eloquent
- Benevolent
- Meticulous
- Nostalgia
- Perspicacious
- Ubiquitous

### Scoring Algorithm
The system scores sentences based on:
- ✅ Correct word usage
- ✅ Sentence length (8-22 words optimal)
- ✅ Proper punctuation
- ✅ Grammar and structure

### Proficiency Levels
- **Beginner** (0-5.9/10) - Basic sentence construction
- **Intermediate** (6.0-7.9/10) - Good grammar with room for improvement
- **Advanced** (8.0-10/10) - Excellent sentence structure and vocabulary

## 🧪 Testing

### Test Frontend Pages
1. Visit http://localhost:3000
2. Navigate to Word of the Day
3. Create a sentence and submit
4. View feedback
5. Navigate to Dashboard to see statistics

### Test API Endpoints
```bash
# Get a random word
curl http://localhost:8000/api/word

# Validate a sentence (requires n8n running)
curl -X POST http://localhost:8000/api/validate-sentence \
  -H "Content-Type: application/json" \
  -d '{
    "word": "serendipity",
    "sentence": "I had a serendipitous encounter with my old friend."
  }'

# Get summary statistics
curl http://localhost:8000/api/summary
```

## 🐛 Troubleshooting

### Frontend won't connect to backend
- Ensure backend is running on http://localhost:8000
- Check CORS settings in FastAPI
- Verify no firewall is blocking port 8000

### n8n webhook returns 404
- Ensure n8n is running
- Verify webhook URL in backend .env matches n8n webhook path
- Check n8n workflow is deployed and active

### OpenAI API errors
- Verify API key is set in n8n credentials
- Check API quota hasn't been exceeded
- Ensure n8n has internet connectivity

### CORS errors
- CORS is enabled for all origins in backend
- If issues persist, adjust CORS settings in main.py

## 📝 Database Notes

Currently, the backend uses **in-memory storage** for user submissions. For production:

1. Replace submission_history list with a database
2. Recommended: PostgreSQL + SQLAlchemy ORM
3. Add user authentication and sessions
4. Implement data persistence

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist folder to Vercel or Netlify
```

### Backend (Heroku/Railway)
```bash
cd backend
# Create Procfile: web: gunicorn -w 4 -k uvicorn.workers.UvicornWorker main:app
pip install gunicorn
```

### n8n (Docker/Self-hosted)
```bash
docker run -d -p 5678:5678 \
  -e N8N_BASIC_AUTH_ACTIVE=true \
  -e N8N_BASIC_AUTH_USER=admin \
  -e N8N_BASIC_AUTH_PASSWORD=password \
  n8n
```

## 📄 License

MIT License - Feel free to use this project for educational and commercial purposes.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review error logs in browser console and terminal
3. Verify all services are running
4. Check environment variables are set correctly

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [n8n Documentation](https://docs.n8n.io/)
- [Recharts Examples](https://recharts.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🎉 Next Steps

1. ✅ Set up development environment
2. ✅ Run frontend and backend locally
3. ✅ Configure n8n with OpenAI API
4. ✅ Test all pages and features
5. ✅ Deploy to production
6. ✅ Gather user feedback and iterate

---

**Happy Learning! 🚀**

Built with ❤️ for English learners worldwide.
