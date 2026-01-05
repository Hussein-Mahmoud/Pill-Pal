import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "app.title": "Medication Reminder",
      "nav.home": "Home",
      "nav.history": "History",
      "nav.settings": "Settings",
      "settings.language": "Language",
      "settings.notifications": "Notifications",
      "settings.dark_mode": "Dark Mode",
      "home.next_dose": "Next dose in",
      "home.active_meds": "Active Medications",
      "home.upcoming": "Upcoming Doses",
      "home.no_meds": "No medications added yet.",
      "home.add_med": "Add Medication",
      "history.title": "History",
      "history.no_history": "No history yet.",
      "history.taken": "Taken",
      "history.skipped": "Skipped",
      "med.name": "Medication Name",
      "med.interval": "Interval (hours)",
      "med.first_dose": "First Dose Time",
      "med.save": "Save Prescription",
      "dose.take": "Take",
      "dose.skip": "Skip",
      "dose.due": "Due",
      "common.cancel": "Cancel",
      "common.confirm": "Confirm"
    }
  },
  ar: {
    translation: {
      "app.title": "منبه الدواء",
      "nav.home": "الرئيسية",
      "nav.history": "السجل",
      "nav.settings": "الإعدادات",
      "settings.language": "اللغة",
      "settings.notifications": "التنبيهات",
      "settings.dark_mode": "الوضع الليلي",
      "home.next_dose": "الجرعة القادمة خلال",
      "home.active_meds": "الأدوية النشطة",
      "home.upcoming": "الجرعات القادمة",
      "home.no_meds": "لم يتم إضافة أدوية بعد.",
      "home.add_med": "إضافة دواء",
      "history.title": "السجل",
      "history.no_history": "لا يوجد سجل بعد.",
      "history.taken": "تم أخذها",
      "history.skipped": "تم تخطيها",
      "med.name": "اسم الدواء",
      "med.interval": "الفترة الزمنية (ساعات)",
      "med.first_dose": "وقت أول جرعة",
      "med.save": "حفظ الوصفة",
      "dose.take": "أخذ",
      "dose.skip": "تخطي",
      "dose.due": "موعدها",
      "common.cancel": "إلغاء",
      "common.confirm": "تأكيد"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

i18n.on('languageChanged', (lng) => {
  document.dir = lng === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lng;
});

// Initial direction set
document.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
document.documentElement.lang = i18n.language;

export default i18n;
