import { EventData } from "@/eventdata";

function pickNonEmpty(
  translated: string | undefined,
  fallback: string,
): string {
  return translated && translated.trim().length > 0 ? translated : fallback;
}

/**
 * Merges `event.translations.en` onto the base EventData when rendering in English.
 * Any empty translation field gracefully falls back to the base event content.
 */
export function applyEventTranslation(
  event: EventData,
  language: string,
): EventData {
  if (language !== "en" || !event.translations?.en) {
    return event;
  }

  const en = event.translations.en;

  const mergeDiscipline = (key: "swim" | "bike" | "run") => {
    const base = event.formats?.[key];
    const tr = en.formats?.[key];
    if (!base || !tr) return base;

    return {
      ...base,
      day: pickNonEmpty(tr.day, base.day),
      date: pickNonEmpty(tr.date, base.date),
      title: pickNonEmpty(tr.title, base.title),
      description: pickNonEmpty(tr.description, base.description),
      details:
        tr.details && tr.details.some((d) => d.trim().length > 0)
          ? tr.details.map((d, idx) =>
              pickNonEmpty(d, base.details?.[idx] || ""),
            )
          : base.details,
    };
  };

  const mergedFormats = event.formats
    ? {
        ...event.formats,
        swim: mergeDiscipline("swim")!,
        bike: mergeDiscipline("bike")!,
        run: mergeDiscipline("run")!,
      }
    : event.formats;

  const mergedSchedule = event.schedule
    ? {
        ...event.schedule,
        title: pickNonEmpty(en.schedule?.title, event.schedule.title),
        subtitle: pickNonEmpty(en.schedule?.subtitle, event.schedule.subtitle),
        importantNote: pickNonEmpty(
          en.schedule?.importantNote,
          event.schedule.importantNote,
        ),
        days: event.schedule.days.map((day, dIdx) => {
          const trDay = en.schedule?.days?.[dIdx];
          if (!trDay) return day;
          return {
            ...day,
            date: pickNonEmpty(trDay.date, day.date),
            title: pickNonEmpty(trDay.title, day.title),
            subtitle: pickNonEmpty(trDay.subtitle, day.subtitle),
            events: day.events.map((ev, eIdx) => {
              const trEv = trDay.events?.[eIdx];
              if (!trEv) return ev;
              return {
                ...ev,
                title: pickNonEmpty(trEv.title, ev.title),
                description: ev.description
                  ? pickNonEmpty(trEv.description, ev.description)
                  : trEv.description || ev.description,
                location: ev.location
                  ? pickNonEmpty(trEv.location, ev.location)
                  : trEv.location || ev.location,
              };
            }),
          };
        }),
      }
    : event.schedule;

  const mergedLocations = event.locations
    ? {
        ...event.locations,
        description: pickNonEmpty(
          en.locations?.description,
          event.locations.description,
        ),
        experience: event.locations.experience
          ? {
              ...event.locations.experience,
              pois: event.locations.experience.pois.map((poi, idx) => {
                const trPoi = en.locations?.experience?.pois?.[idx];
                if (!trPoi) return poi;
                return {
                  ...poi,
                  title: pickNonEmpty(trPoi.title, poi.title),
                  desc: pickNonEmpty(trPoi.desc, poi.desc),
                };
              }),
            }
          : event.locations.experience,
        logistics: event.locations.logistics?.map((item, idx) => {
          const trItem = en.locations?.logistics?.[idx];
          if (!trItem) return item;
          return {
            ...item,
            title: pickNonEmpty(trItem.title, item.title),
            detail: pickNonEmpty(trItem.detail, item.detail),
            sub: pickNonEmpty(trItem.sub, item.sub),
          };
        }),
        resort: event.locations.resort
          ? {
              ...event.locations.resort,
              title: pickNonEmpty(
                en.locations?.resort?.title,
                event.locations.resort.title,
              ),
              description: pickNonEmpty(
                en.locations?.resort?.description,
                event.locations.resort.description,
              ),
              buttonText: pickNonEmpty(
                en.locations?.resort?.buttonText,
                event.locations.resort.buttonText,
              ),
              benefits:
                en.locations?.resort?.benefits &&
                en.locations.resort.benefits.some((b) => b.trim().length > 0)
                  ? event.locations.resort.benefits.map((b, idx) =>
                      pickNonEmpty(en.locations?.resort?.benefits?.[idx], b),
                    )
                  : event.locations.resort.benefits,
            }
          : event.locations.resort,
      }
    : event.locations;

  return {
    ...event,
    title: pickNonEmpty(en.title, event.title),
    subtitle: pickNonEmpty(en.subtitle, event.subtitle),
    location: pickNonEmpty(en.location, event.location),
    venue: pickNonEmpty(en.venue, event.venue),
    dateText: pickNonEmpty(en.dateText, event.dateText),
    fullDateText: pickNonEmpty(en.fullDateText, event.fullDateText),
    formats: mergedFormats,
    schedule: mergedSchedule,
    locations: mergedLocations,
  };
}
