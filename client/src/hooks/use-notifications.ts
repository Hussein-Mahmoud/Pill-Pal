import { useEffect } from 'react';
import { useStore } from './use-store';
import { differenceInMilliseconds, parseISO, isFuture } from 'date-fns';

export function useNotifications() {
  const { doses, medications } = useStore();

  useEffect(() => {
    // Request permission on mount
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    if (Notification.permission !== 'granted') return;

    const timeouts: NodeJS.Timeout[] = [];

    const pendingDoses = doses.filter(d => d.status === 'pending');

    pendingDoses.forEach(dose => {
      const med = medications.find(m => m.id === dose.medicationId);
      if (!med || !med.notify || !med.isActive) return;

      const scheduledTime = parseISO(dose.scheduledTime);
      
      if (isFuture(scheduledTime)) {
        const delay = differenceInMilliseconds(scheduledTime, new Date());
        
        // Only schedule if within reasonable timeframe (e.g. next 24h) to avoid millions of timeouts
        if (delay < 86400000) {
          const timeoutId = setTimeout(() => {
            new Notification(`Time for ${med.name}`, {
              body: `It's time to take your dose of ${med.name}.`,
              icon: '/favicon.png', // Fallback
              tag: dose.id, // Prevent duplicate notifications
            });
          }, delay);
          timeouts.push(timeoutId);
        }
      }
    });

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [doses, medications]);
}
