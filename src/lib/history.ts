// Suchverlauf – nur im Browser des Nutzers (localStorage), nichts wird an einen Server geschickt.
import type { TrackResult } from "./lookup";

export interface HistoryItem {
  id: string;
  spotifyUrl: string;
  title: string;
  artists: string[];
  coverUrl: string;
  amazonMusicUrl: string;
  amazonBuyUrl: string;
  status: "success" | "error";
  errorMessage?: string;
  createdAt: string;
}

const KEY = "s2a.history.v1";
const MAX = 50;

export function loadHistory(): HistoryItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
  } catch {
    return [];
  }
}

function save(items: HistoryItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items.slice(0, MAX)));
  } catch {
    /* Speicher voll oder gesperrt – Verlauf ist optional */
  }
}

export function addSuccess(r: TrackResult) {
  const items = loadHistory().filter(i => !(i.status === "success" && i.spotifyUrl === r.spotifyUrl));
  items.unshift({
    id: crypto.randomUUID(),
    spotifyUrl: r.spotifyUrl,
    title: r.title,
    artists: r.artists,
    coverUrl: r.coverUrl,
    amazonMusicUrl: r.amazonMusicUrl,
    amazonBuyUrl: r.amazonBuyUrl,
    status: "success",
    createdAt: new Date().toISOString(),
  });
  save(items);
}

export function addError(spotifyUrl: string, message: string) {
  const items = loadHistory();
  items.unshift({
    id: crypto.randomUUID(),
    spotifyUrl,
    title: "",
    artists: [],
    coverUrl: "",
    amazonMusicUrl: "",
    amazonBuyUrl: "",
    status: "error",
    errorMessage: message,
    createdAt: new Date().toISOString(),
  });
  save(items);
}

export function clearHistory() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignorieren */
  }
}
