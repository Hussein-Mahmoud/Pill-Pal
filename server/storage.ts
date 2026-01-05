import { db } from "./db";
import {
  medications,
  doses,
  type Medication,
  type InsertMedication,
  type Dose,
  type InsertDose
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  // Medications
  getMedications(): Promise<Medication[]>;
  createMedication(medication: InsertMedication): Promise<Medication>;
  updateMedication(id: string, updates: Partial<InsertMedication>): Promise<Medication>;
  deleteMedication(id: string): Promise<void>;

  // Doses
  getDoses(): Promise<Dose[]>;
  updateDose(id: string, updates: Partial<InsertDose>): Promise<Dose>;
}

export class DatabaseStorage implements IStorage {
  // Medications
  async getMedications(): Promise<Medication[]> {
    return await db.select().from(medications);
  }

  async createMedication(insertMedication: InsertMedication): Promise<Medication> {
    const [medication] = await db
      .insert(medications)
      .values({ ...insertMedication, id: crypto.randomUUID() })
      .returning();
    return medication;
  }

  async updateMedication(id: string, updates: Partial<InsertMedication>): Promise<Medication> {
    const [updated] = await db
      .update(medications)
      .set(updates)
      .where(eq(medications.id, id))
      .returning();
    return updated;
  }

  async deleteMedication(id: string): Promise<void> {
    await db.delete(medications).where(eq(medications.id, id));
  }

  // Doses
  async getDoses(): Promise<Dose[]> {
    return await db.select().from(doses);
  }

  async updateDose(id: string, updates: Partial<InsertDose>): Promise<Dose> {
    const [updated] = await db
      .update(doses)
      .set(updates)
      .where(eq(doses.id, id))
      .returning();
    return updated;
  }
}

export const storage = new DatabaseStorage();
