from sklearn.feature_extraction.text import TfidfVectorizer
from sentence_transformers import SentenceTransformer
import numpy as np
from typing import Dict


class TFIDFScorer:
    def fit_score(self, jd_text: str, resume_texts: dict) -> dict:
        vectorizer = TfidfVectorizer()
        
        all_texts = [jd_text] + list(resume_texts.values())
        tfidf_matrix = vectorizer.fit_transform(all_texts)
        
        jd_vector = tfidf_matrix[0]
        resume_vectors = tfidf_matrix[1:]
        
        scores = {}
        for i, (filename, _) in enumerate(resume_texts.items()):
            score = jd_vector.dot(resume_vectors[i].T).toarray()[0][0]
            scores[filename] = float(score)
        
        return scores


class EmbeddingScorer:
    def __init__(self, model_name: str = "all-MiniLM-L6-v2"):
        self.model_name = model_name
        self.model = SentenceTransformer(model_name)
    
    def fit_score(self, jd_text: str, resume_texts: dict) -> dict:
        jd_embedding = self.model.encode([jd_text])
        
        resume_list = list(resume_texts.values())
        resume_embeddings = self.model.encode(resume_list)
        
        scores = {}
        for i, filename in enumerate(resume_texts.keys()):
            similarity = self._cosine_similarity(jd_embedding[0], resume_embeddings[i])
            scores[filename] = float(similarity)
        
        return scores
    
    def _cosine_similarity(self, a: np.ndarray, b: np.ndarray) -> float:
        dot = np.dot(a, b)
        norm_a = np.linalg.norm(a)
        norm_b = np.linalg.norm(b)
        return dot / (norm_a * norm_b) if norm_a > 0 and norm_b > 0 else 0.0