import { Header, Navigation } from "@/components/Navigation";
import { useStore } from "@/hooks/use-store";
import { DoseCard } from "@/components/DoseCard";
import { Activity } from "lucide-react";

export default function History() {
  const getHistory = useStore((state) => state.getHistory);
  const history = getHistory();

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header title="History" subtitle="Past Doses" />
      
      <main className="px-6 py-6 max-w-2xl mx-auto animate-enter">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="bg-slate-100 p-6 rounded-full mb-4">
              <Activity className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">No History Yet</h3>
            <p className="text-slate-500 max-w-xs mt-2">
              Your taken and skipped doses will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((dose) => (
              <DoseCard key={dose.id} {...dose} isHistory />
            ))}
          </div>
        )}
      </main>

      <Navigation />
    </div>
  );
}
