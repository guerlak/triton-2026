import React from "react";
import { Calendar as CalendarIcon } from "lucide-react";
import Link from "next/link";
import { EVENT_DATA_MAP, EventData } from "@/eventdata";
import CountryFlag from "@/app/ui/CountryFlag";
import { getHomeDict } from "@/dictionaries";

interface CalendarSectionProps {
  events?: EventData[];
  language?: string;
}

const CalendarSection: React.FC<CalendarSectionProps> = ({
  events,
  language = "en",
}) => {
  const t = getHomeDict(language).calendar;
  const sourceEvents =
    events && events.length > 0 ? events : Object.values(EVENT_DATA_MAP);
  const calendarEvents = [...sourceEvents]
    .sort((a, b) => (a.targetDate || "").localeCompare(b.targetDate || ""))
    .map((event) => ({
      date: event.dateText,
      location:
        event.title === "Rio de Janeiro"
          ? "Rio de Janeiro, RJ"
          : event.title === "Salvador"
            ? "Salvador, BA"
            : event.title,
      country: event.country,
      flag: event.flag,
      status: event.status,
      year: event.year,
      format: event.eventFormat === "triton3" ? "Triton 3" : "Triton 1",
      eventFormat: event.eventFormat,
      slug: event.slug,
    }));

  const currentYear = new Date().getFullYear();

  const events2026 = calendarEvents.filter((e) => e.year === currentYear);
  const eventsFuture = calendarEvents.filter(
    (e) => e.year > currentYear || e.status === "Planned",
  );

  return (
    <section
      id="calendar"
      className="py-10 sm:py-16 md:py-24 bg-triton-gray relative"
    >
      <div className="absolute top-0 left-0 w-full h-20 bg-linear-to-b from-black to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 sm:mb-14 md:mb-20 gap-4 sm:gap-6">
          <div>
            <h2 className="text-triton-red font-bold tracking-widest uppercase mb-1 sm:mb-2 text-xs sm:text-sm">
              {t.eyebrow}
            </h2>
            <h3 className="text-3xl sm:text-4xl md:text-6xl font-black uppercase text-white">
              {t.title}
            </h3>
          </div>
          <div className="md:text-right">
            <p className="text-lg sm:text-xl font-bold text-white">
              {t.getReady}
            </p>
            <p className="text-gray-400 text-xs sm:text-sm mb-2">
              {t.nationalities}
            </p>
            <Link
              href="/events"
              className="text-triton-red text-sm sm:text-base font-bold uppercase hover:opacity-75"
            >
              {t.checkGlobalCalendar} &rarr;
            </Link>
          </div>
        </div>

        {/* 2026 Timeline */}
        <div className="mb-8 sm:mb-12">
          <h4 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-8 border-l-4 border-triton-red pl-3 sm:pl-4">
            {currentYear} {t.races}{" "}
            <span className="text-xs sm:text-sm font-normal text-gray-500 ml-1.5 sm:ml-2">
              {t.officialStages}
            </span>
          </h4>
          <div className="flex overflow-x-auto snap-x snap-mandatory sm:snap-none sm:grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pb-4 sm:pb-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {events2026.map((event, idx) => (
              <div
                key={idx}
                className="shrink-0 w-[85%] sm:w-auto snap-center bg-neutral-900 p-5 sm:p-6 rounded-xl border-t-4 border-triton-red hover:transform hover:-translate-y-2 transition-transform duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start mb-3 sm:mb-4">
                    <CountryFlag
                      flag={event.flag}
                      country={event.country}
                      className="w-8 h-6"
                    />
                    <div className="flex gap-1.5">
                      {event.status === "Completed" && (
                        <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 sm:py-1 rounded uppercase">
                          {t.completed}
                        </span>
                      )}
                      {event.location.includes("Final") && (
                        <span className="bg-yellow-500 text-black text-[10px] font-bold px-2 py-0.5 sm:py-1 rounded uppercase">
                          Final Mundial
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="mb-2">
                    <span className="text-triton-red font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2">
                      <CalendarIcon size={14} /> {event.date}
                    </span>
                  </div>
                  <h5 className="text-lg sm:text-xl font-black text-white uppercase mb-1">
                    {event.location}
                  </h5>
                  <p className="text-gray-500 text-xs sm:text-sm">
                    {event.country}
                  </p>
                  <span className="inline-block bg-white/10 text-white text-[10px] font-bold px-2 py-1 mt-3 sm:mt-4 rounded uppercase">
                    {event.format}
                  </span>
                </div>

                <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-white/5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <Link
                    href={`/events/${event.eventFormat}/${event.slug}`}
                    className="text-triton-red sm:text-white text-xs font-bold uppercase hover:text-triton-red flex items-center gap-1"
                  >
                    {t.moreInfo} &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Future Locations */}
        <div>
          <h4 className="text-sm sm:text-xl font-bold text-gray-400 mb-3 sm:mb-8 border-l-4 border-white/20 pl-2.5 sm:pl-4">
            {t.comingSoon}
          </h4>
          <div className="flex flex-wrap gap-1.5 sm:gap-4">
            {eventsFuture.map((event, idx) => (
              <div
                key={idx}
                className="flex items-center bg-white/5 px-2.5 py-1 sm:px-6 sm:py-3 rounded-full border border-white/5 hover:border-white/20 transition-colors"
              >
                <CountryFlag
                  flag={event.flag}
                  country={event.country}
                  className="mr-1.5 sm:mr-3 w-5 h-3.5 sm:w-8 sm:h-6"
                />
                <p className="font-bold text-white uppercase text-[10px] sm:text-sm tracking-wide">
                  {event.location}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CalendarSection;
