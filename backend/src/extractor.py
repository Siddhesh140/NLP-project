import re
from typing import List, Dict

SKILL_KEYWORDS = {
    "python", "java", "javascript", "typescript", "c++", "c#", "ruby", "go", "rust",
    "swift", "kotlin", "scala", "php", "perl", "r", "matlab", "bash", "shell",
    "sql", "nosql", "mongodb", "postgresql", "mysql", "redis", "elasticsearch",
    "aws", "azure", "gcp", "docker", "kubernetes", "terraform", "jenkins",
    "git", "github", "gitlab", "ci/cd", "devops", "mlops",
    "machine learning", "deep learning", "nlp", "natural language processing",
    "computer vision", "neural networks", "tensorflow", "pytorch", "keras",
    "sklearn", "scikit-learn", "pandas", "numpy", "matplotlib", "seaborn",
    "react", "angular", "vue", "node.js", "express", "django", "flask",
    "fastapi", "rest", "graphql", "grpc", "microservices", "api",
    "linux", "unix", "windows", "networking", "security", "encryption",
    "agile", "scrum", "jira", "confluence", "tdd", "bdd", "testing",
    "data structures", "algorithms", "oop", "design patterns",
    "spark", "hadoop", "hive", "kafka", "airflow", "etl", "data engineering",
    "data science", "data analysis", "data visualization", "statistics",
    "product management", "project management", "technical writing",
}


def extract_skills(text: str) -> List[str]:
    text_lower = text.lower()
    found_skills = set()
    
    for skill in SKILL_KEYWORDS:
        pattern = r"\b" + re.escape(skill) + r"\b"
        if re.search(pattern, text_lower):
            found_skills.add(skill.title() if len(skill.split()) == 1 else skill.title())
    
    return sorted(list(found_skills))


def add_skills(results: list[dict], resume_texts: dict) -> list[dict]:
    enriched = []
    for result in results:
        filename = result["candidate"]
        text = resume_texts.get(filename, "")
        skills = extract_skills(text)
        result["skills"] = skills
        enriched.append(result)
    return enriched