import { z } from "zod";
import { protectedProcedure, router } from "./_core/trpc";
import { TRPCError } from "@trpc/server";
import { getDb } from "./db";
import { predictions } from "../drizzle/schema";

/**
 * Admin-only procedures for dashboard and management
 */
export const adminRouter = router({
  /**
   * Get system-wide statistics for admin dashboard
   */
  stats: protectedProcedure
    .use(async ({ ctx, next }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return next({ ctx });
    })
    .query(async () => {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Database not available",
        });
      }

      try {
        // Get all predictions
        const allPredictions = await db.select().from(predictions);

        const totalPredictions = allPredictions.length;
        const highRiskCount = allPredictions.filter(
          (p) => p.riskPrediction === 1
        ).length;
        const lowRiskCount = allPredictions.filter(
          (p) => p.riskPrediction === 0
        ).length;

        // Calculate averages
        const avgProbability =
          totalPredictions > 0
            ? allPredictions.reduce((sum, p) => sum + p.riskProbability, 0) /
              totalPredictions
            : 0;

        const avgConfidence =
          totalPredictions > 0
            ? allPredictions.reduce((sum, p) => sum + p.riskProbability, 0) /
              totalPredictions
            : 0;

        return {
          totalPredictions,
          highRiskCount,
          lowRiskCount,
          avgProbability,
          avgConfidence,
        };
      } catch (error) {
        console.error("Error fetching admin stats:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch statistics",
        });
      }
    }),

  /**
   * Get all predictions for admin dashboard
   */
  allPredictions: protectedProcedure
    .use(async ({ ctx, next }) => {
      if (ctx.user?.role !== "admin") {
        throw new TRPCError({ code: "FORBIDDEN" });
      }
      return next({ ctx });
    })
    .query(async () => {
      const db = await getDb();
      if (!db) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Database not available",
        });
      }

      try {
        const allPredictions = await db.select().from(predictions);

        // Transform to match frontend expectations
        return allPredictions.map((p) => ({
          id: p.id,
          age: p.age,
          riskLevel: p.riskPrediction === 1 ? "High" : "Low",
          riskProbability: p.riskProbability,
          createdAt: p.createdAt,
        }));
      } catch (error) {
        console.error("Error fetching all predictions:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to fetch predictions",
        });
      }
    }),
});
