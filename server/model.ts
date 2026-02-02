import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Model file path
const MODEL_DIR = path.join(__dirname, "..", "models");
const MODEL_FILE = path.join(MODEL_DIR, "model.pkl");
const SCALER_FILE = path.join(MODEL_DIR, "scaler.pkl");
const METRICS_FILE = path.join(MODEL_DIR, "metrics.json");

// Ensure model directory exists
if (!fs.existsSync(MODEL_DIR)) {
  fs.mkdirSync(MODEL_DIR, { recursive: true });
}

export interface ModelMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  rocAuc: number;
  totalSamples: number;
  positiveSamples: number;
  negativeSamples: number;
}

export interface PredictionResult {
  riskPrediction: number;
  riskProbability: number;
}

/**
 * Train the model using Python script
 */
export async function trainModel(csvPath: string): Promise<ModelMetrics> {
  const pythonScript = `
import pandas as pd
import numpy as np
import pickle
import json
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score
from imblearn.over_sampling import SMOTE

# Load data
df = pd.read_csv('${csvPath}')
X = df.drop('lung_cancer_risk', axis=1)
y = df['lung_cancer_risk']

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# Apply SMOTE to training data
smote = SMOTE(random_state=42)
X_train_smote, y_train_smote = smote.fit_resample(X_train_scaled, y_train)

# Train model
model = LogisticRegression(max_iter=1000, random_state=42)
model.fit(X_train_smote, y_train_smote)

# Predictions
y_pred = model.predict(X_test_scaled)
y_pred_proba = model.predict_proba(X_test_scaled)[:, 1]

# Calculate metrics
accuracy = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred)
recall = recall_score(y_test, y_pred)
f1 = f1_score(y_test, y_pred)
roc_auc = roc_auc_score(y_test, y_pred_proba)

# Count samples
total_samples = len(df)
positive_samples = int(y.sum())
negative_samples = total_samples - positive_samples

# Save model and scaler
with open('${MODEL_FILE}', 'wb') as f:
    pickle.dump(model, f)

with open('${SCALER_FILE}', 'wb') as f:
    pickle.dump(scaler, f)

# Save metrics
metrics = {
    'accuracy': round(accuracy * 100, 2),
    'precision': round(precision * 100, 2),
    'recall': round(recall * 100, 2),
    'f1Score': round(f1 * 100, 2),
    'rocAuc': round(roc_auc * 100, 2),
    'totalSamples': total_samples,
    'positiveSamples': positive_samples,
    'negativeSamples': negative_samples
}

with open('${METRICS_FILE}', 'w') as f:
    json.dump(metrics, f)

print(json.dumps(metrics))
`;

  try {
    const { stdout, stderr } = await execAsync(`python3.11 << 'PYTHON_EOF'
${pythonScript}
PYTHON_EOF`);

    const trimmedOutput = stdout.trim();
    if (!trimmedOutput) {
      throw new Error("No output from training script");
    }

    const result = JSON.parse(trimmedOutput);
    return result as ModelMetrics;
  } catch (error) {
    console.error("Prediction error:", error);
    if (error instanceof Error) {
      console.error("Error details:", error.message);
    }
    throw new Error("Failed to make prediction");
  }
}

/**
 * Check if model exists
 */
export function modelExists(): boolean {
  return fs.existsSync(MODEL_FILE) && fs.existsSync(SCALER_FILE);
}

/**
 * Load model metrics from file
 */
export function loadMetrics(): ModelMetrics | null {
  if (!fs.existsSync(METRICS_FILE)) {
    return null;
  }

  try {
    const data = fs.readFileSync(METRICS_FILE, "utf-8");
    return JSON.parse(data) as ModelMetrics;
  } catch (error) {
    console.error("Failed to load metrics:", error);
    return null;
  }
}

/**
 * Make prediction for patient data
 */
export async function predictRisk(
  patientData: Record<string, number>
): Promise<PredictionResult> {
  if (!modelExists()) {
    throw new Error("Model not trained yet");
  }

  const pythonScript = `
import pickle
import json
import numpy as np
import re

# Load model and scaler
with open('${MODEL_FILE}', 'rb') as f:
    model = pickle.load(f)

with open('${SCALER_FILE}', 'rb') as f:
    scaler = pickle.load(f)

# Prepare features in correct order
features = [
    'age', 'gender', 'education_years', 'income_level', 'smoker',
    'smoking_years', 'cigarettes_per_day', 'pack_years', 'passive_smoking',
    'air_pollution_index', 'occupational_exposure', 'radon_exposure',
    'family_history_cancer', 'copd', 'asthma', 'previous_tb',
    'chronic_cough', 'chest_pain', 'shortness_of_breath', 'fatigue',
    'bmi', 'oxygen_saturation', 'fev1_x10', 'crp_level', 'xray_abnormal',
    'exercise_hours_per_week', 'diet_quality', 'alcohol_units_per_week',
    'healthcare_access'
]

# Get patient data (camelCase from frontend)
patient_dict_camel = ${JSON.stringify(patientData)}

# Convert camelCase keys to snake_case
def camel_to_snake(name):
    import re
    name = re.sub('(.)([A-Z][a-z]+)', r'\\1_\\2', name)
    return re.sub('([a-z0-9])([A-Z])', r'\\1_\\2', name).lower()

patient_dict = {camel_to_snake(k): v for k, v in patient_dict_camel.items()}

# Create feature vector
X = np.array([[patient_dict.get(f, 0) for f in features]])

# Scale features
X_scaled = scaler.transform(X)

# Make prediction
prediction = model.predict(X_scaled)[0]
probability = model.predict_proba(X_scaled)[0][1]

result = {
    'riskPrediction': int(prediction),
    'riskProbability': round(probability * 100, 2)
}

print(json.dumps(result))
`;

  try {
    const { stdout, stderr } = await execAsync(`python3.11 << 'PYTHON_EOF'
${pythonScript}
PYTHON_EOF`, { cwd: __dirname });

    if (stderr && !stderr.includes('UserWarning')) {
      console.warn("Python stderr:", stderr);
    }

    const trimmedOutput = stdout.trim();
    if (!trimmedOutput) {
      throw new Error("No output from prediction script");
    }

    const result = JSON.parse(trimmedOutput);
    
    if (result.error) {
      throw new Error(`Python error: ${result.error}`);
    }
    
    return result as PredictionResult;
  } catch (error) {
    console.error("Prediction error:", error);
    if (error instanceof Error) {
      console.error("Error details:", error.message);
    }
    throw new Error("Failed to make prediction");
  }
}

/**
 * Initialize model on startup
 */
export async function initializeModel(csvPath: string): Promise<void> {
  if (modelExists()) {
    console.log("[Model] Model already exists, skipping training");
    return;
  }

  console.log("[Model] Training model with dataset...");
  try {
    const metrics = await trainModel(csvPath);
    console.log("[Model] Model trained successfully");
    console.log("[Model] Metrics:", metrics);
  } catch (error) {
    console.error("[Model] Failed to initialize model:", error);
    throw error;
  }
}
