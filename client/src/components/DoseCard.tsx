import { format, parseISO, isPast } from "date-fns";
import { Check, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DoseStatus, useStore } from "@/hooks/use-store";
import { useTranslation } from "react-i18next";

interface DoseCardProps {
  id: string;
  medicationName: string;
  scheduledTime: string;
  status: DoseStatus;
  isHistory?: boolean;
}

export function DoseCard({ id, medicationName, scheduledTime, status, isHistory = false }: DoseCardProps) {
  const markDose = useStore((state) => state.markDose);
  const time = parseISO(scheduledTime);
  const isLate = isPast(time) && status === 'pending';
  const { t } = useTranslation();

  const handleAction = (newStatus: DoseStatus) => {
    markDose(id, newStatus);
  };

  if (isHistory) {
    return (
      <div className="bg-white rounded-2xl p-4 border border-slate-100 flex items-center justify-between shadow-sm">
        <div>
          <h4 className="font-semibold text-slate-900">{medicationName}</h4>
          <p className="text-sm text-slate-500">{format(time, "MMM d, h:mm a")}</p>
        </div>
        <div className={cn(
          "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
          status === 'taken' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
        )}>
          {t(`history.${status}`)}
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "relative overflow-hidden bg-white rounded-2xl p-5 border shadow-sm transition-all duration-300 group hover:shadow-md",
      isLate ? "border-amber-200 bg-amber-50/50" : "border-slate-100"
    )}>
      {isLate && (
        <div className="absolute top-0 right-0 px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase rounded-bl-xl">
          Late
        </div>
      )}
      
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 leading-tight">{medicationName}</h3>
          <div className="flex items-center gap-1.5 mt-1 text-slate-500 font-medium">
            <Clock className="w-4 h-4 text-primary" />
            <span>{format(time, "h:mm a")}</span>
            <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-400">
              {format(time, "MMM d")}
            </span>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button 
          onClick={() => handleAction('taken')}
          className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-md shadow-primary/20 h-11"
        >
          <Check className="w-4 h-4 mr-2" />
          {t("dose.take")}
        </Button>
        <Button 
          variant="outline"
          onClick={() => handleAction('skipped')}
          className="flex-1 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-semibold h-11"
        >
          <X className="w-4 h-4 mr-2" />
          {t("dose.skip")}
        </Button>
      </div>
    </div>
  );
}
