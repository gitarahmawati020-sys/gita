import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";
import { createPrediction, getPredictionsByUser, getLatestMetrics, saveMetrics } from "./db";
import { predictRisk, loadMetrics, modelExists } from "./model";
import { TRPCError } from "@trpc/server";

const patientDataSchema = z.object({
  age: z.number().min(18).max(120),
  gender: z.number().int().min(0).max(1),
  educationYears: z.number().int().min(0).max(25),
  incomeLevel: z.number().int().min(1).max(10),
  smoker: z.number().int().min(0).max(1),
  smokingYears: z.number().int().min(0).max(70),
  cigarettesPerDay: z.number().int().min(0).max(100),
  packYears: z.number().int().min(0).max(200),
  passiveSmoking: z.number().int().min(0).max(1),
  airPollutionIndex: z.number().int().min(0).max(500),
  occupationalExposure: z.number().int().min(0).max(1),
  radonExposure: z.number().int().min(0).max(1),
  familyHistoryCancer: z.number().int().min(0).max(1),
  copd: z.number().int().min(0).max(1),
  asthma: z.number().int().min(0).max(1),
  previousTb: z.number().int().min(0).max(1),
  chronicCough: z.number().int().min(0).max(1),
  chestPain: z.number().int().min(0).max(1),
  shortnessOfBreath: z.number().int().min(0).max(1),
  fatigue: z.number().int().min(0).max(1),
  bmi: z.number().int().min(10).max(60),
  oxygenSaturation: z.number().int().min(50).max(100),
  fev1X10: z.number().int().min(0).max(200),
  crpLevel: z.number().int().min(0).max(500),
  xrayAbnormal: z.number().int().min(0).max(1),
  exerciseHoursPerWeek: z.number().int().min(0).max(50),
  dietQuality: z.number().int().min(1).max(10),
  alcoholUnitsPerWeek: z.number().int().min(0).max(50),
  healthcareAccess: z.number().int().min(1).max(5),
});

export const predictionRouter = router({
  predict: protectedProcedure
    .input(patientDataSchema)
    .mutation(async ({ ctx, input }) => {
      if (!modelExists()) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Prediction model not available",
        });
      }

      try {
        const result = await predictRisk(input);

        const prediction = await createPrediction({
          userId: ctx.user.id,
          age: input.age,
          gender: input.gender,
          educationYears: input.educationYears,
          incomeLevel: input.incomeLevel,
          smoker: input.smoker,
          smokingYears: input.smokingYears,
          cigarettesPerDay: input.cigarettesPerDay,
          packYears: input.packYears,
          passiveSmoking: input.passiveSmoking,
          airPollutionIndex: input.airPollutionIndex,
          occupationalExposure: input.occupationalExposure,
          radonExposure: input.radonExposure,
          familyHistoryCancer: input.familyHistoryCancer,
          copd: input.copd,
          asthma: input.asthma,
          previousTb: input.previousTb,
          chronicCough: input.chronicCough,
          chestPain: input.chestPain,
          shortnessOfBreath: input.shortnessOfBreath,
          fatigue: input.fatigue,
          bmi: input.bmi,
          oxygenSaturation: input.oxygenSaturation,
          fev1X10: input.fev1X10,
          crpLevel: input.crpLevel,
          xrayAbnormal: input.xrayAbnormal,
          exerciseHoursPerWeek: input.exerciseHoursPerWeek,
          dietQuality: input.dietQuality,
          alcoholUnitsPerWeek: input.alcoholUnitsPerWeek,
          healthcareAccess: input.healthcareAccess,
          riskPrediction: result.riskPrediction,
          riskProbability: result.riskProbability,
        });

        return {
          id: prediction.id,
          riskPrediction: result.riskPrediction,
          riskProbability: result.riskProbability,
          riskLevel: result.riskPrediction === 1 ? "High" : "Low",
          createdAt: prediction.createdAt,
        };
      } catch (error) {
        console.error("Prediction error:", error);
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
          message: "Failed to make prediction",
        });
      }
    }),

  getHistory: protectedProcedure.query(async ({ ctx }) => {
    try {
      const predictions = await getPredictionsByUser(ctx.user.id, 100);
      return predictions.map((p) => ({
        id: p.id,
        riskPrediction: p.riskPrediction,
        riskProbability: p.riskProbability,
        riskLevel: p.riskPrediction === 1 ? "High" : "Low",
        age: p.age,
        smoker: p.smoker,
        createdAt: p.createdAt,
      }));
    } catch (error) {
      console.error("History fetch error:", error);
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Failed to fetch prediction history",
      });
    }
  }),

  getMetrics: publicProcedure.query(async () => {
    try {
      const metrics = await getLatestMetrics();
      if (!metrics) {
        const fileMetrics = loadMetrics();
        return fileMetrics || null;
      }
      return metrics;
    } catch (error) {
      console.error("Metrics fetch error:", error);
      return null;
    }
  }),

  isModelReady: publicProcedure.query(() => {
    return modelExists();
  }),
});
