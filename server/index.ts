import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import {
  trending,
  popular,
  latest,
  search,
  info,
  episodes,
  recommendations,
  byGenre,
  byType,
} from "./routes/anime";
import {
  streamSearch,
  streamInfo,
  streamWatch,
  gogoSearch,
  gogoInfo,
  gogoWatch,
  nineSearch,
  nineInfo,
  nineWatch,
  zoroSearch,
  zoroInfo,
  zoroWatch,
  enimeSearch,
  enimeInfo,
  enimeWatch,
} from "./routes/stream";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Anime proxy routes
  app.get("/api/anime/trending", trending);
  app.get("/api/anime/popular", popular);
  app.get("/api/anime/latest", latest);
  app.get("/api/anime/search", search);
  app.get("/api/anime/info/:id", info);
  app.get("/api/anime/episodes/:id", episodes);
  app.get("/api/anime/recommendations/:id", recommendations);
  app.get("/api/anime/genre", byGenre);
  app.get("/api/anime/type", byType);

  // Streaming proxy (Consumet Anilist)
  app.get("/api/stream/search", streamSearch);
  app.get("/api/stream/info/:id", streamInfo);
  app.get("/api/stream/watch/:episodeId", streamWatch);

  app.get("/api/gogo/search", gogoSearch);
  app.get("/api/gogo/info/:id", gogoInfo);
  app.get("/api/gogo/watch/:episodeId", gogoWatch);

  // 9anime direct
  app.get("/api/stream9/search", nineSearch);
  app.get("/api/stream9/info/:id", nineInfo);
  app.get("/api/stream9/watch/:episodeId", nineWatch);

  // Zoro direct
  app.get("/api/streamz/search", zoroSearch);
  app.get("/api/streamz/info/:id", zoroInfo);
  app.get("/api/streamz/watch/:episodeId", zoroWatch);

  // Enime direct
  app.get("/api/streame/search", enimeSearch);
  app.get("/api/streame/info/:id", enimeInfo);
  app.get("/api/streame/watch/:episodeId", enimeWatch);

  return app;
}
