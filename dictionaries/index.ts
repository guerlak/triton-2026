import enDict from "./en.json";
import ptDict from "./pt.json";

export type SiteLanguage = "en" | "pt-BR";

export function isPortuguese(language?: string): boolean {
  return language === "pt-BR" || language === "pt";
}

export function getHomeDict(language?: string) {
  return isPortuguese(language) ? ptDict.home : enDict.home;
}
