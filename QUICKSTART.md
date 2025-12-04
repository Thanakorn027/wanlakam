# Worddee.ai - Quick Reference Card

## 🎯 Project At A Glance

**Type**: Full-Stack Web Application
**Purpose**: English Sentence Practice with AI Feedback
**Status**: ✅ Complete and Ready to Run
**Time to First Run**: 5 minutes

---

## 🚀 Start Here (Copy & Paste)

### Step 1: Backend (Terminal 1)
```bash
cd /Users/thanakorn/Downloads/wanlakam/backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```
✅ Backend ready at: http://localhost:8000

### Step 2: Frontend (Terminal 2)
```bash
cd /Users/thanakorn/Downloads/wanlakam/frontend
npm install
npm run dev
```
✅ Frontend ready at: http://localhost:3000

### Step 3: Open Browser
```
http://localhost:3000
```

🎉 **Done!** App is running!

---

## 📖 Documentation Map

| Document | Purpose |
|----------|---------|
| **README.md** | Overview & features |
| **SETUP.md** | Installation guide |
| **API.md** | API specification |
| **ARCHITECTURE.md** | System design |
| **DELIVERY.md** | Project summary |

---

## 📱 Features Quick Links

| Page | URL | What It Does |
|------|-----|-------------|
| Home | `/` | Navigation hub |
| Challenge | `/word-of-the-day` | Practice sentences |
| Dashboard | `/dashboard` | View progress |

---

## 🔌 API Quick Reference

```bash
# Get random word
curl http://localhost:8000/api/word

# Submit sentence for validation
curl -X POST http://localhost:8000/api/validate-sentence \
  -H "Content-Type: application/json" \
  -d '{"word":"serendipity","sentence":"I met my friend by serendipity."}'

# Get statistics
curl http://localhost:8000/api/summary

# Health check
curl http://localhost:8000/health
```

---

## 🛠️ Tech Stack Overview

```
Frontend:  Next.js + React + TypeScript + Recharts
Backend:   FastAPI + Python + Pydantic
AI:        n8n + OpenAI GPT-3.5-turbo
Storage:   In-memory (In-dev) / PostgreSQL (Production)
```

---

## 📊 Key Files

### Frontend
- `frontend/app/page.tsx` - Home page
- `frontend/app/word-of-the-day/page.tsx` - Challenge
- `frontend/app/dashboard/page.tsx` - Stats
- `frontend/components/Feedback.tsx` - AI feedback display
- `frontend/components/ProgressChart.tsx` - Charts

### Backend
- `backend/main.py` - API server
- `backend/requirements.txt` - Dependencies

### Config
- `n8n-workflow.json` - AI workflow
- `docker-compose.yml` - Container setup
- `.env.example` - Environment template

---

## ⚙️ Configuration

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (.env)
```
N8N_WEBHOOK_URL=http://localhost:5678/webhook/sentence-validation
FASTAPI_ENV=development
```

---

## 🧪 Testing Checklist

- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Home page loads
- [ ] Word of the Day page loads
- [ ] Can type and submit a sentence
- [ ] Feedback appears (with or without n8n)
- [ ] Dashboard shows statistics
- [ ] API docs available at localhost:8000/docs

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Port 3000 in use" | `lsof -ti:3000 \| xargs kill -9` |
| "Port 8000 in use" | `lsof -ti:8000 \| xargs kill -9` |
| "Module not found" | `pip install -r requirements.txt` |
| "npm not found" | Install Node.js 18+ |
| "Python not found" | Install Python 3.9+ |
| "Can't connect to API" | Check backend is running |

---

## 📈 Workflow

```
1. User visits localhost:3000
   ↓
2. Click "Word of the Day"
   ↓
3. Read word definition and example
   ↓
4. Type sentence using the word
   ↓
5. Click "Check Sentence"
   ↓
6. Backend calls n8n → OpenAI
   ↓
7. Get AI feedback with score
   ↓
8. View Dashboard to see progress
```

---

## 🎓 Proficiency Levels

```
Beginner       (0-5.9) ████░░░░░░
Intermediate   (6-7.9) ████████░░
Advanced       (8-10)  ██████████
```

---

## 💾 Vocabulary Words (Pre-loaded)

1. Serendipity
2. Ephemeral
3. Eloquent
4. Benevolent
5. Meticulous
6. Nostalgia
7. Perspicacious
8. Ubiquitous

---

## 📦 What's Included

- ✅ 3 frontend pages (Home, Challenge, Dashboard)
- ✅ 4 API endpoints (word, validate, summary, health)
- ✅ 2 React components (Feedback, Chart)
- ✅ AI integration via n8n
- ✅ Data visualization with Recharts
- ✅ Responsive design (mobile-friendly)
- ✅ TypeScript support
- ✅ Docker configuration
- ✅ Complete documentation

---

## 🚀 Deploy

### Frontend (Vercel)
```bash
cd frontend
npm run build
vercel
```

### Backend (Heroku)
```bash
cd backend
heroku create
git push heroku main
```

---

## 📞 Need Help?

1. Check the relevant documentation file
2. Review browser console (F12)
3. Check terminal output
4. Verify environment variables
5. Try restarting services

---

## ✅ Production Checklist

Before deploying to production:

- [ ] Add database (PostgreSQL)
- [ ] Add authentication (JWT)
- [ ] Change CORS settings
- [ ] Add rate limiting
- [ ] Add error logging
- [ ] Set environment variables
- [ ] Use HTTPS
- [ ] Add monitoring
- [ ] Backup strategy
- [ ] Security audit

---

## 🎉 Ready to Start?

**Run this command:**
```bash
cd /Users/thanakorn/Downloads/wanlakam
ls -la
```

Then follow the "Start Here" section above!

---

**Happy learning! 🚀**

For full details, see README.md and other documentation files.

Last Updated: December 5, 2024
