"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Languages } from "lucide-react";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
      className="flex items-center gap-2 px-3 py-1.5 rounded-md text-slate-400 hover:text-slate-200 transition-colors text-sm"
      aria-label="Switch Language"
    >
      <Languages className="w-4 h-4" />
      <span className="font-medium">{language === "zh" ? "EN" : "中文"}</span>
    </button>
  );
}
