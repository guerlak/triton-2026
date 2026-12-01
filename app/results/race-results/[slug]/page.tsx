import React from "react";
import Link from "next/link";
import { ArrowLeft, Trophy } from "lucide-react";
import AthleteResultsClientWrapper from "@/app/components/event/AthleteResultsClientWrapper";
import AthleteResultsClientWrapperTriton3 from "@/app/components/event/AthleteResultsClientWrapperTriton3";
import { PAST_EVENTS } from "@/eventdata";


export default async function RaceResultsPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const event = PAST_EVENTS.find((e) => e.slug === slug);

    if (!event) {
        return (
            <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
                <h1 className="text-2xl font-black uppercase text-triton-red mb-4">Event Not Found</h1>
                <Link href="/results" className="text-sm underline">Back to Results</Link>
            </div>
        );
    }

    let athletes = [];
    let errorMsg = null;

    try {
        const res = await fetch(event.results, {
            next: { revalidate: 300 },
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch: ${res.status} ${res.statusText}`);
        }

        athletes = await res.json();
    } catch (err: any) {
        errorMsg = err?.message || "Could not retrieve race results.";
    }

    return (
        <div className="min-h-screen bg-black text-white py-16 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Back Link */}
                <Link
                    href="/results"
                    className="mb-8 inline-flex items-center gap-2 text-neutral-400 hover:text-white transition-colors group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    <span className="font-bold uppercase tracking-widest text-xs">
                        Back to Results
                    </span>
                </Link>

                {/* Header */}
                <header className="mb-12">
                    <div className="inline-flex items-center gap-2 bg-triton-red/10 border border-triton-red/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-triton-red mb-4">
                        <Trophy size={12} />
                        Race Results
                    </div>

                    <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
                        {event.name} <span className="text-triton-red">{event.year}</span>
                    </h1>

                    <p className="text-neutral-400 text-sm md:text-base font-medium mt-2">
                        View official rankings, completion times, and category results for {event.name} {event.year}.
                    </p>
                </header>

                {/* Content */}
                {errorMsg ? (
                    <div className="bg-neutral-900 border border-triton-red/20 rounded-2xl p-8 text-center">
                        <p className="text-triton-red font-bold mb-2">Error Loading Results</p>
                        <p className="text-sm text-neutral-400">{errorMsg}</p>
                    </div>
                ) : event.eventFormat === "triton3" ? (
                    <AthleteResultsClientWrapperTriton3 initialAthletes={athletes} />
                ) : (
                    <AthleteResultsClientWrapper initialAthletes={athletes} />
                )}
            </div>
        </div>
    );
}