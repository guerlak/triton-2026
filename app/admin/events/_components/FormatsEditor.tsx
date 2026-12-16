"use client";

import { useState } from "react";
import {
  Plus,
  Trash2,
  Upload,
  Loader2,
  Waves,
  Bike,
  PersonStanding,
  Table2,
  MapPin,
} from "lucide-react";
import { uploadMediaApi } from "@/services/backendEventService";

export type DisciplineKey = "swim" | "bike" | "run";

export interface DistanceBarItem {
  label: string;
  val: string;
  p: number;
}

export interface DisciplineFormState {
  day: string;
  date: string;
  startTime: string;
  title: string;
  description: string;
  extraDescription: string;
  image: string;
  video: string;
  stravaId: string;
  stravaIds: {
    sprint: string;
    middle: string;
    long: string;
  };
  distances: DistanceBarItem[];
  details: string[];
}

export interface DistanceTableRow {
  name: string;
  swim: string;
  bike: string;
  run: string;
}

export interface FormatsFormState {
  swim: DisciplineFormState;
  bike: DisciplineFormState;
  run: DisciplineFormState;
  distanceTable: DistanceTableRow[];
  disableMixMatch: boolean;
}

const DEFAULT_DISCIPLINE_META: Record<
  DisciplineKey,
  { day: string; title: string }
> = {
  swim: { day: "Dia 1", title: "Natação" },
  bike: { day: "Dia 2", title: "Ciclismo" },
  run: { day: "Dia 3", title: "Corrida" },
};

export function createEmptyDiscipline(key: DisciplineKey): DisciplineFormState {
  return {
    day: DEFAULT_DISCIPLINE_META[key].day,
    date: "",
    startTime: "",
    title: DEFAULT_DISCIPLINE_META[key].title,
    description: "",
    extraDescription: "",
    image: "",
    video: "",
    stravaId: "",
    stravaIds: { sprint: "", middle: "", long: "" },
    distances: [
      { label: "Sprint", val: "", p: 33 },
      { label: "Middle", val: "", p: 66 },
      { label: "Long", val: "", p: 100 },
    ],
    details: [],
  };
}

export function createEmptyFormatsState(): FormatsFormState {
  return {
    swim: createEmptyDiscipline("swim"),
    bike: createEmptyDiscipline("bike"),
    run: createEmptyDiscipline("run"),
    distanceTable: [],
    disableMixMatch: false,
  };
}

export function hydrateFormatsState(formats?: any): FormatsFormState {
  const base = createEmptyFormatsState();
  if (!formats) return base;

  const hydrateDiscipline = (key: DisciplineKey): DisciplineFormState => {
    const raw = formats[key];
    if (!raw) return createEmptyDiscipline(key);

    return {
      day: raw.day || DEFAULT_DISCIPLINE_META[key].day,
      date: raw.date || "",
      startTime: raw.startTime || "",
      title: raw.title || DEFAULT_DISCIPLINE_META[key].title,
      description: raw.description || "",
      extraDescription: raw.extraDescription || "",
      image: typeof raw.image === "string" ? raw.image : "",
      video: typeof raw.video === "string" ? raw.video : "",
      stravaId: raw.stravaId || "",
      stravaIds: {
        sprint: raw.stravaIds?.sprint || "",
        middle: raw.stravaIds?.middle || "",
        long: raw.stravaIds?.long || "",
      },
      distances: Array.isArray(raw.distances) ? raw.distances : [],
      details: Array.isArray(raw.details) ? raw.details : [],
    };
  };

  return {
    swim: hydrateDiscipline("swim"),
    bike: hydrateDiscipline("bike"),
    run: hydrateDiscipline("run"),
    distanceTable: Array.isArray(formats.distanceTable)
      ? formats.distanceTable
      : [],
    disableMixMatch: Boolean(formats.disableMixMatch),
  };
}

