import { useEffect } from "react";
import { Header, Navigation } from "@/components/Navigation";
import { useStore } from "@/hooks/use-store";
import { useNotifications } from "@/hooks/use-notifications";
import { DoseCard } from "@/components/DoseCard";
import { MedicationList } from "@/components/MedicationList";
import { AddMedicationDialog } from "@/components/AddMedicationDialog";
import { NextDoseCountdown } from "@/components/NextDoseCountdown";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { getUpcomingDoses, generateDoses } = useStore();
  const { t } = useTranslation();
  
  // Initialize notification system
  useNotifications();

  // Refresh doses routinely
  useEffect(() => {
    generateDoses();
    const interval = setInterval(generateDoses, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [generateDoses]);

  const upcomingDoses = getUpcomingDoses();
  const nextDose = upcomingDoses[0] || null;

  return (
    <div className="min-h-screen bg-slate-50 pb-24 font-body">
      <Header title={t("app.title")} subtitle="Daily Overview" />
      
      <main className="px-6 py-6 max-w-2xl mx-auto space-y-8 animate-enter">
        <NextDoseCountdown 
          nextDoseTime={nextDose?.scheduledTime ?? null}
          medicationName={nextDose?.medicationName ?? null}
        />

        <div className="flex justify-center mb-6">
          <AddMedicationDialog />
        </div>

        <Tabs defaultValue="upcoming" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-slate-200/50 p-1 rounded-2xl h-12 mb-6">
            <TabsTrigger 
              value="upcoming" 
              className="rounded-xl font-semibold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
            >
              {t("home.upcoming")}
            </TabsTrigger>
            <TabsTrigger 
              value="meds" 
              className="rounded-xl font-semibold data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary"
            >
              {t("home.active_meds")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-4 outline-none">
            {upcomingDoses.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-slate-400 font-medium">{t("home.no_meds")}</p>
              </div>
            ) : (
              upcomingDoses.slice(0, 5).map((dose) => (
                <DoseCard key={dose.id} {...dose} />
              ))
            )}
            {upcomingDoses.length > 5 && (
              <p className="text-center text-sm text-slate-400 pt-2">
                + {upcomingDoses.length - 5} more
              </p>
            )}
          </TabsContent>

          <TabsContent value="meds" className="outline-none">
            <MedicationList />
          </TabsContent>
        </Tabs>
      </main>

      <Navigation />
    </div>
  );
}
