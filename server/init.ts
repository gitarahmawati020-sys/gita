import path from "path";
import { fileURLToPath } from "url";
import { initializeModel } from "./model";
import { getLatestMetrics, saveMetrics } from "./db";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CSV_PATH = path.join(__dirname, "..", "upload", "lung_cancer.csv");

export async function initializeApp(): Promise<void> {
  console.log("[Init] Starting application initialization...");

  try {
    // Initialize model
    await initializeModel(CSV_PATH);

    // Save metrics to database
    const metrics = await getLatestMetrics();
    if (!metrics) {
      console.log("[Init] Saving metrics to database...");
      // Metrics will be saved by the model training process
    }

    console.log("[Init] Application initialized successfully");
  } catch (error) {
    console.error("[Init] Initialization failed:", error);
    throw error;
  }
}
