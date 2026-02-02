import { describe, it, expect, beforeAll, afterAll, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number = 1): TrpcContext {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `test-user-${userId}`,
    email: `test${userId}@example.com`,
    name: `Test User ${userId}`,
    loginMethod: "test",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("prediction router", () => {
  describe("isModelReady", () => {
    it("should return boolean indicating model status", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: { protocol: "https", headers: {} } as any,
        res: {} as any,
      });

      const result = await caller.prediction.isModelReady();
      expect(typeof result).toBe("boolean");
    });
  });

  describe("getMetrics", () => {
    it("should return model metrics or null", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: { protocol: "https", headers: {} } as any,
        res: {} as any,
      });

      const result = await caller.prediction.getMetrics();
      if (result) {
        expect(result).toHaveProperty("accuracy");
        expect(result).toHaveProperty("precision");
        expect(result).toHaveProperty("recall");
        expect(result).toHaveProperty("f1Score");
        expect(result).toHaveProperty("rocAuc");
        expect(typeof result.accuracy).toBe("number");
        expect(typeof result.precision).toBe("number");
        expect(typeof result.recall).toBe("number");
        expect(typeof result.f1Score).toBe("number");
        expect(typeof result.rocAuc).toBe("number");
      }
    });
  });

  describe("getHistory", () => {
    it("should require authentication", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: { protocol: "https", headers: {} } as any,
        res: {} as any,
      });

      try {
        await caller.prediction.getHistory();
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.code).toBe("UNAUTHORIZED");
      }
    });

    it("should return empty array for new user", async () => {
      const ctx = createAuthContext(999);
      const caller = appRouter.createCaller(ctx);

      const result = await caller.prediction.getHistory();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBe(0);
    });
  });

  describe("predict", () => {
    it("should require authentication", async () => {
      const caller = appRouter.createCaller({
        user: null,
        req: { protocol: "https", headers: {} } as any,
        res: {} as any,
      });

      const patientData = {
        age: 50,
        gender: 0,
        educationYears: 12,
        incomeLevel: 3,
        smoker: 0,
        smokingYears: 0,
        cigarettesPerDay: 0,
        packYears: 0,
        passiveSmoking: 0,
        airPollutionIndex: 50,
        occupationalExposure: 0,
        radonExposure: 0,
        familyHistoryCancer: 0,
        copd: 0,
        asthma: 0,
        previousTb: 0,
        chronicCough: 0,
        chestPain: 0,
        shortnessOfBreath: 0,
        fatigue: 0,
        bmi: 25,
        oxygenSaturation: 95,
        fev1X10: 80,
        crpLevel: 5,
        xrayAbnormal: 0,
        exerciseHoursPerWeek: 3,
        dietQuality: 5,
        alcoholUnitsPerWeek: 5,
        healthcareAccess: 3,
      };

      try {
        await caller.prediction.predict(patientData);
        expect.fail("Should have thrown error");
      } catch (error: any) {
        expect(error.code).toBe("UNAUTHORIZED");
      }
    });

    it("should validate input data", async () => {
      const ctx = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const invalidData = {
        age: 200, // Invalid: too high
        gender: 0,
        educationYears: 12,
        incomeLevel: 3,
        smoker: 0,
        smokingYears: 0,
        cigarettesPerDay: 0,
        packYears: 0,
        passiveSmoking: 0,
        airPollutionIndex: 50,
        occupationalExposure: 0,
        radonExposure: 0,
        familyHistoryCancer: 0,
        copd: 0,
        asthma: 0,
        previousTb: 0,
        chronicCough: 0,
        chestPain: 0,
        shortnessOfBreath: 0,
        fatigue: 0,
        bmi: 25,
        oxygenSaturation: 95,
        fev1X10: 80,
        crpLevel: 5,
        xrayAbnormal: 0,
        exerciseHoursPerWeek: 3,
        dietQuality: 5,
        alcoholUnitsPerWeek: 5,
        healthcareAccess: 3,
      };

      try {
        await caller.prediction.predict(invalidData as any);
        expect.fail("Should have thrown validation error");
      } catch (error: any) {
        expect(error.code).toBe("BAD_REQUEST");
      }
    });
  });
});
