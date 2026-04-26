# Resume Screener

A full-stack web application for AI-powered resume screening.

## Backend

```bash
cd backend
pip install -r requirements.txt
python -m spacy download en_core_web_sm
python -m nltk.downloader stopwords
uvicorn main:app --reload --port 8000
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:3000

## Tech Stack

- Frontend: Next.js 14 (App Router) + Tailwind CSS
- Backend: FastAPI (Python)
- NLP: spaCy, NLTK, scikit-learn, sentence-transformers