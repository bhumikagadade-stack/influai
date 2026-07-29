from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional, Any
import logging

from pipeline.preprocessing import preprocess_and_clean_data
from pipeline.clustering import run_kmeans_clustering
from pipeline.feature_importance import calculate_feature_importance
from pipeline.insights import generate_insights_and_recommendations

app = FastAPI(title="Influde AI - Viral Pattern Detector ML Service", version="1.0.0")

class PostItem(BaseModel):
    id: str
    caption: Optional[str] = ""
    publishedAt: str
    postType: str
    length: Optional[int] = 0
    hashtagCount: Optional[int] = 0
    visualPattern: Optional[str] = "Standard"
    impressions: int = 0
    reach: int = 0
    likes: int = 0
    comments: int = 0
    shares: int = 0
    saves: int = 0
    engagementRate: float = 0.0
    viralScore: float = 0.0

class AnalysisRequest(BaseModel):
    userId: str
    socialAccountId: str
    posts: List[PostItem]

@app.get("/")
def health_check():
    return {"status": "ok", "service": "Viral Pattern Detector ML Pipeline", "version": "1.0.0"}

@app.post("/analyze")
def analyze_viral_patterns(payload: AnalysisRequest):
    """
    Executes the ML Analysis Pipeline:
    1. Normalization & Outlier Removal
    2. K-Means Clustering
    3. Feature Importance Ranking
    4. Confidence Score & Actionable Recommendations
    """
    if not payload.posts:
        raise HTTPException(status_code=400, detail="Post collection cannot be empty.")

    try:
        posts_dicts = [p.model_dump() for p in payload.posts]
        
        # 1. Preprocess & Outlier Removal (Steps 5 & 6)
        cleaned_df, raw_df = preprocess_and_clean_data(posts_dicts)
        
        # 2. K-Means Clustering (Step 7)
        clustered_df, cluster_summary = run_kmeans_clustering(cleaned_df, n_clusters=3)
        
        # 3. Feature Importance Ranking (Step 8)
        feature_importance = calculate_feature_importance(clustered_df)
        
        # 4. Insights & Confidence Score (Steps 8, 9, 10)
        insights = generate_insights_and_recommendations(clustered_df, feature_importance)

        # 5. Build cluster scatter visualization payload
        scatter_points = []
        for _, row in clustered_df.iterrows():
            scatter_points.append({
                "id": str(row['id']),
                "hourOfDay": int(row['hourOfDay']),
                "reach": int(row['reach']),
                "viralScore": round(float(row['viralScore']), 1),
                "clusterName": str(row['clusterName']),
                "postType": str(row['postType'])
            })

        return {
            "status": "SUCCESS",
            "confidenceScore": insights["confidenceScore"],
            "bestPostingTime": insights["bestPostingTime"],
            "bestWeekday": insights["bestWeekday"],
            "bestCaptionLength": insights["bestCaptionLength"],
            "bestHashtagCount": insights["bestHashtagCount"],
            "bestContentType": insights["bestContentType"],
            "bestVisualPattern": insights["bestVisualPattern"],
            "clusterData": {
                "clusters": cluster_summary,
                "scatterPoints": scatter_points
            },
            "featureImportance": feature_importance,
            "recommendations": insights["recommendations"]
        }

    except Exception as e:
        logging.error(f"ML Pipeline execution failed: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"ML Pipeline Error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
