"use client";

import { useState } from "react";
import {
  Plus,
  Trash2,
  Upload,
  Loader2,
  Compass,
  Plane,
  Hotel,
} from "lucide-react";
import { uploadMediaApi } from "@/services/backendEventService";
import { POI, LogisticItem } from "@/eventdata";

export interface ResortFormState {
  image: string;
  title: string;
  description: string;
  benefits: string[];
  buttonText: string;
  whatsappLink: string;
}

export interface LocationsFormState {
  description: string;
  experienceImage: string;
  pois: POI[];
  logistics: LogisticItem[];
  resort: ResortFormState;
}

const POI_ICONS = ["Compass", "Anchor", "Utensils", "Palmtree", "MapPin"];
const LOGISTICS_ICONS = ["Plane", "Train", "Car", "MapPin", "Navigation"];
const LOGISTICS_COLORS = [
  { label: "Blue", value: "from-blue-500/20" },
  { label: "Green", value: "from-green-500/20" },
  { label: "Purple", value: "from-purple-500/20" },
  { label: "Red", value: "from-red-500/20" },
  { label: "Amber", value: "from-amber-500/20" },
];

export function createEmptyLocationsState(): LocationsFormState {
  return {
    description: "",
    experienceImage: "",
    pois: [],
    logistics: [],
    resort: {
      image: "",
      title: "",
      description: "",
      benefits: [],
      buttonText: "Contact Us",
      whatsappLink: "",
    },
  };
}

export function hydrateLocationsState(locations?: any): LocationsFormState {
  const base = createEmptyLocationsState();
  if (!locations) return base;

  return {
    description: locations.description || "",
    experienceImage:
      typeof locations.experience?.image === "string"
        ? locations.experience.image
        : "",
    pois: Array.isArray(locations.experience?.pois)
      ? locations.experience.pois
      : [],
    logistics: Array.isArray(locations.logistics) ? locations.logistics : [],
    resort: locations.resort
      ? {
          image:
            typeof locations.resort.image === "string"
              ? locations.resort.image
              : "",
          title: locations.resort.title || "",
          description: locations.resort.description || "",
          benefits: Array.isArray(locations.resort.benefits)
            ? locations.resort.benefits
            : [],
          buttonText: locations.resort.buttonText || "Contact Us",
          whatsappLink: locations.resort.whatsappLink || "",
        }
      : base.resort,
  };
}

export function serializeLocationsState(state: LocationsFormState) {
  const hasResort =
    state.resort.title.trim() ||
    state.resort.description.trim() ||
    state.resort.image.trim();

  return {
    description: state.description,
    experience: {
      image: state.experienceImage,
      pois: state.pois.filter((p) => p.title.trim() || p.desc.trim()),
    },
    logistics: state.logistics.filter((l) => l.title.trim() || l.detail.trim()),
    resort: hasResort
      ? {
          ...state.resort,
          benefits: state.resort.benefits.filter((b) => b.trim().length > 0),
        }
      : null,
  };
}

interface LocationsEditorProps {
  locations: LocationsFormState;
  eventSlug: string;
  onChange: (next: LocationsFormState) => void;
  onFeedback?: (feedback: {
    type: "success" | "error";
    message: string;
  }) => void;
}

