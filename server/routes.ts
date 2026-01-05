import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Medications
  app.get(api.medications.list.path, async (req, res) => {
    const medications = await storage.getMedications();
    res.json(medications);
  });

  app.post(api.medications.create.path, async (req, res) => {
    try {
      const input = api.medications.create.input.parse(req.body);
      const medication = await storage.createMedication(input);
      res.status(201).json(medication);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.put(api.medications.update.path, async (req, res) => {
    try {
      const id = req.params.id;
      const input = api.medications.update.input.parse(req.body);
      const medication = await storage.updateMedication(id, input);
      res.json(medication);
    } catch (err) {
       if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      // Assuming 404 handled by storage or check
      throw err;
    }
  });

  app.delete(api.medications.delete.path, async (req, res) => {
    const id = req.params.id;
    await storage.deleteMedication(id);
    res.status(204).send();
  });

  // Doses
  app.get(api.doses.list.path, async (req, res) => {
    const doses = await storage.getDoses();
    res.json(doses);
  });

  app.put(api.doses.update.path, async (req, res) => {
    const id = req.params.id;
    const input = api.doses.update.input.parse(req.body);
    const dose = await storage.updateDose(id, input);
    res.json(dose);
  });

  // Seed Data
  const existingMeds = await storage.getMedications();
  if (existingMeds.length === 0) {
    console.log("Seeding database...");
    await storage.createMedication({
      name: "Amoxicillin",
      firstDoseTime: new Date(),
      intervalHours: 8,
      isActive: true,
      notify: true
    });
    await storage.createMedication({
      name: "Vitamin D",
      firstDoseTime: new Date(),
      intervalHours: 24,
      isActive: true,
      notify: true
    });
    console.log("Seeding complete.");
  }

  return httpServer;
}
