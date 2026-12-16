import React from "react";
import {
  Trophy,
  Activity,
  Award,
  CheckCircle2,
  Users,
  AlertTriangle,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import Footer from "@/app/components/Footer";

export default function ScoreSystemPage() {
  const navItems = [
    { id: "triton1", label: "1. TRITON 1" },
    { id: "triton3", label: "2. TRITON 3" },
    { id: "global-ranking", label: "3. Global Ranking" },
    { id: "clubs", label: "4. Clubs Competition" },
    { id: "points-chart", label: "5. Points Chart" },
  ];

  const triton3Rules = [
    {
      text: "All athletes are timed electronically, with times published by gender, distance (SPRINT, MIDDLE, or LONG), age group, and/or team.",
    },
    {
      text: "At the end of each day, finishing positions among athletes eligible for the event's TRITON 3 ranking are converted into points: 1 point for 1st place, 2 points for 2nd place, 3 points for 3rd place, and so on down to the final ranked finisher.",
    },
    {
      text: "Only athletes competing in the full triathlon count toward this stage-point ranking — athletes entered in single-discipline races are excluded from the points order. For example, if an athlete finishes 3rd across the water in the swim race, but the two swimmers ahead are only doing a standalone swim entry, the full-triathlon athlete is ranked 1st among full-triathlon contenders and receives 1 point for that stage.",
    },
    {
      text: "At the end of the event, stage points are added together — unlike traditional points systems, lower points are better, and the athlete with the lowest total points wins the event's TRITON 3 ranking.",
    },
    {
      label: "Tiebreaker",
      text: "if athletes finish tied on total points, head-to-head stage results decide the order — the athlete who finishes ahead of the tied competitor in more stages ranks higher.",
    },
    {
      label: "Stage awards and DNFs",
      text: "In addition to the overall TRITON 3 standings, organizers may award individual stage prizes. Athletes who do not finish (DNF) a stage receive no points for that stage and are consequently ineligible for the final TRITON 3 ranking at the end of the event. For example, an athlete who scores 1 point in the swim and 3 points in the bike, but receives a DNF in the run, is out of contention for the final TRITON 3 ranking.",
    },
  ];

  const triton3Example = [
    {
      prev: "3rd",
      next: "1st",
      name: "ATHLETE 3",
      swim: "00:49:58",
      swimPts: "1st",
      bike: "04:38:22",
      bikePts: "1st",
      run: "03:01:35",
      runPts: "6th",
      total: 8,
    },
    {
      prev: "2nd",
      next: "2nd",
      name: "ATHLETE 2",
      swim: "00:54:58",
      swimPts: "3rd",
      bike: "04:42:08",
      bikePts: "4th",
      run: "02:51:45",
      runPts: "2nd",
      total: 9,
    },
    {
      prev: "5th",
      next: "3rd",
      name: "ATHLETE 5",
      swim: "00:57:58",
      swimPts: "5th",
      bike: "04:41:49",
      bikePts: "3rd",
      run: "02:57:57",
      runPts: "4th",
      total: 12,
    },
    {
      prev: "6th",
      next: "4th",
      name: "ATHLETE 6",
      swim: "00:56:32",
      swimPts: "4th",
      bike: "04:48:47",
      bikePts: "6th",
      run: "02:57:35",
      runPts: "3rd",
      total: 13,
    },
    {
      prev: "7th",
      next: "5th",
      name: "ATHLETE 7",
      swim: "01:02:39",
      swimPts: "6th",
      bike: "04:41:39",
      bikePts: "2nd",
      run: "02:58:20",
      runPts: "5th",
      total: 13,
    },
    {
      prev: "4th",
      next: "6th",
      name: "ATHLETE 4",
      swim: "00:50:57",
      swimPts: "2nd",
      bike: "04:43:12",
      bikePts: "5th",
      run: "03:02:49",
      runPts: "7th",
      total: 14,
    },
    {
      prev: "1st",
      next: "7th",
      name: "ATHLETE 1",
      swim: "01:03:01",
      swimPts: "7th",
      bike: "05:01:23",
      bikePts: "7th",
      run: "02:05:58",
      runPts: "1st",
      total: 15,
    },
  ];

  const globalRankingHighlights = [
    {
      label: "Equal format value",
      text: "TRITON 1 and TRITON 3 award the same standard points for the same finishing position.",
    },
    {
      label: "Top 3 results",
      text: "only an athlete's three highest-scoring regular-season TRITON results count toward the TRITON Global Ranking total.",
    },
    {
      label: "Championship multiplier (3×)",
      text: "the World Championship result is added separately at three times standard points, making the championship the highest-value race of the season without overshadowing consistent season-long racing.",
    },
    {
      label: "Season reset",
      text: "the season concludes at the World Championship — or at the final official race in years when no championship is held. At the end of each season, all ranking points reset to zero for the new year, while past champions remain recorded on the website, engraved on the series' traveling trophy, and shipped a trophy to the address provided by the winning athlete.",
    },
  ];

  const rankingCategories = [
    { label: "Scope", text: "Global Ranking" },
    { label: "Distances", text: "SPRINT, MIDDLE e LONG" },
    {
      label: "Gender",
      text: "as defined in the official competition regulations.",
    },
    { label: "Divisions", text: "Overall" },
    {
      label: "Tiebreaker",
      text: "if athletes are tied on total ranking points, the athlete with the highest time difference to the second place finisher, is the winner",
    },
  ];

  const clubSteps = [
    {
      label: "Register",
      text: "athletes enter their club name during registration.",
    },
    {
      label: "Match",
      text: "every club member must enter the exact same club name.",
    },
    {
      label: "Score",
      text: "each athlete earns points for their finishing position based on the TRITON points chart.",
    },
    {
      label: "Add",
      text: "points earned by all athletes registered under the same club name are summed together.",
    },
    {
      label: "Award",
      text: "Top-scoring clubs receive recognition at the event, with the local race organizer having full discretion over whether to present physical awards or solely recognize the winning club on-site, alongside official club standings published on the TRITON website.",
    },
  ];

  const clubExampleRows = [
    { athlete: "Athlete 1", position: "1st", points: "3,000", total: "—" },
    { athlete: "Athlete 2", position: "4th", points: "2,760", total: "—" },
    { athlete: "Athlete 3", position: "10th", points: "2,280", total: "—" },
    { athlete: "Athlete 4", position: "25th", points: "1,600", total: "—" },
    { athlete: "Athlete 5", position: "51st+", points: "400", total: "—" },
  ];

  const standardPointsRows = [
    { pos1: "1st", pts1: "3,000", pos2: "25th", pts2: "1,600" },
    { pos1: "2nd", pts1: "2,920", pos2: "26th", pts2: "1,560" },
    { pos1: "3rd", pts1: "2,840", pos2: "27th", pts2: "1,520" },
    { pos1: "4th", pts1: "2,760", pos2: "28th", pts2: "1,480" },
    { pos1: "5th", pts1: "2,680", pos2: "29th", pts2: "1,440" },
    { pos1: "6th", pts1: "2,600", pos2: "30th", pts2: "1,400" },
    { pos1: "7th", pts1: "2,520", pos2: "31st", pts2: "1,360" },
    { pos1: "8th", pts1: "2,440", pos2: "32nd", pts2: "1,320" },
    { pos1: "9th", pts1: "2,360", pos2: "33rd", pts2: "1,280" },
    { pos1: "10th", pts1: "2,280", pos2: "34th", pts2: "1,240" },
    { pos1: "11th", pts1: "2,200", pos2: "35th", pts2: "1,200" },
    { pos1: "12th", pts1: "2,120", pos2: "36th", pts2: "1,160" },
    { pos1: "13th", pts1: "2,080", pos2: "37th", pts2: "1,120" },
    { pos1: "14th", pts1: "2,040", pos2: "38th", pts2: "1,080" },
    { pos1: "15th", pts1: "2,000", pos2: "39th", pts2: "1,040" },
    { pos1: "16th", pts1: "1,960", pos2: "40th", pts2: "1,000" },
    { pos1: "17th", pts1: "1,920", pos2: "41st", pts2: "960" },
    { pos1: "18th", pts1: "1,880", pos2: "42nd", pts2: "920" },
    { pos1: "19th", pts1: "1,840", pos2: "43rd", pts2: "880" },
    { pos1: "20th", pts1: "1,800", pos2: "44th", pts2: "840" },
    { pos1: "21st", pts1: "1,760", pos2: "45th", pts2: "800" },
    { pos1: "22nd", pts1: "1,720", pos2: "46th", pts2: "760" },
    { pos1: "23rd", pts1: "1680", pos2: "47th", pts2: "720" },
    { pos1: "24th", pts1: "1640", pos2: "51st and beyond", pts2: "400" },
  ];

  return (
    <div className="bg-neutral-950 min-h-screen text-white flex flex-col pt-20">
      <main className="grow">
        {/* Header Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24 border-b border-white/5 font-sans">
          <div className="flex items-center gap-3 text-triton-red mb-6">
            <Activity className="w-6 h-6 ml-[-4px]" />
            <span className="font-black uppercase tracking-[0.4em] text-xs">
              Regulations
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase text-white leading-tight tracking-tight break-words mb-6 sm:mb-8">
            Scoring <span className="text-triton-red italic">System</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-400 font-sans leading-relaxed max-w-3xl">
            A comprehensive guide to how TRITON evaluates, scores, and ranks
            athlete performance across TRITON 1 and TRITON 3, the TRITON Global
            Ranking, and the TRITON Clubs Competition — using one unified points
            engine to reward individual achievement and team momentum at every
            event.
          </p>
        </section>

        {/* Main 2-Column Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-20">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 relative">
            {/* Aside Navigation */}
            <aside className="lg:w-72 shrink-0 lg:sticky lg:top-32 h-fit order-2 lg:order-1">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                <h3 className="text-xs font-black uppercase tracking-widest text-triton-red mb-6 pb-4 border-b border-white/5 font-sans">
                  Scoring Sections
                </h3>
                <nav className="space-y-1 font-sans">
                  {navItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="flex items-center gap-3 text-sm text-gray-400 hover:text-white hover:bg-white/5 py-2 px-3 rounded-lg transition-all group"
                    >
                      <ChevronRight className="w-3 h-3 text-triton-red opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Content Area */}
            <article className="grow space-y-16 sm:space-y-24 order-1 lg:order-2 max-w-4xl font-sans">
              {/* Section 1 - TRITON 1 */}
              <section
                id="triton1"
                className="space-y-6 sm:space-y-8 scroll-mt-32"
              >
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-triton-red italic text-xl shrink-0">
                    1
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                      TRITON 1
                    </h2>
                    <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm font-bold mt-1">
                      Single-Day Traditional Triathlon
                    </p>
                  </div>
                </div>

                <div className="text-gray-400 leading-relaxed text-xs sm:text-base md:text-lg space-y-6">
                  <p>
                    TRITON 1 is a single-day competition in the traditional
                    triathlon format, featuring swim, bike, and run completed in
                    that order with the race clock running continuously. The
                    winner is the first athlete to cross the finish line at the
                    end of the run — or the athlete with the fastest total
                    elapsed time when the race starts in waves.
                  </p>
                  <p>
                    Event standings follow the conventional triathlon format,
                    determined by total time across all three disciplines.
                    Alongside event standings, official TRITON 1 results feed
                    into the TRITON Global Ranking and the TRITON Clubs
                    Competition according to the official points chart.
                  </p>

                  <div className="bg-white/5 p-4 sm:p-6 md:p-8 border-l-4 border-triton-red rounded-r-2xl">
                    <h3 className="text-white font-black uppercase tracking-wider text-xs sm:text-sm mb-2">
                      Mix &amp; Match Division
                    </h3>
                    <p className="text-gray-300 text-xs sm:text-sm md:text-base leading-relaxed">
                      Athletes entered in the Mix &amp; Match category are
                      participating on a non-competitive basis only.
                      Consequently, Mix &amp; Match participants are not
                      eligible for event awards or podium placements and do not
                      earn points toward the TRITON Global Ranking.
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 2 - TRITON 3 */}
              <section
                id="triton3"
                className="space-y-6 sm:space-y-8 scroll-mt-32"
              >
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-triton-red italic text-xl shrink-0">
                    3
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                      TRITON 3
                    </h2>
                    <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm font-bold mt-1">
                      Stage-Based Multi-Day Format
                    </p>
                  </div>
                </div>

                <div className="text-gray-400 leading-relaxed text-xs sm:text-base md:text-lg space-y-6">
                  <p>
                    TRITON 3 is a stage-based triathlon in which swim, bike, and
                    run take place on separate days over two or three
                    consecutive days. Because of this stage format, athletes
                    have the flexibility to enter and race in just one or two
                    disciplines if they choose.
                  </p>
                  <p>
                    However, official TRITON 3 event standings and series points
                    are awarded only to athletes competing in the full triathlon
                    across swim, bike, and run — who, individually or as part of
                    a team — earn points toward the overall event classification
                    (that event&apos;s TRITON 3 ranking) and the TRITON Global
                    Ranking. Athletes who enter individual disciplines on a
                    standalone basis, or who combine all three disciplines
                    separately outside a full triathlon entry, do not score
                    points.
                  </p>

                  <div className="pt-2 space-y-4">
                    <h3 className="text-white font-black uppercase tracking-widest text-xs sm:text-sm">
                      How TRITON 3 Scoring Works:
                    </h3>
                    <div className="space-y-3">
                      {triton3Rules.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex gap-3 sm:gap-4 p-4 sm:p-5 bg-white/5 rounded-xl border border-white/5"
                        >
                          <CheckCircle2 className="w-5 h-5 text-triton-red shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-sm md:text-base text-gray-300 leading-relaxed">
                            {item.label && (
                              <strong className="text-white">
                                {item.label}:{" "}
                              </strong>
                            )}
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TRITON 3 Scoring Example Table */}
                  <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                    <div className="p-4 sm:p-6 border-b border-white/10 bg-white/5">
                      <h3 className="text-xs sm:text-sm font-black uppercase tracking-widest text-triton-red">
                        TRITON 3 Scoring Example
                      </h3>
                      <p className="text-[11px] sm:text-xs text-gray-400 mt-1">
                        Showing how consistency across all three disciplines
                        defines the most well-rounded triathlete.
                      </p>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[550px] sm:min-w-full">
                        <thead>
                          <tr className="text-[9px] sm:text-[10px] uppercase tracking-wider text-gray-500 border-b border-white/5 bg-black/40">
                            <th className="px-2.5 sm:px-4 py-3 font-black text-center w-12">
                              Prev.
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-center text-triton-red w-14">
                              Current
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black">
                              Athlete
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-center">
                              Swim (#)
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-center">
                              Bike (#)
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-center">
                              Run (#)
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-right text-white">
                              Total Pts
                            </th>
                          </tr>
                        </thead>
                        <tbody className="text-[11px] sm:text-xs font-sans">
                          {triton3Example.map((row, i) => (
                            <tr
                              key={i}
                              className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors whitespace-nowrap"
                            >
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-center text-gray-500 font-mono">
                                {row.prev}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-center font-black text-triton-red font-mono">
                                {row.next}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-bold text-white italic">
                                {row.name}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-center">
                                <span className="text-gray-300 font-mono text-xs sm:text-sm">
                                  {row.swim}
                                </span>
                                <span className="ml-1 sm:ml-2 font-black text-white/60 text-[10px] sm:text-xs">
                                  ({row.swimPts})
                                </span>
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-center">
                                <span className="text-gray-300 font-mono text-xs sm:text-sm">
                                  {row.bike}
                                </span>
                                <span className="ml-1 sm:ml-2 font-black text-white/60 text-[10px] sm:text-xs">
                                  ({row.bikePts})
                                </span>
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-center">
                                <span className="text-gray-300 font-mono text-xs sm:text-sm">
                                  {row.run}
                                </span>
                                <span className="ml-1 sm:ml-2 font-black text-white/60 text-[10px] sm:text-xs">
                                  ({row.runPts})
                                </span>
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right font-black text-white text-xs sm:text-sm font-mono">
                                {row.total}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 3 - Global Ranking */}
              <section
                id="global-ranking"
                className="space-y-6 sm:space-y-8 scroll-mt-32"
              >
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="p-3 bg-triton-red/10 rounded-xl text-triton-red border border-triton-red/20 shrink-0">
                    <Trophy className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                      Global Ranking
                    </h2>
                    <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm font-bold mt-1">
                      Unified Season-Long Points Engine
                    </p>
                  </div>
                </div>

                <div className="text-gray-400 leading-relaxed text-xs sm:text-base md:text-lg space-y-6">
                  <p>
                    The TRITON Global Ranking brings together results from
                    official TRITON 1 and TRITON 3 events under one consistent
                    points model, giving both formats equal sporting value for
                    the same finishing position.
                  </p>

                  {/* Final Ranking Formula */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-4 sm:p-6 md:p-8 space-y-5">
                    <p className="text-white font-black uppercase tracking-wider text-xs sm:text-sm flex items-center gap-2">
                      <Award className="w-5 h-5 text-triton-red shrink-0" />
                      Final Ranking Formula
                    </p>
                    <p className="text-white font-mono text-xs sm:text-sm md:text-base bg-black/50 border border-white/10 rounded-xl px-4 py-3">
                      Final Score = Up to Top 3 Regular-Season Results + (World
                      Championship Points × 3)
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                      {globalRankingHighlights.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-black/30 border border-white/5 rounded-xl p-4 sm:p-5"
                        >
                          <h4 className="text-white font-bold text-sm sm:text-base mb-1.5">
                            {item.label}
                          </h4>
                          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-white font-black uppercase tracking-widest text-xs sm:text-sm">
                      Ranking Categories &amp; Rules:
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {rankingCategories.map((item, idx) => (
                        <div
                          key={idx}
                          className={`bg-white/5 border border-white/5 rounded-xl p-4 flex gap-3 items-start ${
                            idx === rankingCategories.length - 1
                              ? "sm:col-span-2"
                              : ""
                          }`}
                        >
                          <CheckCircle2 className="w-5 h-5 text-triton-red shrink-0 mt-0.5" />
                          <p className="text-xs sm:text-sm text-gray-300">
                            <strong className="text-white block mb-0.5">
                              {item.label}
                            </strong>
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 4 - TRITON Clubs Competition */}
              <section
                id="clubs"
                className="space-y-6 sm:space-y-8 scroll-mt-32"
              >
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20 shrink-0">
                    <Users className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                      TRITON Clubs Competition
                    </h2>
                    <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm font-bold mt-1">
                      Team Turnout &amp; Event-Level Scoring
                    </p>
                  </div>
                </div>

                <div className="text-gray-400 leading-relaxed text-xs sm:text-base md:text-lg space-y-6">
                  <p>
                    The TRITON Clubs Competition is a standalone event-level
                    competition held at every TRITON race, turning club turnout
                    and individual results into a combined team score. The club
                    with the highest point total at that event wins — there is
                    no season-long club ranking (each event crowns its own club
                    winners).
                  </p>

                  <div className="space-y-4">
                    <h3 className="text-white font-black uppercase tracking-widest text-xs sm:text-sm">
                      How It Works in 5 Steps:
                    </h3>
                    <div className="space-y-3">
                      {clubSteps.map((step, idx) => (
                        <div
                          key={idx}
                          className="flex gap-4 p-4 sm:p-5 bg-white/5 rounded-xl border border-white/5"
                        >
                          <div className="text-triton-red font-black text-lg sm:text-xl shrink-0">
                            0{idx + 1}.
                          </div>
                          <div>
                            <h4 className="text-white font-bold text-sm sm:text-base mb-1">
                              {step.label}
                            </h4>
                            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                              {step.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-triton-red/10 p-4 sm:p-6 border border-triton-red/30 rounded-2xl flex gap-3 sm:gap-4 items-start">
                    <AlertTriangle className="w-5 h-5 text-triton-red shrink-0 mt-0.5" />
                    <p className="text-gray-200 text-xs sm:text-sm md:text-base leading-relaxed">
                      <strong className="text-white uppercase tracking-wider">
                        Critical Registration Rule:{" "}
                      </strong>
                      Club names must be standardized. Differences in spelling,
                      spacing, abbreviations, or punctuation can prevent the
                      system from grouping athletes under the same club.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-6">
                      <h3 className="text-white font-bold text-base sm:text-lg mb-2">
                        Roster size
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        Bringing more club athletes to the start line creates
                        more point-scoring opportunities for the club.
                      </p>
                    </div>
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-6">
                      <h3 className="text-white font-bold text-base sm:text-lg mb-2">
                        Race placement
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        Stronger finishing positions generate higher point
                        totals, directly lifting the club&apos;s score.
                      </p>
                    </div>
                  </div>

                  {/* Illustrative Event Score — Club A */}
                  <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                    <div className="p-4 sm:p-6 border-b border-white/10 bg-white/5">
                      <h3 className="text-xs sm:text-sm font-black uppercase tracking-widest text-triton-red">
                        Illustrative Event Score — Club A
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="text-[10px] uppercase tracking-wider text-gray-500 border-b border-white/5 bg-black/40">
                            <th className="px-2.5 sm:px-4 py-3 font-black">
                              Athlete
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-center">
                              Finishing Position
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-right">
                              Points
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-right text-white">
                              Club Total
                            </th>
                          </tr>
                        </thead>
                        <tbody className="text-xs sm:text-sm font-sans">
                          {clubExampleRows.map((row, i) => (
                            <tr
                              key={i}
                              className="border-b border-white/5 hover:bg-white/5 transition-colors whitespace-nowrap"
                            >
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-bold text-white">
                                {row.athlete}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-center text-gray-300 font-mono">
                                {row.position}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right text-gray-300 font-mono">
                                {row.points}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right text-gray-500 font-mono">
                                {row.total}
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-triton-red/10 font-black whitespace-nowrap">
                            <td className="px-2.5 sm:px-4 py-3 text-white">
                              Club A Event Score
                            </td>
                            <td className="px-2.5 sm:px-4 py-3 text-center text-gray-500 font-mono">
                              —
                            </td>
                            <td className="px-2.5 sm:px-4 py-3 text-right text-gray-500 font-mono">
                              —
                            </td>
                            <td className="px-2.5 sm:px-4 py-3 text-right text-triton-red font-mono">
                              10,040 points
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 5 - Official Standard Points Chart */}
              <section
                id="points-chart"
                className="space-y-6 sm:space-y-8 scroll-mt-32"
              >
                <div className="flex items-center gap-4 border-b border-white/5 pb-6">
                  <div className="p-3 bg-white/5 rounded-xl text-triton-red border border-white/10 shrink-0">
                    <BarChart3 className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                      Official Standard Points Chart
                    </h2>
                    <p className="text-gray-500 uppercase tracking-widest text-xs sm:text-sm font-bold mt-1">
                      Global Ranking &amp; Clubs Competition Values
                    </p>
                  </div>
                </div>

                <div className="text-gray-400 leading-relaxed text-xs sm:text-base md:text-lg space-y-6">
                  <p>
                    The chart below sets the standard points awarded by
                    finishing position. These values power both the Global
                    Ranking and the event-level Clubs Competition. At the World
                    Championship, individual ranking points are multiplied by 3.
                  </p>

                  <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="text-[10px] uppercase tracking-wider text-gray-400 border-b border-white/10 bg-black/40">
                            <th className="px-2.5 sm:px-4 py-3 font-black">
                              Position
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-right border-r border-white/10">
                              Points
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black">
                              Position
                            </th>
                            <th className="px-2.5 sm:px-4 py-3 font-black text-right">
                              Points
                            </th>
                          </tr>
                        </thead>
                        <tbody className="text-xs sm:text-sm font-mono">
                          {standardPointsRows.map((row, idx) => (
                            <tr
                              key={idx}
                              className="border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors whitespace-nowrap"
                            >
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-bold text-white">
                                {row.pos1}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right text-triton-red font-bold border-r border-white/10">
                                {row.pts1}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 font-bold text-white">
                                {row.pos2}
                              </td>
                              <td className="px-2.5 sm:px-4 py-2.5 sm:py-3 text-right text-triton-red font-bold">
                                {row.pts2}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </section>
            </article>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
