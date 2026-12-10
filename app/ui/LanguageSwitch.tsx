"use client";

import { useRouter } from "next/navigation";
import { isPortuguese } from "@/dictionaries";

interface LanguageSwitchProps {
  language?: string;
  className?: string;
}

export default function LanguageSwitch({
  language = "en",
  className = "",
}: LanguageSwitchProps) {
  const router = useRouter();
  const isPt = isPortuguese(language);

  const handleChange = (nextLang: "en" | "pt-BR") => {
    if ((nextLang === "pt-BR" && isPt) || (nextLang === "en" && !isPt)) {
      return;
    }
    document.cookie = `triton_event_lang=${nextLang}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-md border border-white/10 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${className}`}
      role="group"
      aria-label="Language selector"
    >
      <button
        type="button"
        onClick={() => handleChange("en")}
        className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
          !isPt
            ? "bg-white/15 text-white"
            : "text-gray-500 hover:text-gray-200"
        }`}
      >
        EN
      </button>
      <span className="text-white/20">/</span>
      <button
        type="button"
        onClick={() => handleChange("pt-BR")}
        className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
          isPt
            ? "bg-white/15 text-white"
            : "text-gray-500 hover:text-gray-200"
        }`}
      >
        PT
      </button>
    </div>
  );
}