export function serializeFormatsState(state: FormatsFormState) {
  const serializeDiscipline = (d: DisciplineFormState) => {
    const stravaIds =
      d.stravaIds.sprint || d.stravaIds.middle || d.stravaIds.long
        ? {
            sprint: d.stravaIds.sprint.trim(),
            middle: d.stravaIds.middle.trim(),
            long: d.stravaIds.long.trim(),
          }
        : undefined;

    return {
      day: d.day,
      date: d.date,
      startTime: d.startTime,
      title: d.title,
      description: d.description,
      extraDescription: d.extraDescription || undefined,
      image: d.image || null,
      video: d.video || null,
      stravaId: d.stravaId || undefined,
      stravaIds,
      distances: d.distances.filter(
        (item) => item.label.trim() || item.val.trim(),
      ),
      details: d.details.filter((item) => item.trim().length > 0),
    };
  };

  return {
    swim: serializeDiscipline(state.swim),
    bike: serializeDiscipline(state.bike),
    run: serializeDiscipline(state.run),
    distanceTable: state.distanceTable.filter(
      (row) =>
        row.name.trim() || row.swim.trim() || row.bike.trim() || row.run.trim(),
    ),
    disableMixMatch: state.disableMixMatch,
  };
}

interface FormatsEditorProps {
  formats: FormatsFormState;
  eventSlug: string;
  onChange: (next: FormatsFormState) => void;
  onFeedback?: (feedback: {
    type: "success" | "error";
    message: string;
  }) => void;
}

const DISCIPLINE_TABS: Array<{
  key: DisciplineKey;
  label: string;
  Icon: typeof Waves;
}> = [
  { key: "swim", label: "Swim", Icon: Waves },
  { key: "bike", label: "Bike", Icon: Bike },
  { key: "run", label: "Run", Icon: PersonStanding },
];

