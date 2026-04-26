from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from typing import List

from src.parser import parse_uploaded_file
from src.preprocess import preprocess_all, clean_text
from src.scorer import TFIDFScorer, EmbeddingScorer
from src.ranker import rank_candidates
from src.extractor import add_skills


embedding_scorer = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global embedding_scorer
    embedding_scorer = EmbeddingScorer()
    yield


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/screen")
def screen(
    jd_text: str = Form(...),
    mode: str = Form(...),
    top_n: int = Form(10),
    skills: bool = Form(False),
    resumes: List[UploadFile] = File([]),
):
    parsed_resumes = {}
    for file in resumes:
        try:
            text = parse_uploaded_file(file)
            parsed_resumes[file.filename] = text
        except Exception:
            pass
    
    if not parsed_resumes:
        return {"total": 0, "mode": mode, "results": []}
    
    jd_clean = clean_text(jd_text)
    preprocessed_resumes = preprocess_all(parsed_resumes)
    
    scores = {}
    
    if mode in ("tfidf", "both"):
        tfidf_scorer = TFIDFScorer()
        tfidf_scores = tfidf_scorer.fit_score(jd_clean, preprocessed_resumes)
        if mode == "tfidf":
            scores = tfidf_scores
        else:
            for k, v in tfidf_scores.items():
                scores[k] = scores.get(k, []) + [v]
    
    if mode == "embedding" or mode == "both":
        emb_scores = embedding_scorer.fit_score(jd_clean, preprocessed_resumes)
        if mode == "embedding":
            scores = emb_scores
        else:
            for k, v in emb_scores.items():
                scores[k] = scores.get(k, []) + [v]
    
    if mode == "both":
        scores = {k: sum(v) / len(v) for k, v in scores.items()}
    
    results = rank_candidates(scores)
    
    if skills:
        results = add_skills(results, parsed_resumes)
    
    results = results[:top_n]
    
    return {
        "total": len(parsed_resumes),
        "mode": mode,
        "results": results,
    }