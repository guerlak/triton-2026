"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Zap,
  Waves,
  Bike,
  PersonStanding,
  CheckCircle,
  Blend,
} from "lucide-react";

import MainButton from "../ui/MainButton";
import { getHomeDict } from "@/dictionaries";

const TritonExperienceCards: React.FC<{ language?: string }> = ({
  language = "en",
}) => {
  const t = getHomeDict(language).tritonCards;
  return (
    <section
      className="py-8 sm:py-12 md:py-20 bg-triton-dark overflow-hidden relative"
      id="formats"
    >
      <div className="text-center mb-8 sm:mb-14 md:mb-16">
        <h2 className="text-triton-red font-bold tracking-widest uppercase mb-1.5 sm:mb-2 text-xs sm:text-sm md:text-lg">
          {t.eyebrow}
        </h2>
        <h3 className="text-2xl sm:text-3xl md:text-5xl font-black uppercase text-white leading-tight">
          {t.title}
        </h3>
        <p className="text-gray-400 max-w-4xl mx-auto text-xs sm:text-base md:text-lg mt-3 sm:mt-4 px-4 sm:px-8">
          <strong>TRITON</strong> {t.descriptionLead} <strong>TRITON 1</strong>{" "}
          {t.descriptionAnd} <strong>TRITON 3</strong>. {t.descriptionBody}{" "}
          <strong>TRITON</strong> {t.descriptionEnd}
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-triton-red font-black tracking-widest uppercase text-sm mb-4 hidden"
          >
            Choose your challenge
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-7xl font-black uppercase text-white tracking-tighter leading-none"
          ></motion.h3>
        </div>

        <div
          className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-6 pb-4 md:grid md:grid-cols-2 md:gap-8 
        lg:gap-12 md:pb-0 md:overflow-x-visible [scrollbar-width:none] [-ms-overflow-style:none] 
        [&::-webkit-scrollbar]:hidden"
        >
          {/* Triton 1 Card */}
          <motion.div
            initial={{ opacity: 0, x: -150 }}
            animate={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="shrink-0 w-[88%] md:w-full snap-center group relative bg-neutral-900 rounded-3xl sm:rounded-[2.5rem] 
            p-6 sm:p-10 lg:p-16 border-3 border-white/5 hover:border-triton-red transition-all
            duration-500 overflow-hidden"
          >
            <div className="absolute top-[-140px] right-[-20px] p-8 opacity-7 group-hover:opacity-40 duration-300 transition-opacity">
              <span className="text-triton-red text-[20em] italic font-black">
                1
              </span>
            </div>

            <div className="relative z-10">
              <div
                className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-triton-red/10 border border-triton-red/20
               text-triton-red text-[11px] sm:text-xs font-black uppercase tracking-widest mb-6 sm:mb-8"
              >
                <Clock size={14} />
                {t.triton1.badge}
              </div>

              <h4 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase mb-4 sm:mb-6 tracking-tighter">
                Triton <span className="text-triton-red">1</span>
              </h4>

              <p className="text-sm sm:text-base md:text-xl text-gray-400 mb-6 sm:mb-10 leading-relaxed max-w-md">
                {t.triton1.descStart} <strong>{t.triton1.descHighlight}</strong>
                {t.triton1.descEnd}
              </p>

              <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <Zap className="text-triton-red w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold uppercase tracking-wide text-xs sm:text-base">
                      {t.triton1.f1Title}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {t.triton1.f1Desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <CheckCircle className="text-triton-red w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold uppercase tracking-wide text-xs sm:text-base">
                      {t.triton1.f2Title}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {t.triton1.f2Desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <Blend className="text-triton-red w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold uppercase tracking-wide text-xs sm:text-base">
                      {t.triton1.f3Title}
                    </p>
                    <p className="text-gray-400 text-xs sm:text-sm">
                      {t.triton1.f3Desc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-white/5">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-800 border-2 border-neutral-900 flex items-center justify-center">
                    <Waves size={13} className="text-gray-400" />
                  </div>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-800 border-2 border-neutral-900 flex items-center justify-center">
                    <Bike size={13} className="text-gray-400" />
                  </div>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-800 border-2 border-neutral-900 flex items-center justify-center">
                    <PersonStanding size={13} className="text-gray-400" />
                  </div>
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest">
                  {t.triton1.courseLabel}
                </span>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm mt-3 sm:mt-4">
                {t.triton1.courseDesc}
              </p>
            </div>
          </motion.div>

          {/* Triton 3 Card */}
          <motion.div
            initial={{ opacity: 0, x: 150 }}
            animate={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="shrink-0 w-[88%] md:w-full snap-center group relative bg-neutral-900 rounded-3xl sm:rounded-[2.5rem]
            p-6 sm:p-10 lg:p-16 border-3 border-white/5 hover:border-triton-red transition-all
            duration-500 overflow-hidden"
          >
            <div className="absolute top-[-140px] right-[-20px] p-8 opacity-7 group-hover:opacity-40 duration-300 transition-opacity">
              <span className="text-triton-red text-[20em] italic font-black">
                3
              </span>
            </div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-triton-red/10 border border-triton-red/20 text-triton-red text-[11px] sm:text-xs font-black uppercase tracking-widest mb-6 sm:mb-8">
                <Calendar size={14} />
                {t.triton3.badge}
              </div>

              <h4 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white uppercase mb-4 sm:mb-6 tracking-tighter">
                Triton <span className="text-triton-red">3</span>
              </h4>

              <p className="text-sm sm:text-base md:text-xl text-gray-400 mb-6 sm:mb-10 leading-relaxed max-w-md">
                {t.triton3.desc}
              </p>

              <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-12">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <Calendar className="text-triton-red w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold uppercase tracking-wide text-xs sm:text-base">
                      {t.triton3.f1Title}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {t.triton3.f1Desc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <Zap className="text-triton-red w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold uppercase tracking-wide text-xs sm:text-base">
                      {t.triton3.f2Title}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {t.triton3.f2Desc}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                    <CheckCircle className="text-triton-red w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <div>
                    <p className="text-white font-bold uppercase tracking-wide text-xs sm:text-base">
                      {t.triton3.f3Title}
                    </p>
                    <p className="text-gray-500 text-xs sm:text-sm">
                      {t.triton3.f3Desc}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 pt-6 sm:pt-8 border-t border-white/5 bottom-0">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-800 border-2 border-neutral-900 flex items-center justify-center">
                    <Waves size={13} className="text-gray-400" />
                  </div>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-800 border-2 border-neutral-900 flex items-center justify-center">
                    <Bike size={13} className="text-gray-400" />
                  </div>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-neutral-800 border-2 border-neutral-900 flex items-center justify-center">
                    <PersonStanding size={13} className="text-gray-400" />
                  </div>
                </div>
                <span className="text-[11px] sm:text-xs font-bold text-gray-500 uppercase tracking-widest">
                  {t.triton3.courseLabel}
                </span>
              </div>
              <p className="text-gray-400 text-xs sm:text-sm mt-3 sm:mt-4">
                {t.triton3.courseDesc}
              </p>
            </div>
          </motion.div>
        </div>
        <div className="mt-8 sm:mt-12 md:mt-20 text-center">
          <MainButton href="/about">{t.moreInfo}</MainButton>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-triton-red to-transparent"></div>
    </section>
  );
};

export default TritonExperienceCards;
