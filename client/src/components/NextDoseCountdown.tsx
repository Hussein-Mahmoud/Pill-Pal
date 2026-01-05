import { useState, useEffect } from 'react';
import { differenceInMinutes, differenceInHours, parseISO } from 'date-fns';
import { Timer } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface NextDoseCountdownProps {
  nextDoseTime: string | null;
  medicationName: string | null;
}

export function NextDoseCountdown({ nextDoseTime, medicationName }: NextDoseCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number } | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (!nextDoseTime) return;

    const calculateTime = () => {
      const target = parseISO(nextDoseTime);
      const now = new Date();
      
      const diffMins = differenceInMinutes(target, now);
      
      if (diffMins <= 0) {
        setTimeLeft({ hours: 0, minutes: 0 });
        return;
      }

      setTimeLeft({
        hours: Math.floor(diffMins / 60),
        minutes: diffMins % 60
      });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 60000); // Update every minute

    return () => clearInterval(timer);
  }, [nextDoseTime]);

  if (!nextDoseTime || !medicationName) {
    return (
      <div className="bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-200 mb-8 flex items-center justify-center min-h-[140px]">
        <div className="text-center opacity-90">
          <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Timer className="w-6 h-6 text-white" />
          </div>
          <p className="font-medium">All caught up!</p>
          <p className="text-sm opacity-75">No upcoming doses needed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-primary to-blue-600 rounded-3xl p-6 text-white shadow-xl shadow-blue-200 mb-8 relative overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full blur-xl -ml-6 -mb-6" />

      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-2 text-blue-100 font-medium text-sm uppercase tracking-wide">
          <Timer className="w-4 h-4" />
          <span>{t("home.next_dose")}</span>
        </div>
        
        <div className="flex items-baseline gap-1 mb-1">
          <span className="text-5xl font-bold tracking-tight">
            {timeLeft ? timeLeft.hours : '--'}
          </span>
          <span className="text-lg opacity-80 mr-2">hr</span>
          <span className="text-5xl font-bold tracking-tight">
             {timeLeft ? String(timeLeft.minutes).padStart(2, '0') : '--'}
          </span>
          <span className="text-lg opacity-80">min</span>
        </div>

        <p className="text-xl font-medium text-white/90 truncate mt-2">
          {medicationName}
        </p>
      </div>
    </div>
  );
}
