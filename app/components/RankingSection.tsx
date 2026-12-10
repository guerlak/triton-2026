// RankingSection.tsx (Server Component)
import React from "react";
import { Trophy } from "lucide-react";
import RedLine from "../ui/RedLine";
import RankingClientWrapper from "./RankingClientWrapper"; // Vamos criar este abaixo
import MainButton from "../ui/MainButton";
import { fetchGeneralRanking } from "@/services/RankingService";
import { ApiRankingRepo } from "@/repositories/ApiRankingRepo";
import { getHomeDict } from "@/dictionaries";

export default async function RankingSection({ language = "en" }: { language?: string }) {
  const t = getHomeDict(language).ranking;
  const data = await fetchGeneralRanking(new ApiRankingRepo());

  if (!data) {
    return <div className="text-white p-20 text-center text-xs md:text-sm"><span className="bg-triton-red/70 p-4 rounded-sm">{t.errorLoading}</span></div>;
  }

  return (
    <section id="ranking" className="py-8 sm:py-14 bg-neutral-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-triton-red font-bold tracking-widest uppercase mb-1.5 sm:mb-2 text-xs sm:text-sm flex items-center justify-center gap-2">
            <Trophy className="w-4 h-4 sm:w-5 sm:h-5" /> {t.eyebrow}
          </h2>
          <h3 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase text-white mb-3 sm:mb-6">
            {t.title}
          </h3>
          <p className="text-gray-400 max-w-4xl mx-auto text-xs sm:text-base md:text-lg mt-2 sm:mt-4">
            {t.description}
          </p>
        </div>

        {/* Passamos os dados para o componente Client que cuidará do Modal e Motion */}
        <RankingClientWrapper initialAthletes={data} />

        <div className="text-center py-6 sm:py-10">
          <MainButton href="/ranking">{t.fullRanking}</MainButton>
        </div>
      </div>
      <RedLine />
    </section>
  );
}