export default function LocationsEditor({
  locations,
  eventSlug,
  onChange,
  onFeedback,
}: LocationsEditorProps) {
  const [uploadingField, setUploadingField] = useState<
    "experience" | "resort" | null
  >(null);

  const handleUpload = async (
    target: "experience" | "resort",
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(target);
    const folder = `events/${eventSlug || "new"}/locations`;
    const res = await uploadMediaApi(file, folder);
    setUploadingField(null);

    if (res.success && res.data) {
      if (target === "experience") {
        onChange({ ...locations, experienceImage: res.data.url });
      } else {
        onChange({
          ...locations,
          resort: { ...locations.resort, image: res.data.url },
        });
      }
      onFeedback?.({
        type: "success",
        message: "Location image uploaded to Cloudflare R2!",
      });
    } else {
      onFeedback?.({
        type: "error",
        message: res.message || "Error uploading location image.",
      });
    }
  };

  const addPoi = () => {
    onChange({
      ...locations,
      pois: [...locations.pois, { icon: "Compass", title: "", desc: "" }],
    });
  };

  const updatePoi = (idx: number, patch: Partial<POI>) => {
    onChange({
      ...locations,
      pois: locations.pois.map((p, i) => (i === idx ? { ...p, ...patch } : p)),
    });
  };

  const removePoi = (idx: number) => {
    onChange({
      ...locations,
      pois: locations.pois.filter((_, i) => i !== idx),
    });
  };

  const addLogistic = () => {
    onChange({
      ...locations,
      logistics: [
        ...locations.logistics,
        {
          icon: "Plane",
          title: "",
          detail: "",
          sub: "",
          color: "from-blue-500/20",
        },
      ],
    });
  };

  const updateLogistic = (idx: number, patch: Partial<LogisticItem>) => {
    onChange({
      ...locations,
      logistics: locations.logistics.map((l, i) =>
        i === idx ? { ...l, ...patch } : l,
      ),
    });
  };

  const removeLogistic = (idx: number) => {
    onChange({
      ...locations,
      logistics: locations.logistics.filter((_, i) => i !== idx),
    });
  };

  const addBenefit = () => {
    onChange({
      ...locations,
      resort: {
        ...locations.resort,
        benefits: [...locations.resort.benefits, ""],
      },
    });
  };

  const updateBenefit = (idx: number, value: string) => {
    onChange({
      ...locations,
      resort: {
        ...locations.resort,
        benefits: locations.resort.benefits.map((b, i) =>
          i === idx ? value : b,
        ),
      },
    });
  };

  const removeBenefit = (idx: number) => {
    onChange({
      ...locations,
      resort: {
        ...locations.resort,
        benefits: locations.resort.benefits.filter((_, i) => i !== idx),
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Experience & POIs */}
      <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <Compass className="w-4 h-4 text-[#df1f26]" />
            <h3 className="text-sm font-semibold text-white">
              Experience &amp; Points of Interest
            </h3>
          </div>
          <button
            type="button"
            onClick={addPoi}
            className="inline-flex items-center space-x-1.5 bg-[#df1f26] hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add POI</span>
          </button>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">
            Experience Background Image (URL or R2 Upload)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={locations.experienceImage}
              onChange={(e) =>
                onChange({ ...locations, experienceImage: e.target.value })
              }
              placeholder="https://..."
              className="flex-1 bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
            <label className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-2 rounded-xl cursor-pointer transition">
              {uploadingField === "experience" ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Upload className="w-4 h-4" />
              )}
              <span>Upload</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleUpload("experience", e)}
                disabled={uploadingField === "experience"}
                className="hidden"
              />
            </label>
          </div>
          {locations.experienceImage && (
            <div className="mt-2 rounded-xl overflow-hidden border border-white/10 h-28 bg-black">
              <img
                src={locations.experienceImage}
                alt="Experience preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {locations.pois.map((poi, idx) => (
          <div
            key={idx}
            className="p-3 bg-[#1b1b1b] border border-white/10 rounded-xl space-y-2"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
              <select
                value={poi.icon}
                onChange={(e) => updatePoi(idx, { icon: e.target.value })}
                className="md:col-span-3 bg-[#141414] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
              >
                {POI_ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={poi.title}
                onChange={(e) => updatePoi(idx, { title: e.target.value })}
                placeholder="POI Title (e.g. Explore Lisbon)"
                className="md:col-span-8 bg-[#141414] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
              />
              <button
                type="button"
                onClick={() => removePoi(idx)}
                className="md:col-span-1 flex justify-center text-red-400 hover:text-red-300 p-2 rounded hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={2}
              value={poi.desc}
              onChange={(e) => updatePoi(idx, { desc: e.target.value })}
              placeholder="Description..."
              className="w-full bg-[#141414] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
            />
          </div>
        ))}
      </div>

      {/* Logistics */}
      <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <Plane className="w-4 h-4 text-[#df1f26]" />
            <h3 className="text-sm font-semibold text-white">
              Travel Logistics
            </h3>
          </div>
          <button
            type="button"
            onClick={addLogistic}
            className="inline-flex items-center space-x-1.5 bg-[#df1f26] hover:bg-red-700 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Logistic</span>
          </button>
        </div>

        {locations.logistics.map((item, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center bg-[#1b1b1b] p-3 rounded-xl border border-white/10"
          >
            <select
              value={item.icon}
              onChange={(e) => updateLogistic(idx, { icon: e.target.value })}
              className="md:col-span-2 bg-[#141414] border border-white/10 rounded-lg px-2.5 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
            >
              {LOGISTICS_ICONS.map((icon) => (
                <option key={icon} value={icon}>
                  {icon}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={item.title}
              onChange={(e) => updateLogistic(idx, { title: e.target.value })}
              placeholder="Title (LIS Airport)"
              className="md:col-span-3 bg-[#141414] border border-white/10 rounded-lg px-2.5 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
            />
            <input
              type="text"
              value={item.detail}
              onChange={(e) => updateLogistic(idx, { detail: e.target.value })}
              placeholder="Detail (4 km)"
              className="md:col-span-2 bg-[#141414] border border-white/10 rounded-lg px-2.5 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
            />
            <input
              type="text"
              value={item.sub}
              onChange={(e) => updateLogistic(idx, { sub: e.target.value })}
              placeholder="Sub (~10min)"
              className="md:col-span-2 bg-[#141414] border border-white/10 rounded-lg px-2.5 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
            />
            <select
              value={item.color}
              onChange={(e) => updateLogistic(idx, { color: e.target.value })}
              className="md:col-span-2 bg-[#141414] border border-white/10 rounded-lg px-2.5 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
            >
              {LOGISTICS_COLORS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => removeLogistic(idx)}
              className="md:col-span-1 flex justify-center text-red-400 hover:text-red-300 p-2 rounded hover:bg-red-500/10"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Official Hotel / Resort */}
      <div className="p-5 bg-[#171717] border border-white/10 rounded-2xl space-y-4">
        <div className="flex items-center space-x-2 border-b border-white/10 pb-3">
          <Hotel className="w-4 h-4 text-[#df1f26]" />
          <h3 className="text-sm font-semibold text-white">
            Official Hotel / Resort
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Hotel Title
            </label>
            <input
              type="text"
              value={locations.resort.title}
              onChange={(e) =>
                onChange({
                  ...locations,
                  resort: { ...locations.resort, title: e.target.value },
                })
              }
              placeholder="e.g. Tivoli Oriente Lisboa"
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Hotel Image (URL or R2 Upload)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={locations.resort.image}
                onChange={(e) =>
                  onChange({
                    ...locations,
                    resort: { ...locations.resort, image: e.target.value },
                  })
                }
                placeholder="https://..."
                className="flex-1 bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
              />
              <label className="inline-flex items-center space-x-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-2 rounded-xl cursor-pointer transition">
                {uploadingField === "resort" ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Upload className="w-4 h-4" />
                )}
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload("resort", e)}
                  disabled={uploadingField === "resort"}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {locations.resort.image && (
          <div className="rounded-xl overflow-hidden border border-white/10 h-28 bg-black">
            <img
              src={locations.resort.image}
              alt="Hotel preview"
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div>
          <label className="block text-xs font-medium text-gray-300 mb-1">
            Description
          </label>
          <textarea
            rows={3}
            value={locations.resort.description}
            onChange={(e) =>
              onChange({
                ...locations,
                resort: { ...locations.resort, description: e.target.value },
              })
            }
            placeholder="Describe the official hotel..."
            className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Button Text
            </label>
            <input
              type="text"
              value={locations.resort.buttonText}
              onChange={(e) =>
                onChange({
                  ...locations,
                  resort: { ...locations.resort, buttonText: e.target.value },
                })
              }
              placeholder="Contact Us"
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-300 mb-1">
              Booking / WhatsApp Link
            </label>
            <input
              type="text"
              value={locations.resort.whatsappLink}
              onChange={(e) =>
                onChange({
                  ...locations,
                  resort: { ...locations.resort, whatsappLink: e.target.value },
                })
              }
              placeholder="https://..."
              className="w-full bg-[#1b1b1b] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-[#df1f26]"
            />
          </div>
        </div>

        {/* Benefits */}
        <div className="space-y-2 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-white uppercase tracking-wider">
              Hotel Benefits
            </span>
            <button
              type="button"
              onClick={addBenefit}
              className="inline-flex items-center space-x-1 text-xs bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 rounded-lg transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Benefit</span>
            </button>
          </div>
          {locations.resort.benefits.map((benefit, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <input
                type="text"
                value={benefit}
                onChange={(e) => updateBenefit(idx, e.target.value)}
                placeholder="e.g. Close to airport"
                className="flex-1 bg-[#1b1b1b] border border-white/10 rounded-lg px-3 py-2 text-white text-xs focus:outline-none focus:border-[#df1f26]"
              />
              <button
                type="button"
                onClick={() => removeBenefit(idx)}
                className="text-red-400 hover:text-red-300 p-2 rounded hover:bg-red-500/10"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
