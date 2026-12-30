import Image from "next/image";
import { Trophy, Users } from "lucide-react";
import finalsChampImg from "@/public/images/world-finals/finals-champ.jpg";

interface WorldFinalsChampionshipSectionProps {
  year?: number;
}

export default function WorldFinalsChampionshipSection({
  year = 2027,
}: WorldFinalsChampionshipSectionProps) {
  return (
    <section
      id="championship-open"
      className="relative w-full min-h-[580px] md:min-h-[640px] flex items-center overflow-hidden bg-black py-8 sm:py-12 md:py-20 border-b border-white/10"
    >
      {/* Background Image (Athlete Centered on Mobile, Full Composition on Desktop) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src={finalsChampImg}
          alt="TRITON World Finals Champion"
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-[78%_center] md:object-center opacity-45 md:opacity-100"
        />
        {/* Desktop: subtle left gradient for text legibility without hiding the diagonal texture */}
        <div className="hidden md:block absolute inset-0 bg-linear-to-r from-black/80 via-black/40 via-45% to-transparent" />
        {/* Top/bottom subtle vignette */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/50" />
        {/* Mobile: balanced dark overlay so cards & text remain crisp */}
        <div className="md:hidden absolute inset-0 bg-black/55" />
      </div>

      {/* Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-6 sm:space-y-8">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full border border-triton-red/40 bg-triton-red/10 backdrop-blur-md">
            <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-triton-red flex items-center gap-2">
              <Trophy className="w-3.5 h-3.5 text-triton-red" />
              {"WORLD FINALS " + year}
            </span>
          </div>

          {/* Headline + Red Bar */}
          <div className="space-y-3 sm:space-y-4">
            <h2 className="font-black italic uppercase tracking-tight text-white leading-tight">
              <span className="block text-2xl sm:text-3xl md:text-5xl">
                OPEN TO EVERYONE.
              </span>
              <span className="block text-lg sm:text-2xl md:text-3xl mt-1 text-white/95">
                A CHANCE TO BECOME CHAMPION.
              </span>
            </h2>
            <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-triton-red" />
          </div>

          {/* Two-Column Feature Comparison (Cards on Mobile, Clean Columns on Desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-0 pt-1 sm:pt-2">


            {/* Triton Athletes */}


            <div className="flex items-start gap-3.5 sm:block rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:rounded-none sm:border-0 sm:border-r sm:border-white/25 sm:bg-transparent sm:p-0 sm:pr-8 sm:space-y-3">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-triton-red/10 border border-triton-red/25 flex items-center justify-center sm:w-auto sm:h-auto sm:bg-transparent sm:border-0 sm:block">
                <Trophy
                  className="w-5 h-5 sm:w-9 sm:h-9 text-triton-red sm:text-white stroke-[1.75] sm:stroke-[1.5]"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1 sm:space-y-1.5">
                <h3 className="text-sm sm:text-lg font-black uppercase tracking-wide text-white">
                  TRITON ATHLETES
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Priority registration if you competed in any TRITON event in 2026 or 2027.
                  <br className="hidden sm:inline" /> Previous participants
                  receive an exclusive early-access invitation by email.
                </p>
              </div>
            </div>

            {/* Open Entry */}
            <div className="flex items-start gap-3.5 sm:block rounded-xl border border-white/10 bg-white/[0.04] p-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:pl-8 sm:space-y-3">
              <div className="shrink-0 w-10 h-10 rounded-lg bg-triton-red/10 border border-triton-red/25 flex items-center justify-center sm:w-auto sm:h-auto sm:bg-transparent sm:border-0 sm:block">
                <Users
                  className="w-5 h-5 sm:w-9 sm:h-9 text-triton-red sm:text-white stroke-[1.75] sm:stroke-[1.5]"
                  aria-hidden="true"
                />
              </div>
              <div className="space-y-1 sm:space-y-1.5">
                <h3 className="text-sm sm:text-lg font-black uppercase tracking-wide text-white">
                  OPEN ENTRY
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Never raced a TRITON event? You can still compete in the TRITON World Final.
                  This event require no prior qualification. Open do all athletes.
                  <br className="hidden sm:inline" />
                </p>
              </div>
            </div>
          </div>

          {/* 01 / 02 Registration Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 rounded-xl border border-white/10 bg-neutral-950/90 p-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 sm:pt-2">
            {/* Step 01 */}
            <div className="flex items-center sm:items-start gap-3">
              <div className="flex items-center shrink-0 sm:pt-0.5">
                <span className="w-7 h-7 rounded-full bg-triton-red text-white text-xs font-black flex items-center justify-center shadow-md shadow-triton-red/30">
                  01
                </span>
                <span className="w-4 sm:w-6 h-px bg-triton-red/70 ml-1.5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black uppercase tracking-wide text-white">
                  EARLY ACCESS
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 sm:text-gray-300 mt-0.5">
                  For previous TRITON participants
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div className="flex items-center sm:items-start gap-3 pt-3 border-t border-white/10 sm:pt-0 sm:border-t-0">
              <div className="flex items-center shrink-0 sm:pt-0.5">
                <span className="w-7 h-7 rounded-full bg-triton-red text-white text-xs font-black flex items-center justify-center shadow-md shadow-triton-red/30">
                  02
                </span>
                <span className="w-4 sm:w-6 h-px bg-triton-red/70 ml-1.5" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black uppercase tracking-wide text-white">
                  GENERAL REGISTRATION
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 sm:text-gray-300 mt-0.5">
                  Open to all athletes
                </p>
              </div>
            </div>
          </div>

          {/* Callout Banner */}
          <div className="pt-1 sm:pt-2">
            <div className="flex sm:inline-flex items-center justify-center border sm:border-2 border-triton-red bg-black/70 backdrop-blur-xs px-4 sm:px-8 py-2.5 sm:py-3 -skew-x-6 sm:-skew-x-12 text-center">
              <span className="skew-x-6 sm:skew-x-12 text-[11px] sm:text-sm font-black uppercase tracking-wider sm:tracking-widest text-white">
                PREVIOUS TRITON ATHLETE? CHECK YOUR INBOX
              </span>
            </div>
          </div>
        </div>
      </div>
    </section >
  );
}
