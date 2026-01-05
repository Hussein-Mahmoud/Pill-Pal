import { Header, Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Bell, Moon, Trash2, HelpCircle, ChevronRight, Shield, Languages } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Settings() {
  const { toast } = useToast();
  const { t, i18n } = useTranslation();

  const handleClearData = () => {
    if (confirm("Are you sure? This will delete all your data.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleTestNotification = () => {
    if ('Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification("Test Notification", {
          body: "Notifications are working perfectly!",
          icon: "/favicon.png"
        });
      } else {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
             new Notification("Permission Granted", {
               body: "You will now receive medication reminders."
             });
          }
        });
      }
    } else {
      toast({
        title: "Not Supported",
        description: "Your browser doesn't support notifications.",
        variant: "destructive"
      });
    }
  };

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <Header title={t("nav.settings")} />
      
      <main className="px-6 py-6 max-w-2xl mx-auto space-y-8 animate-enter">
        
        {/* Preferences Section */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-6">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            Preferences
          </h2>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-purple-50 p-2.5 rounded-xl text-purple-600">
                <Languages className="w-5 h-5" />
              </div>
              <div className="text-sm font-medium text-slate-900">{t("settings.language")}</div>
            </div>
            <Select value={i18n.language} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-24 h-9 rounded-xl border-slate-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-xl">
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="ar">العربية</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 p-2.5 rounded-xl text-primary">
                <Bell className="w-5 h-5" />
              </div>
              <div className="text-sm font-medium text-slate-900">{t("settings.notifications")}</div>
            </div>
            <Button variant="ghost" className="text-primary font-semibold text-sm" onClick={handleTestNotification}>
              Test
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-50 p-2.5 rounded-xl text-indigo-500">
                <Moon className="w-5 h-5" />
              </div>
              <div className="text-sm font-medium text-slate-900">{t("settings.dark_mode")}</div>
            </div>
            <Switch disabled />
          </div>
        </section>

        {/* Data Management */}
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 space-y-6">
          <h2 className="text-lg font-bold text-slate-900">Data & Storage</h2>
          
          <div className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 -mx-2 px-2 py-2 rounded-xl transition-colors">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-50 p-2.5 rounded-xl text-emerald-500">
                <Shield className="w-5 h-5" />
              </div>
              <div className="text-sm font-medium text-slate-900">Privacy Policy</div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </div>

          <div className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 -mx-2 px-2 py-2 rounded-xl transition-colors">
            <div className="flex items-center gap-3">
              <div className="bg-amber-50 p-2.5 rounded-xl text-amber-500">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="text-sm font-medium text-slate-900">Help & Support</div>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-300" />
          </div>

          <Button 
            variant="destructive" 
            className="w-full rounded-xl mt-4 h-12 font-semibold shadow-lg shadow-red-100"
            onClick={handleClearData}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Reset All Data
          </Button>
        </section>

        <p className="text-center text-xs text-slate-400 font-medium">
          Version 1.0.0 • Offline Ready
        </p>

      </main>

      <Navigation />
    </div>
  );
}
