import Image from "next/image";
import { ChevronRight, Trophy, Users } from "lucide-react";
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
      className="relative w-full min-h-[680px] lg:min-h-[760px] flex items-center overflow-hidden bg-black py-16 sm:py-20 lg:py-24 border-b border-white/10"
    >
      {/* Full-width Background Image (Dark Diagonal Texture Left + Athlete Right) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src={finalsChampImg}
          alt="TRITON World Finals Champion"
          fill
          quality={90}
          sizes="100vw"
          className="object-cover object-right md:object-center opacity-50 md:opacity-100"
        />
        {/* Subtle left gradient for text legibility without hiding the diagonal texture */}
        <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 via-45% to-transparent hidden md:block" />
        {/* Top/bottom subtle vignette */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-black/50" />
        {/* Mobile readability overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/80 to-black/50 md:hidden" />
      </div>

      {/* Left-aligned Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-7 sm:space-y-8">
          {/* Slanted Red Pill */}
          <div>
            <div className="inline-block bg-triton-red px-5 py-1.5 -skew-x-12 shadow-lg shadow-triton-red/20">
              <span className="block skew-x-12 text-xs sm:text-sm font-black italic uppercase tracking-widest text-white">
                WORLD FINALS {year}
              </span>
            </div>
          </div>

          {/* Headline + Red Bar */}
          <div className="space-y-4">
            <h2 className="font-black italic uppercase tracking-tight text-white leading-[1.05]">
              <span className="block text-3xl sm:text-5xl lg:text-[3.35rem]">
                OPEN TO EVERYONE.
              </span>
              <span className="block text-xl sm:text-3xl lg:text-[2.15rem] mt-1 text-white/95">
                A CHANCE TO BECOME CHAMPION.
              </span>
            </h2>
            <div className="w-24 h-1.5 bg-triton-red" />
          </div>

          {/* Two-Column Feature Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-0 pt-2">
            {/* Open Entry */}
            <div className="sm:pr-8 sm:border-r sm:border-white/25 space-y-3">
              <Users
                className="w-9 h-9 text-white stroke-[1.5]"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-white">
                  OPEN ENTRY
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  No qualification required.
                  <br />
                  Register and race on the world stage.
                </p>
              </div>
            </div>

            {/* Triton Athletes */}
            <div className="sm:pl-8 space-y-3">
              <Trophy
                className="w-9 h-9 text-white stroke-[1.5]"
                aria-hidden="true"
              />
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-extrabold uppercase tracking-wide text-white">
                  TRITON ATHLETES
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Priority registration.
                  <br />
                  Previous participants receive an exclusive early-access
                  invitation by email.
                </p>
              </div>
            </div>
          </div>

          {/* 01 / 02 Registration Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 pt-2">
            {/* Step 01 */}
            <div className="flex items-start gap-3">
              <div className="flex items-center shrink-0 pt-0.5">
                <span className="w-7 h-7 rounded-full bg-triton-red text-white text-xs font-black flex items-center justify-center">
                  01
                </span>
                <span className="w-6 h-px bg-triton-red/70 ml-1.5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold uppercase tracking-wide text-white">
                  EARLY ACCESS
                </h4>
                <p className="text-xs text-gray-300 mt-0.5">
                  For previous TRITON participants
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div className="flex items-start gap-3">
              <div className="flex items-center shrink-0 pt-0.5">
                <span className="w-7 h-7 rounded-full bg-triton-red text-white text-xs font-black flex items-center justify-center">
                  02
                </span>
                <span className="w-6 h-px bg-triton-red/70 ml-1.5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold uppercase tracking-wide text-white">
                  GENERAL REGISTRATION
                </h4>
                <p className="text-xs text-gray-300 mt-0.5">
                  Open to all athletes
                </p>
              </div>
            </div>
          </div>

          {/* Slanted Callout Banner */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-3 border-2 border-triton-red bg-black/70 backdrop-blur-xs px-5 sm:px-7 py-3 -skew-x-12">
              <span className="skew-x-12 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white">
                PREVIOUS TRITON ATHLETE? CHECK YOUR INBOX
              </span>
              <ChevronRight
                className="w-4 h-4 text-triton-red skew-x-12 shrink-0 stroke-[3]"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
