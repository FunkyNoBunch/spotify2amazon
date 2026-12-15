// Spotify2Amazon – Metadaten-Worker (Cloudflare)
// Liest Titel, Interpret, Jahr und Cover aus Spotifys öffentlicher Player-Seite,
// weil Spotify diese Seite nicht direkt aus dem Browser abrufen lässt (CORS).
//
// Aufruf:  GET /?id=<22-stellige Track-ID>   oder   GET /?url=<spotify.link-Kurzlink>
// Antwort: { id, title, artists[], year, coverUrl }

const ALLOWED_ORIGINS = [
  "https://spotify2amazon.haidefinition.de",
  "http://localhost:5173",
  "http://localhost:4173",
];
const TRACK_ID = /^[A-Za-z0-9]{22}$/;
const UA = "Spotify2Amazon/2.0 (+https://spotify2amazon.haidefinition.de)";

function cors(origin) {
  const h = { "Vary": "Origin" };
  if (ALLOWED_ORIGINS.includes(origin)) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Methods"] = "GET, OPTIONS";
  }
  return h;
}

function json(body, status, origin) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "public, max-age=86400", ...cors(origin) },
  });
}

async function resolveShortLink(raw) {
  const u = new URL(raw);
  if (u.hostname !== "spotify.link") return null;
  const res = await fetch(u.toString(), { redirect: "follow", headers: { "User-Agent": UA } });
  const finalUrl = new URL(res.url);
  if (!finalUrl.hostname.endsWith("spotify.com")) return null;
  const m = finalUrl.pathname.match(/\/track\/([A-Za-z0-9]{22})/);
  return m ? m[1] : null;
}

async function trackMeta(id) {
  const res = await fetch(`https://open.spotify.com/embed/track/${id}`, {
    headers: { "User-Agent": UA, "Accept-Language": "de-DE,de;q=0.9" },
    cf: { cacheTtl: 86400, cacheEverything: true },
  });
  if (!res.ok) return null;
  const html = await res.text();
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return null;
  const e = JSON.parse(m[1])?.props?.pageProps?.state?.data?.entity;
  if (!e || e.type !== "track") return null;
  const images = e.visualIdentity?.image ?? [];
  const cover = images.find(i => i.maxWidth === 300) ?? images[images.length - 1];
  return {
    id,
    title: e.name ?? e.title ?? "",
    artists: (e.artists ?? []).map(a => a.name).filter(Boolean),
    year: (e.releaseDate?.isoString ?? "").slice(0, 4),
    coverUrl: cover?.url ?? "",
  };
}

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") ?? "";
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== "GET") return json({ error: "Nur GET" }, 405, origin);

    const params = new URL(request.url).searchParams;
    try {
      let id = params.get("id");
      if (!id && params.get("url")) id = await resolveShortLink(params.get("url"));
      if (!id || !TRACK_ID.test(id)) return json({ error: "Ungültige Track-ID" }, 400, origin);

      const meta = await trackMeta(id);
      if (!meta) return json({ error: "Track nicht gefunden" }, 404, origin);
      return json(meta, 200, origin);
    } catch {
      return json({ error: "Spotify nicht erreichbar" }, 502, origin);
    }
  },
};
