import { cache } from 'react';
import { EVENT_DATA_MAP, EventData } from '@/eventdata';
import { getEventBySlugFromApi, getEventsFromApi } from './backendEventService';

export const getAllEvents = cache(async (): Promise<EventData[]> => {
  try {
    const apiEvents = await getEventsFromApi();
    if (apiEvents && apiEvents.length > 0) {
      return apiEvents;
    }
  } catch (error) {
    console.warn('[getAllEvents] Falha ao buscar eventos da API, usando fallback local.');
  }

  return Object.values(EVENT_DATA_MAP);
});

export const getEventData = cache(async (slug: string): Promise<EventData | null> => {
  // 1. Tenta buscar do backend (PostgreSQL)
  try {
    const apiData = await getEventBySlugFromApi(slug);
    if (apiData) {
      return apiData;
    }
  } catch (error) {
    console.warn(`[getEventData] Falha ao buscar '${slug}' da API, usando fallback local.`);
  }

  // 2. Fallback para os dados estáticos locais do eventdata.ts
  const fallback = EVENT_DATA_MAP[slug];
  return fallback ?? null;
});
