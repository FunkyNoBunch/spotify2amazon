// Spotify-Link → Track-Daten → Amazon-Links. Läuft komplett im Browser.
// Interpret & Jahr kommen vom eigenen Cloudflare Worker (liest Spotifys Player-Seite);
// fällt der aus, reicht Spotifys oEmbed-Schnittstelle Titel und Cover.

export const META_API =
  import.meta.env.VITE_META_API ?? "https://spotify2amazon-meta.markvoit.workers.dev";

export interface TrackResult {
  spotifyUrl: string;
  trackId: string;
  title: string;
  artists: string[];
  year: string;
  coverUrl: string;
  amazonMusicUrl: string;
  amazonBuyUrl: string;
  /** "exakt": Interpret direkt von Spotify; "nur-titel": nur Songtitel bekannt */
  precision: "exakt" | "nur-titel";
}

const TRACK_ID = /^[A-Za-z0-9]{22}$/;

/** Holt die Track-ID aus allen üblichen Spotify-Linkformen. */
export function parseTrackId(input: string): string | null {
  const s = input.trim();
  const uri = s.match(/^spotify:track:([A-Za-z0-9]{22})$/);
  if (uri) return uri[1];
  try {
    const u = new URL(s);
    if (!/(^|\.)spotify\.com$/.test(u.hostname)) return null;
    const m = u.pathname.match(/\/track\/([A-Za-z0-9]{22})/);
    return m && TRACK_ID.test(m[1]) ? m[1] : null;
  } catch {
    return null;
  }
}

export function isShortLink(input: string): boolean {
  try {
    return new URL(input.trim()).hostname === "spotify.link";
  } catch {
    return false;
  }
}

export function amazonLinks(title: string, artists: string[]) {
  const q = [artists[0] ?? "", title].join(" ").trim();
  return {
    amazonMusicUrl: `https://music.amazon.de/search/${encodeURIComponent(q)}`,
    // Kategorie "Musik-CDs & Vinyl" auf amazon.de
    amazonBuyUrl: `https://www.amazon.de/s?k=${encodeURIComponent(q)}&i=popular`,
  };
}

interface MetaResponse {
  id: string;
  title: string;
  artists: string[];
  year: string;
  coverUrl: string;
}

async function fromWorker(param: string, value: string): Promise<MetaResponse> {
  const res = await fetch(`${META_API}/?${param}=${encodeURIComponent(value)}`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Worker ${res.status}`);
  return res.json();
}

async function fromOEmbed(trackId: string): Promise<MetaResponse> {
  const url = `https://open.spotify.com/track/${trackId}`;
  const res = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error("Spotify hat den Track nicht gefunden.");
  const d = await res.json();
  return { id: trackId, title: d.title ?? "", artists: [], year: "", coverUrl: d.thumbnail_url ?? "" };
}

export async function lookupTrack(input: string): Promise<TrackResult> {
  const raw = input.trim();
  let trackId = parseTrackId(raw);
  let meta: MetaResponse | null = null;

  if (!trackId && isShortLink(raw)) {
    // Kurzlinks (spotify.link/…) kann nur der Worker auflösen
    meta = await fromWorker("url", raw).catch(() => {
      throw new Error("Kurzlinks (spotify.link) konnten gerade nicht aufgelöst werden. Bitte den vollständigen open.spotify.com-Link verwenden.");
    });
    trackId = meta.id;
  }
  if (!trackId) {
    throw new Error("Kein gültiger Spotify-Track-Link. Bitte füge einen Link im Format open.spotify.com/track/… ein.");
  }

  if (!meta) meta = await fromWorker("id", trackId).catch(() => null);
  if (!meta || !meta.title) meta = await fromOEmbed(trackId);

  return {
    spotifyUrl: `https://open.spotify.com/track/${trackId}`,
    trackId,
    title: meta.title,
    artists: meta.artists,
    year: meta.year,
    coverUrl: meta.coverUrl,
    precision: meta.artists.length ? "exakt" : "nur-titel",
    ...amazonLinks(meta.title, meta.artists),
  };
}
