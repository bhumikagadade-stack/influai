import pandas as pd
import numpy as np
from sklearn.cluster import KMeans

def run_kmeans_clustering(df: pd.DataFrame, n_clusters: int = 3):
    """
    Step 7 of Analysis Pipeline:
    - Clusters posts into performance categories using K-Means.
    - Computes cluster centroids and performance distribution.
    """
    feature_cols = ['norm_engagementRateCalculated', 'norm_viralScore', 'norm_captionLength', 'norm_hashtagCount']
    
    # Adjust n_clusters if dataset is small
    n_samples = len(df)
    actual_clusters = min(n_clusters, max(1, n_samples))

    kmeans = KMeans(n_clusters=actual_clusters, random_state=42, n_init=10)
    df['cluster'] = kmeans.fit_predict(df[feature_cols])

    # Rank clusters by average viral score
    cluster_means = df.groupby('cluster')['viralScore'].mean().sort_values(ascending=False)
    
    cluster_names = {}
    cluster_labels_ordered = ["Viral Breakout Hits", "Consistent Performers", "Underperforming Content"]
    
    for idx, (cluster_id, avg_score) in enumerate(cluster_means.items()):
        name = cluster_labels_ordered[idx] if idx < len(cluster_labels_ordered) else f"Cluster {idx + 1}"
        cluster_names[cluster_id] = name

    df['clusterName'] = df['cluster'].map(cluster_names)

    # Compute summary breakdown for frontend charts
    clusters_summary = []
    for cluster_id in range(actual_clusters):
        c_df = df[df['cluster'] == cluster_id]
        if c_df.empty:
            continue
            
        clusters_summary.append({
            "clusterId": int(cluster_id),
            "name": cluster_names.get(cluster_id, f"Cluster {cluster_id}"),
            "count": int(len(c_df)),
            "percentage": round(float((len(c_df) / n_samples) * 100), 1),
            "avgViralScore": round(float(c_df['viralScore'].mean()), 2),
            "avgReach": int(c_df['reach'].mean()),
            "avgEngagementRate": round(float(c_df['engagementRateCalculated'].mean()), 2),
            "topContentType": str(c_df['postType'].mode()[0]) if not c_df['postType'].empty else "VIDEO",
            "topVisualPattern": str(c_df['visualPattern'].mode()[0]) if not c_df['visualPattern'].empty else "Talking Head"
        })

    return df, clusters_summary
