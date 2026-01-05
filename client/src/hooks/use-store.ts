import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { addHours, isAfter, isBefore, addMinutes, parseISO } from 'date-fns';

export type Medication = {
  id: string;
  name: string;
  firstDoseTime: string; // ISO string
  intervalHours: number;
  isActive: boolean;
  notify: boolean;
};

export type DoseStatus = 'pending' | 'taken' | 'skipped';

export type Dose = {
  id: string;
  medicationId: string;
  scheduledTime: string; // ISO string
  status: DoseStatus;
  takenTime?: string; // ISO string
};

interface MedState {
  medications: Medication[];
  doses: Dose[];
  
  // Actions
  addMedication: (med: Omit<Medication, 'id' | 'isActive' | 'notify'>) => void;
  toggleMedication: (id: string) => void;
  toggleNotification: (id: string) => void;
  deleteMedication: (id: string) => void;
  
  markDose: (doseId: string, status: DoseStatus) => void;
  generateDoses: () => void; // Call routinely to ensure future doses exist
  
  getUpcomingDoses: () => (Dose & { medicationName: string })[];
  getHistory: () => (Dose & { medicationName: string })[];
}

export const useStore = create<MedState>()(
  persist(
    (set, get) => ({
      medications: [],
      doses: [],

      addMedication: (medData) => {
        const newMed: Medication = {
          id: uuidv4(),
          ...medData,
          isActive: true,
          notify: true,
        };

        set((state) => ({
          medications: [...state.medications, newMed],
        }));
        
        // Immediately generate initial doses
        get().generateDoses();
      },

      toggleMedication: (id) => {
        set((state) => ({
          medications: state.medications.map((m) =>
            m.id === id ? { ...m, isActive: !m.isActive } : m
          ),
        }));
        // Regenerate to add/remove future doses based on active status
        get().generateDoses(); 
      },

      toggleNotification: (id) => {
         set((state) => ({
          medications: state.medications.map((m) =>
            m.id === id ? { ...m, notify: !m.notify } : m
          ),
        }));
      },

      deleteMedication: (id) => {
        set((state) => ({
          medications: state.medications.filter((m) => m.id !== id),
          doses: state.doses.filter((d) => d.medicationId !== id),
        }));
      },

      markDose: (doseId, status) => {
        set((state) => ({
          doses: state.doses.map((d) =>
            d.id === doseId
              ? { ...d, status, takenTime: status === 'taken' ? new Date().toISOString() : undefined }
              : d
          ),
        }));
      },

      generateDoses: () => {
        const { medications, doses } = get();
        const now = new Date();
        const horizon = addHours(now, 48); // Plan 48 hours ahead
        
        let newDoses = [...doses];

        medications.forEach((med) => {
          if (!med.isActive) return;

          // Find the last scheduled dose or start from firstDoseTime
          const medDoses = doses.filter(d => d.medicationId === med.id);
          const lastDose = medDoses.sort((a, b) => new Date(b.scheduledTime).getTime() - new Date(a.scheduledTime).getTime())[0];
          
          let nextTime = lastDose 
            ? addHours(parseISO(lastDose.scheduledTime), med.intervalHours) 
            : parseISO(med.firstDoseTime);

          // If starting fresh and first dose is in past, catch up to near future but keep one past dose if missed
          // Simplified logic: just project forward until horizon
          
          while (isBefore(nextTime, horizon)) {
            // Check if dose already exists at this time (approximate match to avoid dupes)
            const exists = medDoses.some(d => Math.abs(new Date(d.scheduledTime).getTime() - nextTime.getTime()) < 1000);
            
            if (!exists) {
              newDoses.push({
                id: uuidv4(),
                medicationId: med.id,
                scheduledTime: nextTime.toISOString(),
                status: 'pending',
              });
            }
            nextTime = addHours(nextTime, med.intervalHours);
          }
        });
        
        set({ doses: newDoses });
      },

      getUpcomingDoses: () => {
        const { doses, medications } = get();
        const now = new Date();
        return doses
          .filter(d => d.status === 'pending' && isAfter(parseISO(d.scheduledTime), addMinutes(now, -60))) // Show pending from 1h ago onwards
          .map(d => {
            const med = medications.find(m => m.id === d.medicationId);
            return { ...d, medicationName: med?.name || 'Unknown' };
          })
          .sort((a, b) => new Date(a.scheduledTime).getTime() - new Date(b.scheduledTime).getTime());
      },

      getHistory: () => {
        const { doses, medications } = get();
        return doses
          .filter(d => d.status !== 'pending')
          .map(d => {
            const med = medications.find(m => m.id === d.medicationId);
            return { ...d, medicationName: med?.name || 'Unknown' };
          })
          .sort((a, b) => new Date(b.scheduledTime).getTime() - new Date(a.scheduledTime).getTime()); // Newest first
      }
    }),
    {
      name: 'medication-storage',
    }
  )
);
