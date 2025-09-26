import { RequestHandler } from "express";

const BASE = "https://api.consumet.org/meta/anilist";
const GOGO = "https://api.consumet.org/anime/gogoanime";
const NINE = "https://api.consumet.org/anime/9anime";

async function proxyJson(url: string, res: any) {
  try {
    const r = await fetch(url, { headers: { "User-Agent": "coanime" } });
    const j = await r.json();
    res.json(j);
  } catch (e) {
    res.status(500).json({ error: "Upstream error" });
  }
}

export const streamSearch: RequestHandler = async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json({ results: [] });
  return proxyJson(`${BASE}/${encodeURIComponent(q)}`, res);
};

export const streamInfo: RequestHandler = async (req, res) => {
  const id = req.params.id;
  const provider = String(req.query.provider || "9anime");
  return proxyJson(`${BASE}/info/${id}?provider=${provider}`, res);
};

export const streamWatch: RequestHandler = async (req, res) => {
  const episodeId = req.params.episodeId;
  const provider = String(req.query.provider || "9anime");
  return proxyJson(
    `${BASE}/watch/${episodeId}?provider=${provider}`,
    res,
  );
};

// Gogoanime direct (fallback)
export const gogoSearch: RequestHandler = async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json({ results: [] });
  return proxyJson(`${GOGO}/${encodeURIComponent(q)}`, res);
};

export const gogoInfo: RequestHandler = async (req, res) => {
  const id = req.params.id;
  return proxyJson(`${GOGO}/info/${id}`, res);
};

export const gogoWatch: RequestHandler = async (req, res) => {
  const episodeId = req.params.episodeId;
  return proxyJson(
    `${GOGO}/watch?episodeId=${encodeURIComponent(episodeId)}`,
    res,
  );
};

// 9anime direct (Consumet)
export const nineSearch: RequestHandler = async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.json({ results: [] });
  return proxyJson(`${NINE}/${encodeURIComponent(q)}`, res);
};

export const nineInfo: RequestHandler = async (req, res) => {
  const id = String(req.params.id);
  return proxyJson(`${NINE}/info?id=${encodeURIComponent(id)}`, res);
};

export const nineWatch: RequestHandler = async (req, res) => {
  const episodeId = String(req.params.episodeId);
  return proxyJson(
    `${NINE}/watch?episodeId=${encodeURIComponent(episodeId)}`,
    res,
  );
};
