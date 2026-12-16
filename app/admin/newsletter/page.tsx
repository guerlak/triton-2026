"use client";

import { useEffect, useState } from "react";
import { Mail, Download, Loader2 } from "lucide-react";
import { getAuthToken } from "@/services/backendEventService";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

interface Subscriber {
  id: string;
  email: string;
  language: string;
  createdAt: string;
}

export default function AdminNewsletterPage() {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchSubscribers() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE_URL}/newsletter`, {
          cache: "no-store",
          headers: {
            Authorization: `Bearer ${getAuthToken()}`,
          },
        });
        const json = await res.json();
        if (!res.ok || !json.success) {
          setError(json.message || "Failed to load subscribers.");
        } else {
          setSubscribers(json.data || []);
        }
      } catch {
        setError("Connection error while loading subscribers.");
      } finally {
        setLoading(false);
      }
    }

    fetchSubscribers();
  }, []);

  const handleExportCsv = () => {
    const header = "email,language,created_at\n";
    const rows = subscribers
      .map((s) => `${s.email},${s.language},${s.createdAt}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `triton-newsletter-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Mail className="w-6 h-6 text-[#df1f26]" />
            <span>Newsletter Subscribers</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            {subscribers.length} total subscriber
            {subscribers.length === 1 ? "" : "s"}
          </p>
        </div>

        {subscribers.length > 0 && (
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center space-x-2 bg-[#df1f26] hover:bg-red-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="py-20 text-center">
          <Loader2 className="w-8 h-8 text-[#df1f26] animate-spin mx-auto mb-3" />
          <p className="text-sm text-gray-400">Loading subscribers...</p>
        </div>
      ) : error ? (
        <div className="p-6 bg-red-950/40 border border-red-500/30 rounded-2xl text-sm text-red-300">
          {error}
        </div>
      ) : subscribers.length === 0 ? (
        <div className="p-12 text-center border border-dashed border-white/10 rounded-2xl bg-[#141414]">
          <Mail className="w-10 h-10 text-gray-600 mx-auto mb-3" />
          <p className="text-sm text-gray-400">No subscribers yet.</p>
        </div>
      ) : (
        <div className="bg-[#141414] border border-white/10 rounded-2xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-[#171717] text-[11px] uppercase tracking-wider text-gray-400">
                <th className="py-3.5 px-5">Email</th>
                <th className="py-3.5 px-5">Language</th>
                <th className="py-3.5 px-5">Subscribed At</th>
              </tr>
            </thead>
            <tbody>
              {subscribers.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-b border-white/5 hover:bg-white/5 transition-colors text-sm"
                >
                  <td className="py-3.5 px-5 text-white font-medium">
                    {sub.email}
                  </td>
                  <td className="py-3.5 px-5 text-gray-400 font-mono text-xs">
                    {sub.language}
                  </td>
                  <td className="py-3.5 px-5 text-gray-400 text-xs">
                    {new Date(sub.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
