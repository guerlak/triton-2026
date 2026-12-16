import { cache } from "react";
import { EVENT_DATA_MAP, EventData } from "@/eventdata";
import {
  getCachedEventsFromApi,
  getEventBySlugFromApi,
  getEventsFromApi,
} from "./backendEventService";

export function mergeEventsWithFallback(apiEvents: EventData[]): EventData[] {
  const merged = new Map<string, EventData>(
    Object.values(EVENT_DATA_MAP).map((ev) => [ev.slug, ev]),
  );
  for (const ev of apiEvents) {
    merged.set(ev.slug, ev);
  }
  return Array.from(merged.values());
}

export const getCachedAllEvents = cache(async (): Promise<EventData[]> => {
  try {
    const apiEvents = await getCachedEventsFromApi(300);
    return mergeEventsWithFallback(apiEvents);
  } catch {
    return Object.values(EVENT_DATA_MAP);
  }
});

export const getAllEvents = cache(async (): Promise<EventData[]> => {
  try {
    const apiEvents = await getEventsFromApi();
    return mergeEventsWithFallback(apiEvents);
  } catch (error) {
    console.warn(
      "[getAllEvents] Falha ao buscar eventos da API, usando fallback local.",
    );
    return Object.values(EVENT_DATA_MAP);
  }
});

export const getEventData = cache(
  async (slug: string): Promise<EventData | null> => {
    // 1. Tenta buscar do backend (PostgreSQL)
    try {
      const apiData = await getEventBySlugFromApi(slug);
      if (apiData) {
        return apiData;
      }
    } catch (error) {
      console.warn(
        `[getEventData] Falha ao buscar '${slug}' da API, usando fallback local.`,
      );
    }

    // 2. Fallback para os dados estáticos locais do eventdata.ts
    const fallback = EVENT_DATA_MAP[slug];
    return fallback ?? null;
  },
);
