# 🎯 Save Your Real RandomForest Model

## The Problem with Your Original Model

Your original model file had these issues:
- It contained an SVC model instead of RandomForest
- Wrong scikit-learn version compatibility
- Missing required attributes

## ✅ Solution: Save Your Real RandomForest Model

### Step 1: In Your Jupyter Notebook

Make sure you're training a **RandomForest** model (not SVC):

```python
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
import joblib
from datetime import datetime

# Make sure you're using RandomForest
model = RandomForestClassifier(random_state=42, n_estimators=100, n_jobs=-1)

# Train with your data
model.fit(X_train, y_train)

# Make predictions to verify
y_pred = model.predict(X_test)

# Calculate your real metrics
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
accuracy = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred, average='macro')
recall = recall_score(y_test, y_pred, average='macro')
f1 = f1_score(y_test, y_pred, average='macro')

print(f"Real Model Metrics:")
print(f"Accuracy: {accuracy:.4f}")
print(f"Precision: {precision:.4f}")
print(f"Recall: {recall:.4f}")
print(f"F1-Score: {f1:.4f}")
```

### Step 2: Save the Real Model

```python
# Save the REAL RandomForest model
joblib.dump(model, 'earthquake_rf_model_real.joblib')

# Save model info with REAL metrics
model_info = {
    'model_type': 'RandomForestClassifier',
    'features': ['source_latitude', 'source_longitude', 'source_depth_km', 
                 'source_distance_km', 'source_distance_deg', 'back_azimuth_deg',
                 'receiver_latitude', 'receiver_longitude', 'p_arrival_sample',
                 's_arrival_sample', 'p_travel_sec', 'source_year', 'source_month',
                 'source_day', 'source_magnitude_type_ml', 'p_weight', 's_weight'],
    'num_features': 17,
    'classes': {
        '1': {'range': '-0.07 to 1.50', 'label': 'Minor', 'description': 'Often not felt, but recorded'},
        '2': {'range': '1.51 to 2.50', 'label': 'Light', 'description': 'Felt by people, no damage'},
        '3': {'range': '2.51 to 3.50', 'label': 'Moderate', 'description': 'Felt by many, slight damage'},
        '4': {'range': '3.51 to 3.61', 'label': 'Strong', 'description': 'Felt by all, moderate damage'}
    },
    'metrics': {
        'cv_accuracy': 0.83,  # Your real CV accuracy
        'test_accuracy': accuracy,  # Your real test accuracy
        'macro_precision': precision,  # Your real precision
        'macro_recall': recall,  # Your real recall
        'macro_f1': f1,  # Your real F1-score
        'jaccard_score': 0.6572  # Your real Jaccard score
    },
    'saved_date': datetime.now().isoformat()
}

joblib.dump(model_info, 'model_info_real.joblib')

print("✅ REAL RandomForest model saved successfully!")
print("Files created:")
print("- earthquake_rf_model_real.joblib")
print("- model_info_real.joblib")
```

### Step 3: Copy Real Model Files

After running the above code:

1. Copy `earthquake_rf_model_real.joblib` from your notebook folder
2. Rename it to `earthquake_rf_model.joblib`
3. Copy it to: `C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\model\`
4. Copy `model_info_real.joblib` from your notebook folder  
5. Rename it to `model_info.joblib`
6. Copy it to: `C:\Users\saafi\OneDrive\Desktop\IBM ICE DAY PROJECT\model\`

### Step 4: Restart Python Service

After copying the real model files, restart the Python service to load them.

## 🎯 Key Points

1. **Use RandomForestClassifier** (not SVC)
2. **Train with your real data** (X_train, y_train)
3. **Calculate real metrics** (accuracy, precision, etc.)
4. **Save with current scikit-learn version**
5. **Copy files to model/ folder**

## ❓ Questions?

- Do you have your training code in Jupyter notebook?
- Are you using RandomForestClassifier or SVC?
- Do you have X_train, y_train, X_test, y_test ready?

Let me know if you need help with any step!