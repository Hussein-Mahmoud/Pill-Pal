import { Link, useLocation } from "wouter";
import { Home, History, Settings, Pill } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

export function Navigation() {
  const [location] = useLocation();
  const { t } = useTranslation();

  const navItems = [
    { href: "/", icon: Home, label: t("nav.home") },
    { href: "/history", icon: History, label: t("nav.history") },
    { href: "/settings", icon: Settings, label: t("nav.settings") },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-2 pb-safe z-50">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href} className="w-full">
              <div 
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 gap-1 cursor-pointer group",
                  isActive ? "text-primary" : "text-slate-400 hover:text-slate-600"
                )}
              >
                <div className={cn(
                  "p-1.5 rounded-xl transition-all duration-300",
                  isActive ? "bg-primary/10 translate-y-[-2px]" : "group-hover:bg-slate-50"
                )}>
                  <item.icon className={cn("w-6 h-6", isActive && "stroke-[2.5px]")} />
                </div>
                <span className="text-[10px] font-medium tracking-wide">
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50 px-6 py-4">
      <div className="flex items-center justify-between max-w-2xl mx-auto">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <Pill className="w-5 h-5" />
            </div>
            {title}
          </h1>
          {subtitle && <p className="text-sm text-slate-500 mt-0.5 ml-10 font-medium">{subtitle}</p>}
        </div>
      </div>
    </header>
  );
}
