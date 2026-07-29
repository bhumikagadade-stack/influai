import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import IsolationForest

def preprocess_and_clean_data(posts_data: list[dict]):
    """
    Step 5 & 6 of Analysis Pipeline:
    - Normalizes post metrics
    - Removes outliers using Isolation Forest / Z-score filter
    - Extracts temporal and structural features
    """
    if not posts_data:
        raise ValueError("No post data provided for ML pipeline processing.")

    df = pd.DataFrame(posts_data)

    # Ensure required columns exist with defaults
    required_cols = {
        'caption': '',
        'publishedAt': '2026-01-01T00:00:00Z',
        'postType': 'VIDEO',
        'length': 100,
        'hashtagCount': 3,
        'visualPattern': 'Talking Head',
        'impressions': 1000,
        'reach': 800,
        'likes': 50,
        'comments': 5,
        'shares': 2,
        'saves': 5,
        'engagementRate': 5.0,
        'viralScore': 50.0
    }

    for col, default_val in required_cols.items():
        if col not in df.columns:
            df[col] = default_val

    # Feature Engineering
    df['publishedAt'] = pd.to_datetime(df['publishedAt'])
    df['hourOfDay'] = df['publishedAt'].dt.hour
    df['dayOfWeek'] = df['publishedAt'].dt.day_name()
    df['dayOfWeekNum'] = df['publishedAt'].dt.dayofweek
    df['captionLength'] = df['caption'].fillna('').apply(len)
    df['hashtagCount'] = df['hashtagCount'].fillna(0).astype(int)

    # Calculate engagement rate if missing
    df['totalInteractions'] = df['likes'] + df['comments'] + df['shares'] + df['saves']
    df['engagementRateCalculated'] = np.where(
        df['reach'] > 0,
        (df['totalInteractions'] / df['reach']) * 100,
        df['engagementRate']
    )

    # Outlier Removal using Isolation Forest (Step 6)
    features_for_outlier = ['impressions', 'reach', 'likes', 'totalInteractions', 'viralScore']
    iso_forest = IsolationForest(contamination=0.05, random_state=42)
    
    # Fill any NaNs
    df[features_for_outlier] = df[features_for_outlier].fillna(0)
    
    # Predict outliers (-1 = outlier, 1 = inlier)
    df['is_inlier'] = iso_forest.fit_predict(df[features_for_outlier])
    
    # Filter out extreme anomalies unless dataframe is too small
    if len(df[df['is_inlier'] == 1]) >= 10:
        cleaned_df = df[df['is_inlier'] == 1].copy()
    else:
        cleaned_df = df.copy()

    # Normalization (Step 5)
    scaler = StandardScaler()
    scaled_features = ['captionLength', 'hashtagCount', 'hourOfDay', 'engagementRateCalculated', 'viralScore']
    scaled_matrix = scaler.fit_transform(cleaned_df[scaled_features])
    
    for i, col in enumerate(scaled_features):
        cleaned_df[f'norm_{col}'] = scaled_matrix[:, i]

    return cleaned_df, df
