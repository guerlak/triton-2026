"use client";

import { Globe } from "lucide-react";
import { EventData } from "@/eventdata";
import { FormatsFormState, DisciplineKey } from "./FormatsEditor";
import { ScheduleFormState } from "./ScheduleEditor";
import { LocationsFormState } from "./LocationsEditor";

export type EnTranslationState = NonNullable<
  NonNullable<EventData["translations"]>["en"]
>;

interface TranslationsEditorProps {
  value: EnTranslationState;
  onChange: (next: EnTranslationState) => void;
  baseGeneral: {
    title: string;
    subtitle: string;
    location: string;
    venue: string;
    dateText: string;
    fullDateText: string;
  };
  baseFormats: FormatsFormState;
  baseSchedule: ScheduleFormState;
  baseLocations: LocationsFormState;
}

export default function TranslationsEditor({
  value,
  onChange,
  baseGeneral,
  baseFormats,
  baseSchedule,
  baseLocations,
}: TranslationsEditorProps) {
  const updateGeneral = (patch: Partial<EnTranslationState>) => {
    onChange({ ...value, ...patch });
  };

  const updateFormat = (
    key: DisciplineKey,
    patch: {
      day?: string;
      date?: string;
      title?: string;
      description?: string;
      details?: string[];
    },
  ) => {
    onChange({
      ...value,
      formats: {
        ...value.formats,
        [key]: {
          ...value.formats?.[key],
          ...patch,
        },
      },
    });
  };

  const updateScheduleHeader = (patch: {
    title?: string;
    subtitle?: string;
    importantNote?: string;
  }) => {
    onChange({
      ...value,
      schedule: {
        ...value.schedule,
        ...patch,
      },
    });
  };

  const updateScheduleDay = (
    dayIdx: number,
    patch: { date?: string; title?: string; subtitle?: string },
  ) => {
    const days = [...(value.schedule?.days || [])];
    days[dayIdx] = { ...days[dayIdx], ...patch };
    onChange({
      ...value,
      schedule: { ...value.schedule, days },
    });
  };

  const updateScheduleEvent = (
    dayIdx: number,
    evIdx: number,
    patch: { title?: string; description?: string; location?: string },
  ) => {
    const days = [...(value.schedule?.days || [])];
    const events = [...(days[dayIdx]?.events || [])];
    events[evIdx] = { ...events[evIdx], ...patch };
    days[dayIdx] = { ...days[dayIdx], events };
    onChange({
      ...value,
      schedule: { ...value.schedule, days },
    });
  };

  const updatePoi = (idx: number, patch: { title?: string; desc?: string }) => {
    const pois = [...(value.locations?.experience?.pois || [])];
    pois[idx] = { ...pois[idx], ...patch };
    onChange({
      ...value,
      locations: {
        ...value.locations,
        experience: { ...value.locations?.experience, pois },
      },
    });
  };

  const updateLogistic = (
    idx: number,
    patch: { title?: string; detail?: string; sub?: string },
  ) => {
    const logistics = [...(value.locations?.logistics || [])];
    logistics[idx] = { ...logistics[idx], ...patch };
    onChange({
      ...value,
      locations: { ...value.locations, logistics },
    });
  };

  const updateResort = (patch: {
    title?: string;
    description?: string;
    buttonText?: string;
    benefits?: string[];
  }) => {
    onChange({
      ...value,
      locations: {
        ...value.locations,
        resort: { ...value.locations?.resort, ...patch },
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
        <Globe className="w-5 h-5 text-[#df1f26] shrink-0 mt-0.5" />
        <div>
          <h3 className="text-sm font-semibold text-white">
            English Translation (EN)
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Shown when visitors switch this PT-BR event to English. Leave any
            field blank to keep the Portuguese text as fallback.
          </p>
        </div>
      </div>

      {/* 1. General Info */}
      <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#df1f26]">
          1. General Info (EN)
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Title{" "}
              <span className="text-zinc-500">
                ({baseGeneral.title || "—"})
              </span>
            </label>
            <input
              type="text"
              value={value.title || ""}
              onChange={(e) => updateGeneral({ title: e.target.value })}
              placeholder={baseGeneral.title}
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Subtitle{" "}
              <span className="text-zinc-500">
                ({baseGeneral.subtitle || "—"})
              </span>
            </label>
            <input
              type="text"
              value={value.subtitle || ""}
              onChange={(e) => updateGeneral({ subtitle: e.target.value })}
              placeholder={baseGeneral.subtitle}
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Location{" "}
              <span className="text-zinc-500">
                ({baseGeneral.location || "—"})
              </span>
            </label>
            <input
              type="text"
              value={value.location || ""}
              onChange={(e) => updateGeneral({ location: e.target.value })}
              placeholder={baseGeneral.location}
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Arena / Venue{" "}
              <span className="text-zinc-500">
                ({baseGeneral.venue || "—"})
              </span>
            </label>
            <input
              type="text"
              value={value.venue || ""}
              onChange={(e) => updateGeneral({ venue: e.target.value })}
              placeholder={baseGeneral.venue}
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Short Date Text{" "}
              <span className="text-zinc-500">
                ({baseGeneral.dateText || "—"})
              </span>
            </label>
            <input
              type="text"
              value={value.dateText || ""}
              onChange={(e) => updateGeneral({ dateText: e.target.value })}
              placeholder={baseGeneral.dateText}
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-400 mb-1">
              Full Date Text{" "}
              <span className="text-zinc-500">
                ({baseGeneral.fullDateText || "—"})
              </span>
            </label>
            <input
              type="text"
              value={value.fullDateText || ""}
              onChange={(e) => updateGeneral({ fullDateText: e.target.value })}
              placeholder={baseGeneral.fullDateText}
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>
        </div>
      </div>

      {/* 2. Formats & Courses */}
      <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#df1f26]">
          2. Formats &amp; Courses (EN)
        </h4>
        {(["swim", "bike", "run"] as DisciplineKey[]).map((key) => {
          const base = baseFormats[key];
          const tr = value.formats?.[key] || {};
          return (
            <div
              key={key}
              className="p-4 bg-[#1b1b1b] border border-white/10 rounded-xl space-y-3"
            >
              <h5 className="text-xs font-bold uppercase text-white">{key}</h5>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={tr.day || ""}
                  onChange={(e) => updateFormat(key, { day: e.target.value })}
                  placeholder={`Day (${base.day || "Day 1"})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                />
                <input
                  type="text"
                  value={tr.date || ""}
                  onChange={(e) => updateFormat(key, { date: e.target.value })}
                  placeholder={`Date (${base.date || "9 Sept"})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                />
                <input
                  type="text"
                  value={tr.title || ""}
                  onChange={(e) => updateFormat(key, { title: e.target.value })}
                  placeholder={`Title (${base.title})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                />
              </div>
              <textarea
                rows={4}
                value={tr.description || ""}
                onChange={(e) =>
                  updateFormat(key, { description: e.target.value })
                }
                placeholder="English HTML description..."
                className="w-full bg-[#141414] border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono focus:outline-none focus:border-[#df1f26]"
              />
              {base.details.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] text-gray-400">
                    Course Details (EN)
                  </span>
                  {base.details.map((ptDetail, idx) => (
                    <input
                      key={idx}
                      type="text"
                      value={tr.details?.[idx] || ""}
                      onChange={(e) => {
                        const details = [...(tr.details || [])];
                        details[idx] = e.target.value;
                        updateFormat(key, { details });
                      }}
                      placeholder={ptDetail}
                      className="w-full bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 3. Schedule */}
      {baseSchedule.days.length > 0 && (
        <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#df1f26]">
            3. Schedule (EN)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="text"
              value={value.schedule?.title || ""}
              onChange={(e) => updateScheduleHeader({ title: e.target.value })}
              placeholder={`Title (${baseSchedule.title || "Official Schedule"})`}
              className="bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
            />
            <input
              type="text"
              value={value.schedule?.subtitle || ""}
              onChange={(e) =>
                updateScheduleHeader({ subtitle: e.target.value })
              }
              placeholder={`Subtitle (${baseSchedule.subtitle || ""})`}
              className="bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
            />
          </div>
          <textarea
            rows={2}
            value={value.schedule?.importantNote || ""}
            onChange={(e) =>
              updateScheduleHeader({ importantNote: e.target.value })
            }
            placeholder={`Important Note (${baseSchedule.importantNote || ""})`}
            className="w-full bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
          />

          {baseSchedule.days.map((day, dIdx) => {
            const trDay = value.schedule?.days?.[dIdx] || {};
            return (
              <div
                key={dIdx}
                className="p-3 bg-[#1b1b1b] border border-white/10 rounded-xl space-y-2"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={trDay.date || ""}
                    onChange={(e) =>
                      updateScheduleDay(dIdx, { date: e.target.value })
                    }
                    placeholder={`Date (${day.date})`}
                    className="bg-[#141414] border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs"
                  />
                  <input
                    type="text"
                    value={trDay.title || ""}
                    onChange={(e) =>
                      updateScheduleDay(dIdx, { title: e.target.value })
                    }
                    placeholder={`Title (${day.title})`}
                    className="bg-[#141414] border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs"
                  />
                  <input
                    type="text"
                    value={trDay.subtitle || ""}
                    onChange={(e) =>
                      updateScheduleDay(dIdx, { subtitle: e.target.value })
                    }
                    placeholder={`Subtitle (${day.subtitle})`}
                    className="bg-[#141414] border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs"
                  />
                </div>
                {day.events.map((ev, eIdx) => {
                  const trEv = trDay.events?.[eIdx] || {};
                  return (
                    <div
                      key={eIdx}
                      className="grid grid-cols-1 md:grid-cols-3 gap-2 pl-3 border-l border-white/10"
                    >
                      <input
                        type="text"
                        value={trEv.title || ""}
                        onChange={(e) =>
                          updateScheduleEvent(dIdx, eIdx, {
                            title: e.target.value,
                          })
                        }
                        placeholder={`Activity (${ev.title})`}
                        className="bg-[#141414] border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs"
                      />
                      <input
                        type="text"
                        value={trEv.location || ""}
                        onChange={(e) =>
                          updateScheduleEvent(dIdx, eIdx, {
                            location: e.target.value,
                          })
                        }
                        placeholder={`Location (${ev.location || ""})`}
                        className="bg-[#141414] border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs"
                      />
                      <input
                        type="text"
                        value={trEv.description || ""}
                        onChange={(e) =>
                          updateScheduleEvent(dIdx, eIdx, {
                            description: e.target.value,
                          })
                        }
                        placeholder={`Description (${ev.description || ""})`}
                        className="bg-[#141414] border border-white/10 rounded-lg px-2.5 py-1.5 text-white text-xs"
                      />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      {/* 4. Locations & Travel */}
      {(baseLocations.pois.length > 0 ||
        baseLocations.logistics.length > 0 ||
        baseLocations.resort.title) && (
        <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#df1f26]">
            4. Locations &amp; Travel (EN)
          </h4>

          {baseLocations.pois.map((poi, idx) => {
            const trPoi = value.locations?.experience?.pois?.[idx] || {};
            return (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-2 gap-2 bg-[#1b1b1b] p-3 rounded-xl border border-white/10"
              >
                <input
                  type="text"
                  value={trPoi.title || ""}
                  onChange={(e) => updatePoi(idx, { title: e.target.value })}
                  placeholder={`POI Title (${poi.title})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
                <input
                  type="text"
                  value={trPoi.desc || ""}
                  onChange={(e) => updatePoi(idx, { desc: e.target.value })}
                  placeholder={`POI Desc (${poi.desc})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
              </div>
            );
          })}

          {baseLocations.logistics.map((item, idx) => {
            const trItem = value.locations?.logistics?.[idx] || {};
            return (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-3 gap-2 bg-[#1b1b1b] p-3 rounded-xl border border-white/10"
              >
                <input
                  type="text"
                  value={trItem.title || ""}
                  onChange={(e) =>
                    updateLogistic(idx, { title: e.target.value })
                  }
                  placeholder={`Title (${item.title})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
                <input
                  type="text"
                  value={trItem.detail || ""}
                  onChange={(e) =>
                    updateLogistic(idx, { detail: e.target.value })
                  }
                  placeholder={`Detail (${item.detail})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
                <input
                  type="text"
                  value={trItem.sub || ""}
                  onChange={(e) => updateLogistic(idx, { sub: e.target.value })}
                  placeholder={`Sub (${item.sub})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
              </div>
            );
          })}

          {baseLocations.resort.title && (
            <div className="p-3 bg-[#1b1b1b] border border-white/10 rounded-xl space-y-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                <input
                  type="text"
                  value={value.locations?.resort?.title || ""}
                  onChange={(e) => updateResort({ title: e.target.value })}
                  placeholder={`Hotel Title (${baseLocations.resort.title})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
                <input
                  type="text"
                  value={value.locations?.resort?.buttonText || ""}
                  onChange={(e) => updateResort({ buttonText: e.target.value })}
                  placeholder={`Button (${baseLocations.resort.buttonText})`}
                  className="bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
              </div>
              <textarea
                rows={2}
                value={value.locations?.resort?.description || ""}
                onChange={(e) => updateResort({ description: e.target.value })}
                placeholder={`Hotel Description (${baseLocations.resort.description})`}
                className="w-full bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
              />
              {baseLocations.resort.benefits.map((benefit, idx) => (
                <input
                  key={idx}
                  type="text"
                  value={value.locations?.resort?.benefits?.[idx] || ""}
                  onChange={(e) => {
                    const benefits = [
                      ...(value.locations?.resort?.benefits || []),
                    ];
                    benefits[idx] = e.target.value;
                    updateResort({ benefits });
                  }}
                  placeholder={`Benefit (${benefit})`}
                  className="w-full bg-[#141414] border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs"
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