export default function FormatsEditor({
  formats,
  eventSlug,
  onChange,
  onFeedback,
}: FormatsEditorProps) {
  const [activeDiscipline, setActiveDiscipline] = useState<
    DisciplineKey | "table"
  >("swim");
  const [uploadingDiscipline, setUploadingDiscipline] =
    useState<DisciplineKey | null>(null);

  const updateDiscipline = (
    key: DisciplineKey,
    patch: Partial<DisciplineFormState>,
  ) => {
    onChange({
      ...formats,
      [key]: { ...formats[key], ...patch },
    });
  };

  const handleImageUpload = async (
    key: DisciplineKey,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingDiscipline(key);
    const folder = `events/${eventSlug || "new"}/formats/${key}`;
    const res = await uploadMediaApi(file, folder);
    setUploadingDiscipline(null);

    if (res.success && res.data) {
      updateDiscipline(key, { image: res.data.url });
      onFeedback?.({
        type: "success",
        message: `${key.toUpperCase()} image uploaded to Cloudflare R2!`,
      });
    } else {
      onFeedback?.({
        type: "error",
        message: res.message || `Error uploading ${key} image.`,
      });
    }
  };

  const addDistanceBar = (key: DisciplineKey) => {
    const current = formats[key].distances;
    updateDiscipline(key, {
      distances: [...current, { label: "", val: "", p: 50 }],
    });
  };

  const updateDistanceBar = (
    key: DisciplineKey,
    idx: number,
    patch: Partial<DistanceBarItem>,
  ) => {
    const distances = formats[key].distances.map((item, i) =>
      i === idx ? { ...item, ...patch } : item,
    );
    updateDiscipline(key, { distances });
  };

  const removeDistanceBar = (key: DisciplineKey, idx: number) => {
    const distances = formats[key].distances.filter((_, i) => i !== idx);
    updateDiscipline(key, { distances });
  };

  const addDetail = (key: DisciplineKey) => {
    updateDiscipline(key, { details: [...formats[key].details, ""] });
  };

  const updateDetail = (key: DisciplineKey, idx: number, value: string) => {
    const details = formats[key].details.map((d, i) => (i === idx ? value : d));
    updateDiscipline(key, { details });
  };

  const removeDetail = (key: DisciplineKey, idx: number) => {
    const details = formats[key].details.filter((_, i) => i !== idx);
    updateDiscipline(key, { details });
  };

  const addTableRow = () => {
    onChange({
      ...formats,
      distanceTable: [
        ...formats.distanceTable,
        { name: "", swim: "", bike: "", run: "" },
      ],
    });
  };

  const addDefaultTableRows = () => {
    onChange({
      ...formats,
      distanceTable: [
        { name: "SPRINT", swim: "", bike: "", run: "" },
        { name: "MIDDLE", swim: "", bike: "", run: "" },
        { name: "LONG", swim: "", bike: "", run: "" },
      ],
    });
  };

  const updateTableRow = (idx: number, patch: Partial<DistanceTableRow>) => {
    const distanceTable = formats.distanceTable.map((row, i) =>
      i === idx ? { ...row, ...patch } : row,
    );
    onChange({ ...formats, distanceTable });
  };

  const removeTableRow = (idx: number) => {
    const distanceTable = formats.distanceTable.filter((_, i) => i !== idx);
    onChange({ ...formats, distanceTable });
  };

  const currentDisc =
    activeDiscipline !== "table" ? formats[activeDiscipline] : null;

  return (
    <div className="space-y-6">
      {/* Sub-navigation for Swim / Bike / Run / Distance Table */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {DISCIPLINE_TABS.map(({ key, label, Icon }) => {
            const isActive = activeDiscipline === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveDiscipline(key)}
                className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                  isActive
                    ? "bg-[#df1f26] border-[#df1f26] text-white"
                    : "bg-[#171717] border-white/10 text-gray-300 hover:border-white/30"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setActiveDiscipline("table")}
            className={`inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-semibold border transition ${
              activeDiscipline === "table"
                ? "bg-[#df1f26] border-[#df1f26] text-white"
                : "bg-[#171717] border-white/10 text-gray-300 hover:border-white/30"
            }`}
          >
            <Table2 className="w-4 h-4" />
            <span>Distance Table ({formats.distanceTable.length})</span>
          </button>
        </div>

        <label className="flex items-center space-x-2 text-xs text-gray-300 cursor-pointer bg-[#171717] border border-white/10 px-3 py-2 rounded-xl">
          <input
            type="checkbox"
            checked={formats.disableMixMatch}
            onChange={(e) =>
              onChange({ ...formats, disableMixMatch: e.target.checked })
            }
            className="rounded border-white/20 bg-[#1b1b1b] text-[#df1f26] focus:ring-0"
          />
          <span>Disable Mix &amp; Match (TRITON 1)</span>
        </label>
      </div>

      {/* Discipline Editor */}
      {activeDiscipline !== "table" && currentDisc && (
        <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-5">
          <div className="border-b border-white/10 pb-4">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
              {activeDiscipline} Course &amp; Format
            </h3>
            <p className="text-xs text-gray-400">
              Configure day, start time, distances, description, media, and
              Strava routes.
            </p>
          </div>

          <div className="space-y-5">
            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Day Label <span className="text-zinc-500">(e.g. Dia 1)</span>
                </label>
                <input
                  type="text"
                  value={currentDisc.day}
                  onChange={(e) =>
                    updateDiscipline(activeDiscipline, { day: e.target.value })
                  }
                  placeholder="Dia 1"
                  className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Date <span className="text-zinc-500">(e.g. 9 Sept)</span>
                </label>
                <input
                  type="text"
                  value={currentDisc.date}
                  onChange={(e) =>
                    updateDiscipline(activeDiscipline, { date: e.target.value })
                  }
                  placeholder="9 Sept"
                  className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Start Time <span className="text-zinc-500">(e.g. 15:30)</span>
                </label>
                <input
                  type="text"
                  value={currentDisc.startTime}
                  onChange={(e) =>
                    updateDiscipline(activeDiscipline, {
                      startTime: e.target.value,
                    })
                  }
                  placeholder="15:30"
                  className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Title <span className="text-zinc-500">(e.g. Natação)</span>
                </label>
                <input
                  type="text"
                  value={currentDisc.title}
                  onChange={(e) =>
                    updateDiscipline(activeDiscipline, {
                      title: e.target.value,
                    })
                  }
                  placeholder="Natação"
                  className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26] transition"
                />
              </div>
            </div>

            {/* Image & Video */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Course Image (URL or R2 Upload)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={currentDisc.image}
                    onChange={(e) =>
                      updateDiscipline(activeDiscipline, {
                        image: e.target.value,
                      })
                    }
                    placeholder="https://..."
                    className="flex-1 bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26] transition"
                  />
                  <label className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-2 rounded-xl cursor-pointer transition">
                    {uploadingDiscipline === activeDiscipline ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(activeDiscipline, e)}
                      disabled={uploadingDiscipline === activeDiscipline}
                      className="hidden"
                    />
                  </label>
                </div>
                {currentDisc.image && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-white/10 h-28 bg-black">
                    <img
                      src={currentDisc.image}
                      alt={`${activeDiscipline} preview`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-300 mb-1">
                  Video URL <span className="text-zinc-500">(optional)</span>
                </label>
                <input
                  type="text"
                  value={currentDisc.video}
                  onChange={(e) =>
                    updateDiscipline(activeDiscipline, {
                      video: e.target.value,
                    })
                  }
                  placeholder="https://..."
                  className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26] transition"
                />
              </div>
            </div>

            {/* Description (HTML) */}
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1">
                Description{" "}
                <span className="text-zinc-500">
                  (supports HTML tags like &lt;p&gt;, &lt;ul&gt;,
                  &lt;strong&gt;)
                </span>
              </label>
              <textarea
                rows={6}
                value={currentDisc.description}
                onChange={(e) =>
                  updateDiscipline(activeDiscipline, {
                    description: e.target.value,
                  })
                }
                placeholder="<p>Describe the course, laps, aid stations, and rules...</p>"
                className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-[#df1f26] transition"
              />
            </div>

            {/* Distances */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                    Available Distances
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    Label (e.g. Sprint), Value (e.g. 600m), and Bar Percentage
                    (0–100).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addDistanceBar(activeDiscipline)}
                  className="inline-flex items-center space-x-1 text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Distance</span>
                </button>
              </div>

              {currentDisc.distances.map((dist, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={dist.label}
                    onChange={(e) =>
                      updateDistanceBar(activeDiscipline, idx, {
                        label: e.target.value,
                      })
                    }
                    placeholder="Sprint"
                    className="col-span-4 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                  />
                  <input
                    type="text"
                    value={dist.val}
                    onChange={(e) =>
                      updateDistanceBar(activeDiscipline, idx, {
                        val: e.target.value,
                      })
                    }
                    placeholder="600m"
                    className="col-span-4 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                  />
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={dist.p}
                    onChange={(e) =>
                      updateDistanceBar(activeDiscipline, idx, {
                        p: Number(e.target.value) || 0,
                      })
                    }
                    placeholder="33"
                    className="col-span-3 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                  />
                  <button
                    type="button"
                    onClick={() => removeDistanceBar(activeDiscipline, idx)}
                    className="col-span-1 flex justify-center text-red-400 hover:text-red-300 p-2 rounded hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Strava Route IDs */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-[#df1f26]" />
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                  Strava Embed Route IDs
                </h4>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">
                    Sprint ID
                  </label>
                  <input
                    type="text"
                    value={currentDisc.stravaIds.sprint}
                    onChange={(e) =>
                      updateDiscipline(activeDiscipline, {
                        stravaIds: {
                          ...currentDisc.stravaIds,
                          sprint: e.target.value,
                        },
                      })
                    }
                    placeholder="3442206601619587448"
                    className="w-full bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono focus:outline-none focus:border-[#df1f26]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">
                    Middle ID
                  </label>
                  <input
                    type="text"
                    value={currentDisc.stravaIds.middle}
                    onChange={(e) =>
                      updateDiscipline(activeDiscipline, {
                        stravaIds: {
                          ...currentDisc.stravaIds,
                          middle: e.target.value,
                        },
                      })
                    }
                    placeholder="3442186454436027514"
                    className="w-full bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono focus:outline-none focus:border-[#df1f26]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">
                    Long ID
                  </label>
                  <input
                    type="text"
                    value={currentDisc.stravaIds.long}
                    onChange={(e) =>
                      updateDiscipline(activeDiscipline, {
                        stravaIds: {
                          ...currentDisc.stravaIds,
                          long: e.target.value,
                        },
                      })
                    }
                    placeholder="3514199409116588682"
                    className="w-full bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono focus:outline-none focus:border-[#df1f26]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">
                    Single Strava ID{" "}
                    <span className="text-zinc-500">(fallback)</span>
                  </label>
                  <input
                    type="text"
                    value={currentDisc.stravaId}
                    onChange={(e) =>
                      updateDiscipline(activeDiscipline, {
                        stravaId: e.target.value,
                      })
                    }
                    placeholder="Optional"
                    className="w-full bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-mono focus:outline-none focus:border-[#df1f26]"
                  />
                </div>
              </div>
            </div>

            {/* Details List */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-semibold text-white uppercase tracking-wider">
                    Course Details / Bullet Points
                  </h4>
                  <p className="text-[11px] text-gray-400">
                    Optional list of highlights (e.g. turnaround points,
                    drafting rules).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addDetail(activeDiscipline)}
                  className="inline-flex items-center space-x-1 text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Detail</span>
                </button>
              </div>

              {currentDisc.details.map((detail, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={detail}
                    onChange={(e) =>
                      updateDetail(activeDiscipline, idx, e.target.value)
                    }
                    placeholder="e.g. Retorno Sprint: ~4,5 km após Macundu"
                    className="flex-1 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                  />
                  <button
                    type="button"
                    onClick={() => removeDetail(activeDiscipline, idx)}
                    className="text-red-400 hover:text-red-300 p-2 rounded hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Distance Table Editor */}
      {activeDiscipline === "table" && (
        <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-sm font-semibold text-white">
                Distance Summary Table
              </h3>
              <p className="text-xs text-gray-400">
                Comparison table shown below the discipline tabs (Sprint /
                Middle / Long).
              </p>
            </div>
            <div className="flex items-center gap-2">
              {formats.distanceTable.length === 0 && (
                <button
                  type="button"
                  onClick={addDefaultTableRows}
                  className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-2 rounded-xl transition"
                >
                  <span>Load Sprint / Middle / Long</span>
                </button>
              )}
              <button
                type="button"
                onClick={addTableRow}
                className="inline-flex items-center space-x-1.5 bg-[#df1f26] hover:bg-red-700 text-white text-xs font-semibold px-3.5 py-2 rounded-xl transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Row</span>
              </button>
            </div>
          </div>

          {formats.distanceTable.length === 0 ? (
            <div className="p-8 text-center border border-dashed border-white/10 rounded-xl bg-[#1b1b1b]/50">
              <Table2 className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <p className="text-xs text-gray-400">
                No distance table rows yet. Click &quot;Load Sprint / Middle /
                Long&quot; or &quot;Add Row&quot;.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="grid grid-cols-12 gap-2 text-[11px] font-semibold uppercase text-gray-400 px-1">
                <span className="col-span-3">Distance Name</span>
                <span className="col-span-3">Swim</span>
                <span className="col-span-3">Bike</span>
                <span className="col-span-2">Run</span>
                <span className="col-span-1"></span>
              </div>

              {formats.distanceTable.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    value={row.name}
                    onChange={(e) =>
                      updateTableRow(idx, { name: e.target.value })
                    }
                    placeholder="SPRINT"
                    className="col-span-3 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                  />
                  <input
                    type="text"
                    value={row.swim}
                    onChange={(e) =>
                      updateTableRow(idx, { swim: e.target.value })
                    }
                    placeholder="600m"
                    className="col-span-3 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                  />
                  <input
                    type="text"
                    value={row.bike}
                    onChange={(e) =>
                      updateTableRow(idx, { bike: e.target.value })
                    }
                    placeholder="21.5km"
                    className="col-span-3 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                  />
                  <input
                    type="text"
                    value={row.run}
                    onChange={(e) =>
                      updateTableRow(idx, { run: e.target.value })
                    }
                    placeholder="5km"
                    className="col-span-2 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
                  />
                  <button
                    type="button"
                    onClick={() => removeTableRow(idx)}
                    className="col-span-1 flex justify-center text-red-400 hover:text-red-300 p-2 rounded hover:bg-red-500/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
