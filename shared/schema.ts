import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const medications = pgTable("medications", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  firstDoseTime: timestamp("first_dose_time").notNull(),
  intervalHours: integer("interval_hours").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  notify: boolean("notify").default(true).notNull(),
});

export const doses = pgTable("doses", {
  id: text("id").primaryKey(),
  medicationId: text("medication_id").notNull(),
  scheduledTime: timestamp("scheduled_time").notNull(),
  status: text("status", { enum: ["pending", "taken", "skipped"] }).notNull().default("pending"),
  takenTime: timestamp("taken_time"),
});

export const insertMedicationSchema = createInsertSchema(medications).omit({ 
  id: true 
});

export const insertDoseSchema = createInsertSchema(doses).omit({ 
  id: true 
});

export type Medication = typeof medications.$inferSelect;
export type InsertMedication = z.infer<typeof insertMedicationSchema>;

export type Dose = typeof doses.$inferSelect;
export type InsertDose = z.infer<typeof insertDoseSchema>;

export type DoseStatus = "pending" | "taken" | "skipped";
