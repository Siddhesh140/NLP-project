def rank_candidates(scores: dict) -> list[dict]:
    sorted_items = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    
    results = []
    for rank, (filename, score) in enumerate(sorted_items, 1):
        results.append({
            "rank": rank,
            "candidate": filename,
            "score": round(score, 2),
            "match_percent": int(round(score * 100)),
        })
    
    return results