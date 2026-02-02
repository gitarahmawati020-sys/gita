import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const predictions = mysqlTable("predictions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().references(() => users.id),
  age: int("age").notNull(),
  gender: int("gender").notNull(),
  educationYears: int("educationYears").notNull(),
  incomeLevel: int("incomeLevel").notNull(),
  smoker: int("smoker").notNull(),
  smokingYears: int("smokingYears").notNull(),
  cigarettesPerDay: int("cigarettesPerDay").notNull(),
  packYears: int("packYears").notNull(),
  passiveSmoking: int("passiveSmoking").notNull(),
  airPollutionIndex: int("airPollutionIndex").notNull(),
  occupationalExposure: int("occupationalExposure").notNull(),
  radonExposure: int("radonExposure").notNull(),
  familyHistoryCancer: int("familyHistoryCancer").notNull(),
  copd: int("copd").notNull(),
  asthma: int("asthma").notNull(),
  previousTb: int("previousTb").notNull(),
  chronicCough: int("chronicCough").notNull(),
  chestPain: int("chestPain").notNull(),
  shortnessOfBreath: int("shortnessOfBreath").notNull(),
  fatigue: int("fatigue").notNull(),
  bmi: int("bmi").notNull(),
  oxygenSaturation: int("oxygenSaturation").notNull(),
  fev1X10: int("fev1X10").notNull(),
  crpLevel: int("crpLevel").notNull(),
  xrayAbnormal: int("xrayAbnormal").notNull(),
  exerciseHoursPerWeek: int("exerciseHoursPerWeek").notNull(),
  dietQuality: int("dietQuality").notNull(),
  alcoholUnitsPerWeek: int("alcoholUnitsPerWeek").notNull(),
  healthcareAccess: int("healthcareAccess").notNull(),
  riskPrediction: int("riskPrediction").notNull(), // 0 or 1
  riskProbability: int("riskProbability").notNull(), // 0-100 percentage
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Prediction = typeof predictions.$inferSelect;
export type InsertPrediction = typeof predictions.$inferInsert;

export const modelMetrics = mysqlTable("modelMetrics", {
  id: int("id").autoincrement().primaryKey(),
  accuracy: int("accuracy").notNull(), // 0-100 percentage
  precision: int("precision").notNull(),
  recall: int("recall").notNull(),
  f1Score: int("f1Score").notNull(),
  rocAuc: int("rocAuc").notNull(),
  trainingDate: timestamp("trainingDate").defaultNow().notNull(),
  totalSamples: int("totalSamples").notNull(),
  positiveSamples: int("positiveSamples").notNull(),
  negativeSamples: int("negativeSamples").notNull(),
});

export type ModelMetric = typeof modelMetrics.$inferSelect;
export type InsertModelMetric = typeof modelMetrics.$inferInsert;