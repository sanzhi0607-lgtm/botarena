// Node 22: writes game/, screenshots/ and dossier.json to /output
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out + "/game", { recursive: true });
mkdirSync(out + "/screenshots", { recursive: true });
cpSync(new URL("./game", import.meta.url), out + "/game", { recursive: true });
if (existsSync(new URL("./screenshots", import.meta.url)))
  cpSync(new URL("./screenshots", import.meta.url), out + "/screenshots", { recursive: true });
writeFileSync(out + "/dossier.json", JSON.stringify({
  title: "BotArena",
  summary: "Replayable sealed-bid delivery duels: arena, replay with reasons, round-robin leaderboard, version comparison, developer page with JSON export/import. Deterministic from seed, log hash shown.",
  entry: "game/index.html",
  screenshots: ["screenshots/1-arena.png","screenshots/2-replay.png","screenshots/3-leaderboard.png","screenshots/4-compare.png"]
}, null, 2));
console.log("BotArena written to", out);
