// RankingSection.tsx (Server Component)
import React from "react";
import { Trophy } from "lucide-react";
import RedLine from "../ui/RedLine";
import RankingClientWrapper from "./RankingClientWrapper";
import MainButton from "../ui/MainButton";
import { fetchGeneralRanking } from "@/services/RankingService";
import { ApiRankingRepo } from "@/repositories/ApiRankingRepo";
import { getHomeDict } from "@/dictionaries";
import { Athlete } from "@/model/ranking";

const NON_EVENT_KEYS = new Set([
  "bib",
  "tritonid",
  "contest",
  "name",
  "gender",
  "club",
  "country",
  "nation",
  "nationflag",
  "rank",
  "points",
  "distance",
  "agegroup",
  "global standings",
  "national standings",
  "swim ranking",
  "bike ranking",
  "run ranking",
  "total points",
]);

const PLACEHOLDER_EVENT_RE = /^event\d+$/i;
const FEATURED_BUCKETS = [
  "Women::Sprint",
  "Women::Middle",
  "Women::Long",
  "Men::Sprint",
  "Men::Middle",
  "Men::Long",
] as const;

export default async function RankingSection({
  language = "en",
}: {
  language?: string;
}) {
  const t = getHomeDict(language).ranking;
  const data = await fetchGeneralRanking(new ApiRankingRepo());

  if (!data) {
    return (
      <div className="text-white p-20 text-center text-xs md:text-sm">
        <span className="bg-triton-red/70 p-4 rounded-sm">
          {t.errorLoading}
        </span>
      </div>
    );
  }

  // Extract event keys and keep only Top 3 per Gender x Distance before serializing to client
  const eventKeysSet = new Set<string>();
  const buckets = new Map<string, Athlete[]>();
  for (const key of FEATURED_BUCKETS) {
    buckets.set(key, []);
  }

  for (const athlete of data) {
    for (const key of Object.keys(athlete)) {
      const lower = key.toLowerCase();
      if (NON_EVENT_KEYS.has(lower)) continue;
      if (PLACEHOLDER_EVENT_RE.test(key)) {
        const val = athlete[key];
        if (!val || val === "-" || val === "") continue;
      }
      eventKeysSet.add(key);
    }

    const bucketKey = `${athlete.Gender}::${athlete.Contest}`;
    const bucket = buckets.get(bucketKey);
    if (bucket && bucket.length < 3) {
      bucket.push(athlete);
    }
  }

  const topAthletes = FEATURED_BUCKETS.flatMap((key) => buckets.get(key) ?? []);
  const eventKeys = Array.from(eventKeysSet);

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

        <RankingClientWrapper
          initialAthletes={topAthletes}
          initialEventKeys={eventKeys}
        />

        <div className="text-center py-6 sm:py-10">
          <MainButton href="/ranking">{t.fullRanking}</MainButton>
        </div>
      </div>
      <RedLine />
    </section>
  );
}
