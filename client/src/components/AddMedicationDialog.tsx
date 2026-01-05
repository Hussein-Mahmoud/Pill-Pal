import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { useStore } from "@/hooks/use-store";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTranslation } from "react-i18next";

export function AddMedicationDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [firstDoseTime, setFirstDoseTime] = useState("");
  const [interval, setInterval] = useState("8");
  const { t } = useTranslation();
  
  const addMedication = useStore((state) => state.addMedication);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !firstDoseTime) return;

    try {
      addMedication({
        name,
        firstDoseTime: new Date(firstDoseTime).toISOString(),
        intervalHours: parseInt(interval),
      });

      toast({
        title: "Medication Added",
        description: `Scheduled ${name} every ${interval} hours.`,
      });
      
      setOpen(false);
      setName("");
      setFirstDoseTime("");
      setInterval("8");
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to add medication",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button 
          size="lg" 
          className="rounded-full h-14 px-8 shadow-lg shadow-primary/25 bg-gradient-to-r from-primary to-primary/90 hover:to-primary hover:scale-[1.02] active:scale-95 transition-all duration-300 font-semibold text-base"
        >
          <Plus className="w-5 h-5 mr-2" />
          {t("home.add_med")}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md rounded-2xl gap-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">{t("home.add_med")}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-slate-600 font-medium ml-1">{t("med.name")}</Label>
            <Input
              id="name"
              placeholder="e.g. Amoxicillin"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white transition-colors"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="time" className="text-slate-600 font-medium ml-1">{t("med.first_dose")}</Label>
              <Input
                id="time"
                type="datetime-local"
                value={firstDoseTime}
                onChange={(e) => setFirstDoseTime(e.target.value)}
                className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white text-sm"
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="interval" className="text-slate-600 font-medium ml-1">{t("med.interval")}</Label>
              <Select value={interval} onValueChange={setInterval}>
                <SelectTrigger className="h-12 rounded-xl bg-slate-50 border-slate-200">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="4">Every 4 hours</SelectItem>
                  <SelectItem value="6">Every 6 hours</SelectItem>
                  <SelectItem value="8">Every 8 hours</SelectItem>
                  <SelectItem value="12">Every 12 hours</SelectItem>
                  <SelectItem value="24">Once daily (24h)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button type="submit" className="w-full h-12 rounded-xl text-base font-semibold shadow-lg shadow-primary/20">
            {t("med.save")}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
