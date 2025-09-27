export type StreamSearchResult = {
  id: string | number;
  title?: any;
  malId?: number;
  isAdult?: boolean;
};
export type StreamEpisode = {
  id: string;
  number: number;
  title?: string;
  isDub?: boolean;
  url?: string;
};
export type StreamInfo = {
  id: string | number;
  title?: any;
  malId?: number;
  episodes?: StreamEpisode[];
  hasDub?: boolean;
};

async function safeJson(url: string) {
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`${r.status}`);
    return await r.json();
  } catch {
    return null;
  }
}

export async function streamSearch(q: string): Promise<StreamSearchResult[]> {
  const j = await safeJson(`/api/stream/search?q=${encodeURIComponent(q)}`);
  const results = j?.results || j?.data || [];
  return results as StreamSearchResult[];
}

// 9anime direct helpers
export async function nineSearch(q: string) {
  const j = await safeJson(`/api/stream9/search?q=${encodeURIComponent(q)}`);
  return j?.results || j?.data || [];
}
export async function nineInfoById(id: string | number): Promise<StreamInfo> {
  const j = await safeJson(`/api/stream9/info/${id}`);
  const episodes: StreamEpisode[] = (j?.episodes || j?.results || []).map(
    (e: any) => ({
      id: e.id || e.episodeId || String(e.number),
      number: e.number || e.episodeNumber || e.id,
      title: e.title,
      isDub: e.isDub || e.language === "dub",
    }),
  );
  const hasDub = episodes.some((e) => e.isDub);
  return {
    id: j?.id ?? id,
    title: j?.title,
    malId: j?.malId,
    episodes,
    hasDub,
  };
}
export async function nineWatchEpisode(episodeId: string) {
  const j = await safeJson(
    `/api/stream9/watch/${encodeURIComponent(episodeId)}`,
  );
  const sources = j?.sources || [];
  const subtitles = j?.subtitles || [];
  return { sources, subtitles };
}

// Zoro direct helpers
export async function zoroSearch(q: string) {
  const j = await safeJson(`/api/streamz/search?q=${encodeURIComponent(q)}`);
  return j?.results || j?.data || [];
}
export async function zoroInfoById(id: string | number): Promise<StreamInfo> {
  const j = await safeJson(`/api/streamz/info/${id}`);
  const episodes: StreamEpisode[] = (j?.episodes || j?.results || []).map(
    (e: any) => ({
      id: e.id || e.episodeId || String(e.number),
      number: e.number || e.episodeNumber || e.id,
      title: e.title,
      isDub: e.isDub || e.language === "dub",
    }),
  );
  const hasDub = episodes.some((e) => e.isDub);
  return {
    id: j?.id ?? id,
    title: j?.title,
    malId: j?.malId,
    episodes,
    hasDub,
  };
}
export async function zoroWatchEpisode(episodeId: string) {
  const j = await safeJson(
    `/api/streamz/watch/${encodeURIComponent(episodeId)}`,
  );
  const sources = j?.sources || [];
  const subtitles = j?.subtitles || [];
  return { sources, subtitles };
}

// Enime direct helpers
export async function enimeSearch(q: string) {
  const j = await safeJson(`/api/streame/search?q=${encodeURIComponent(q)}`);
  return j?.results || j?.data || [];
}
export async function enimeInfoById(id: string | number): Promise<StreamInfo> {
  const j = await safeJson(`/api/streame/info/${id}`);
  const episodes: StreamEpisode[] = (j?.episodes || j?.results || []).map(
    (e: any) => ({
      id: e.id || e.episodeId || String(e.number),
      number: e.number || e.episodeNumber || e.id,
      title: e.title,
      isDub: e.isDub || e.language === "dub",
    }),
  );
  const hasDub = episodes.some((e) => e.isDub);
  return {
    id: j?.id ?? id,
    title: j?.title,
    malId: j?.malId,
    episodes,
    hasDub,
  };
}
export async function enimeWatchEpisode(episodeId: string) {
  const j = await safeJson(
    `/api/streame/watch/${encodeURIComponent(episodeId)}`,
  );
  const sources = j?.sources || [];
  const subtitles = j?.subtitles || [];
  return { sources, subtitles };
}

export async function streamInfoByAnilist(
  id: string | number,
): Promise<StreamInfo> {
  const j = await safeJson(`/api/stream/info/${id}?provider=9anime`);
  const episodes: StreamEpisode[] = (j?.episodes || j?.results || []).map(
    (e: any) => ({
      id: e.id || e.episodeId || String(e.number),
      number: e.number || e.episodeNumber || e.id,
      title: e.title,
      isDub: e.isDub || e.language === "dub",
    }),
  );
  const hasDub = episodes.some((e) => e.isDub);
  return {
    id: j?.id ?? id,
    title: j?.title,
    malId: j?.malId || j?.mal_id,
    episodes,
    hasDub,
  } as StreamInfo;
}

export async function streamWatchEpisode(episodeId: string): Promise<{
  sources: { url: string; quality?: string }[];
  subtitles?: any[];
}> {
  const j = await safeJson(
    `/api/stream/watch/${encodeURIComponent(episodeId)}?provider=9anime`,
  );
  const sources = j?.sources || [];
  const subtitles = j?.subtitles || [];
  return { sources, subtitles };
}
