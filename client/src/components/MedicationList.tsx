import { useStore } from "@/hooks/use-store";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Trash2, Bell, BellOff } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

export function MedicationList() {
  const { medications, toggleMedication, deleteMedication, toggleNotification } = useStore();
  const { t } = useTranslation();

  if (medications.length === 0) {
    return (
      <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
        <p className="text-slate-500">{t("home.no_meds")}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {medications.map((med) => (
        <div key={med.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center justify-between group">
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h3 className={cn(
                "font-bold text-slate-900 transition-colors",
                !med.isActive && "text-slate-400 line-through"
              )}>
                {med.name}
              </h3>
              <button 
                onClick={() => toggleNotification(med.id)}
                className={cn(
                  "p-1.5 rounded-full transition-colors",
                  med.notify ? "bg-blue-50 text-blue-500" : "bg-slate-100 text-slate-400"
                )}
              >
                {med.notify ? <Bell className="w-3.5 h-3.5" /> : <BellOff className="w-3.5 h-3.5" />}
              </button>
            </div>
            <p className="text-sm text-slate-500 mt-1">
              Every {med.intervalHours} hours
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Switch
              checked={med.isActive}
              onCheckedChange={() => toggleMedication(med.id)}
              className="data-[state=checked]:bg-primary"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => deleteMedication(med.id)}
              className="h-9 w-9 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
