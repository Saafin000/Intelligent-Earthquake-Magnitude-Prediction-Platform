# COMPLETE RANDOMFOREST TRAINING AND SAVING CODE
# Run this entire code in your Jupyter notebook

# Import necessary libraries
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import KFold, cross_val_score
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, jaccard_score, confusion_matrix
import warnings
import joblib
import pickle
from datetime import datetime

# Ignore warnings to keep output clean
warnings.filterwarnings("ignore")

# Define the model
model = RandomForestClassifier(random_state=42, n_estimators=100, n_jobs=-1)

# K-Fold Cross-Validation
kf = KFold(n_splits=5, shuffle=True, random_state=42)
cv_results = cross_val_score(model, X, y, cv=kf, scoring='accuracy')
print("Cross-Validation Accuracy: {:.2f} ± {:.2f}".format(cv_results.mean(), cv_results.std()))

# Fit the model on training data (ensure X_train and y_train are defined)
model.fit(X_train, y_train)

# Make predictions on test data (ensure X_test and y_test are defined)
y_pred = model.predict(X_test)

# Evaluate performance metrics
accuracy = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred, average='macro', zero_division=1)
recall = recall_score(y_test, y_pred, average='macro', zero_division=1)
f1 = f1_score(y_test, y_pred, average='macro', zero_division=1)
jaccard = jaccard_score(y_test, y_pred, average='macro', zero_division=1)
conf_matrix = confusion_matrix(y_test, y_pred)

# Print summary metrics
print(f"Test Accuracy: {accuracy:.4f}")
print(f"Macro Precision: {precision:.4f}")
print(f"Macro Recall: {recall:.4f}")
print(f"Macro F1-Score: {f1:.4f}")
print(f"Jaccard Similarity Score: {jaccard:.4f}")
print("Confusion Matrix:\n", conf_matrix)

print("\n" + "="*50)
print("🔄 SAVING YOUR REAL MODEL...")
print("="*50)

# Save the trained RandomForest model
joblib.dump(model, 'earthquake_rf_model.joblib')

# Also save as pickle (backup)
with open('earthquake_rf_model.pkl', 'wb') as f:
    pickle.dump(model, f)

# Save model metadata with your REAL metrics
model_info = {
    'model_type': 'RandomForestClassifier',
    'n_estimators': 100,
    'random_state': 42,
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
        'cv_accuracy': float(cv_results.mean()),
        'cv_std': float(cv_results.std()),
        'test_accuracy': float(accuracy),
        'macro_precision': float(precision),
        'macro_recall': float(recall),
        'macro_f1': float(f1),
        'jaccard_score': float(jaccard)
    },
    'confusion_matrix': conf_matrix.tolist(),
    'training_samples': len(X_train),
    'test_samples': len(X_test),
    'saved_date': datetime.now().isoformat()
}

joblib.dump(model_info, 'model_info.joblib')

print("\n" + "="*60)
print("✅ YOUR REAL RANDOMFOREST MODEL SAVED SUCCESSFULLY!")
print("="*60)
print("\nFiles created in your notebook folder:")
print("📁 earthquake_rf_model.joblib (main model file)")
print("📁 earthquake_rf_model.pkl (backup)")
print("📁 model_info.joblib (metadata)")
print("\nYour Real Model Performance:")
print(f"- CV Accuracy: {cv_results.mean():.4f} ± {cv_results.std():.4f}")
print(f"- Test Accuracy: {accuracy:.4f}")
print(f"- Precision: {precision:.4f}")
print(f"- Recall: {recall:.4f}")
print(f"- F1-Score: {f1:.4f}")
print(f"- Jaccard Score: {jaccard:.4f}")
print(f"- Training Samples: {len(X_train)}")
print(f"- Test Samples: {len(X_test)}")
print("\n" + "="*60)
print("NEXT STEPS:")
print("1. Copy these 3 files from your notebook folder")
print("2. Paste them into: C:\\Users\\saafi\\OneDrive\\Desktop\\IBM ICE DAY PROJECT\\model\\")
print("3. Replace the existing files")
print("4. Restart the Python service")
print("="*60)