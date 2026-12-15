import { useState } from "react";
import { Link } from "wouter";
import { toast } from "sonner";
import { lookupTrack, type TrackResult } from "@/lib/lookup";
import { addError, addSuccess } from "@/lib/history";
import { Music, Search, ExternalLink, ShoppingCart, Clock, Zap, AlertTriangle } from "lucide-react";

export default function Home() {
  const [inputUrl, setInputUrl] = useState("");
  const [result, setResult] = useState<TrackResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const runLookup = async (url: string) => {
    setIsLoading(true);
    try {
      const data = await lookupTrack(url);
      setResult(data);
      setErrorMsg(null);
      addSuccess(data);
    } catch (e) {
      const message = e instanceof Error ? e.message : "Unbekannter Fehler";
      setResult(null);
      setErrorMsg(message);
      addError(url, message);
      toast.error(message, {
        style: { background: '#1a0a0a', border: '1px solid #ff2d78', color: '#ff2d78' },
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = () => {
    const trimmed = inputUrl.trim();
    if (!trimmed) {
      toast.error("Bitte füge einen Spotify-Link ein.", {
        style: { background: '#1a0a0a', border: '1px solid #ff2d78', color: '#ff2d78' },
      });
      return;
    }
    setResult(null);
    setErrorMsg(null);
    void runLookup(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };


  return (
    <div
      className="min-h-screen cyber-grid-bg relative"
      style={{ background: 'var(--dark-bg)' }}
    >
      {/* Top navigation bar */}
      <nav
        style={{
          borderBottom: '1px solid var(--dark-border)',
          background: 'rgba(6,8,16,0.95)',
          backdropFilter: 'blur(10px)',
        }}
        className="sticky top-0 z-50"
      >
        <div className="container flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <div
              style={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, var(--neon-pink), var(--neon-cyan))',
                clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <Zap size={16} color="#fff" />
            </div>
            <span
              style={{
                fontFamily: 'Orbitron, sans-serif',
                fontWeight: 800,
                fontSize: '1rem',
                letterSpacing: '0.05em',
              }}
              className="neon-text-pink s2a-logo"
            >
              SPOTIFY<span style={{ color: 'var(--neon-cyan)' }}>2</span>AMAZON
            </span>
          </div>
          <Link href="/history">
            <button className="cyber-btn-secondary px-4 py-2 text-xs flex items-center gap-2">
              <Clock size={13} />
              Verlauf
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container pt-16 pb-8 text-center">
        {/* Decorative line */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div style={{ height: 1, width: 60, background: 'linear-gradient(to right, transparent, var(--neon-cyan))' }} />
          <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.7rem', color: 'var(--neon-cyan)', letterSpacing: '0.2em' }}>
            SYS::MUSIC_BRIDGE_v2.4
          </span>
          <div style={{ height: 1, width: 60, background: 'linear-gradient(to left, transparent, var(--neon-cyan))' }} />
        </div>

        <h1
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            lineHeight: 1.1,
            marginBottom: '1rem',
          }}
          className="glitch-text"
        >
          SPOTIFY
        </h1>
        <h1
          style={{
            fontFamily: 'Orbitron, sans-serif',
            fontWeight: 900,
            fontSize: 'clamp(2rem, 6vw, 3.5rem)',
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            color: 'var(--neon-cyan)',
            textShadow: '0 0 7px var(--neon-cyan), 0 0 21px var(--neon-cyan)',
          }}
        >
          2 AMAZON
        </h1>

        <p
          style={{
            fontFamily: 'Rajdhani, sans-serif',
            fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
            color: 'rgba(232,244,248,0.6)',
            maxWidth: 520,
            margin: '0 auto 3rem',
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          Füge einen Spotify-Link ein – Spotify2Amazon findet deinen Song sofort auf Amazon Music und Amazon.de.
        </p>

        {/* Search Box */}
        <div
          className="hud-bracket"
          style={{
            maxWidth: 680,
            margin: '0 auto',
            padding: '2px',
          }}
        >
          <div
            style={{
              background: 'rgba(10,14,26,0.98)',
              border: '1px solid var(--dark-border)',
              padding: '1.25rem',
              position: 'relative',
            }}
          >
            {/* Corner accent */}
            <div style={{
              position: 'absolute', top: 0, left: 0,
              width: 12, height: 12,
              borderTop: '2px solid var(--neon-pink)',
              borderLeft: '2px solid var(--neon-pink)',
            }} />
            <div style={{
              position: 'absolute', bottom: 0, right: 0,
              width: 12, height: 12,
              borderBottom: '2px solid var(--neon-pink)',
              borderRight: '2px solid var(--neon-pink)',
            }} />

            <div className="s2a-search-row" style={{ display: 'flex', gap: '0.75rem', alignItems: 'stretch' }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <Music
                  size={16}
                  style={{
                    position: 'absolute', left: 12, top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--neon-cyan)',
                    opacity: 0.6,
                  }}
                />
                <input
                  type="text"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="https://open.spotify.com/track/..."
                  className="cyber-input"
                  style={{
                    padding: '0.75rem 0.75rem 0.75rem 2.5rem',
                    borderRadius: 0,
                  }}
                  disabled={isLoading}
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="cyber-btn-primary"
                style={{ padding: '0.75rem 1.5rem', whiteSpace: 'nowrap' }}
              >
                {isLoading ? (
                  <>
                    <span className="cyber-spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                    Suche...
                  </>
                ) : (
                  <>
                    <Search size={15} />
                    Suchen
                  </>
                )}
              </button>
            </div>

            {/* Status bar */}
            <div style={{
              marginTop: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              opacity: 0.5,
            }}>
              <div style={{
                width: 6, height: 6, borderRadius: '50%',
                background: isLoading ? 'var(--neon-pink)' : 'var(--neon-cyan)',
                boxShadow: isLoading ? '0 0 6px var(--neon-pink)' : '0 0 6px var(--neon-cyan)',
                animation: isLoading ? 'pulse-glow 1s infinite' : 'none',
              }} />
              <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'var(--neon-cyan)' }}>
                {isLoading ? 'Analysiere...' : 'BEREIT'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Loading State */}
      {isLoading && (
        <section className="container py-8 fade-in-up">
          <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
              <div className="cyber-spinner" />
              <div>
                <p style={{ fontFamily: 'Orbitron', fontSize: '0.8rem', color: 'var(--neon-cyan)', letterSpacing: '0.15em' }}>
                  ANALYSIERE SPOTIFY-LINK
                </p>
                <p style={{ fontFamily: 'Share Tech Mono', fontSize: '0.7rem', color: 'rgba(232,244,248,0.4)', marginTop: '0.25rem' }}>
                  Lese Track-Daten von Spotify...
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Error State */}
      {errorMsg && !isLoading && (
        <section className="container py-6 fade-in-up">
          <div
            style={{
              maxWidth: 680,
              margin: '0 auto',
              background: 'rgba(26,10,10,0.95)',
              border: '1px solid var(--neon-pink)',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              gap: '1rem',
              alignItems: 'flex-start',
              boxShadow: '0 0 15px rgba(255,45,120,0.2)',
            }}
          >
            <AlertTriangle size={20} style={{ color: 'var(--neon-pink)', flexShrink: 0, marginTop: 2 }} />
            <div>
              <p style={{ fontFamily: 'Orbitron', fontSize: '0.75rem', color: 'var(--neon-pink)', letterSpacing: '0.1em', marginBottom: '0.25rem' }}>
                FEHLER
              </p>
              <p style={{ fontFamily: 'Rajdhani', fontSize: '1rem', color: 'rgba(232,244,248,0.85)', fontWeight: 500 }}>
                {errorMsg}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Result Card */}
      {result && !isLoading && (
        <section className="container py-6 fade-in-up">
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            {/* Label */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ height: 1, flex: 1, background: 'linear-gradient(to right, transparent, var(--neon-cyan))' }} />
              <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'var(--neon-cyan)', letterSpacing: '0.2em' }}>
                ERGEBNIS
              </span>
              <div style={{ height: 1, flex: 1, background: 'linear-gradient(to left, transparent, var(--neon-cyan))' }} />
            </div>

            <div
              className="cyber-card"
              style={{ padding: '1.5rem' }}
            >
              <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
                {/* Album Cover */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <div
                    style={{
                      width: 100, height: 100,
                      border: '2px solid var(--neon-pink)',
                      boxShadow: '0 0 15px rgba(255,45,120,0.4)',
                      overflow: 'hidden',
                    }}
                  >
                    {result.coverUrl ? (
                      <img
                        src={result.coverUrl}
                        alt={result.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{
                        width: '100%', height: '100%',
                        background: 'linear-gradient(135deg, rgba(255,45,120,0.2), rgba(0,245,255,0.2))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Music size={32} style={{ color: 'var(--neon-pink)', opacity: 0.6 }} />
                      </div>
                    )}
                  </div>
                  {/* Confidence badge */}
                  <div style={{
                    position: 'absolute', bottom: -8, right: -8,
                    background: result.precision === 'exakt' ? 'var(--neon-cyan)' : '#f5a623',
                    color: '#060810',
                    fontFamily: 'Orbitron',
                    fontSize: '0.55rem',
                    fontWeight: 700,
                    padding: '2px 6px',
                    letterSpacing: '0.05em',
                  }}>
                    {result.precision === 'exakt' ? 'EXAKT' : 'TITEL'}
                  </div>
                </div>

                {/* Track Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{
                    fontFamily: 'Share Tech Mono', fontSize: '0.65rem',
                    color: 'var(--neon-cyan)', letterSpacing: '0.15em', marginBottom: '0.25rem',
                  }}>
                    TRACK GEFUNDEN
                  </p>
                  <h2 style={{
                    fontFamily: 'Orbitron', fontWeight: 700,
                    fontSize: 'clamp(1rem, 3vw, 1.3rem)',
                    color: '#e8f4f8',
                    marginBottom: '0.25rem',
                    lineHeight: 1.2,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>
                    {result.title}
                  </h2>
                  <p style={{
                    fontFamily: 'Rajdhani', fontSize: '1rem', fontWeight: 600,
                    color: 'var(--neon-pink)', marginBottom: '0.15rem',
                  }}>
                    {result.artists.length ? result.artists.join(', ') : 'Interpret unbekannt'}
                  </p>
                  {result.year && (
                    <p style={{
                      fontFamily: 'Rajdhani', fontSize: '0.85rem',
                      color: 'rgba(232,244,248,0.45)', fontStyle: 'italic',
                    }}>
                      {result.year}
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="s2a-actions" style={{
                marginTop: '1.5rem',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '0.75rem',
              }}>
                <a
                  href={result.amazonMusicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <button
                    className="cyber-btn-primary"
                    style={{ width: '100%', padding: '0.85rem 1rem', fontSize: '0.72rem' }}
                  >
                    <Music size={14} />
                    Amazon Music
                    <ExternalLink size={11} style={{ opacity: 0.7 }} />
                  </button>
                </a>
                <a
                  href={result.amazonBuyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                >
                  <button
                    className="cyber-btn-secondary"
                    style={{ width: '100%', padding: '0.85rem 1rem', fontSize: '0.72rem' }}
                  >
                    <ShoppingCart size={14} />
                    CD / Vinyl kaufen
                    <ExternalLink size={11} style={{ opacity: 0.7 }} />
                  </button>
                </a>
              </div>

              {/* Divider + meta */}
              <div style={{
                marginTop: '1.25rem',
                paddingTop: '1rem',
                borderTop: '1px solid var(--dark-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.6rem', color: 'rgba(232,244,248,0.3)' }}>
                  {result.precision === 'exakt' ? 'DATEN: DIREKT VON SPOTIFY' : 'NUR SONGTITEL – TREFFER PRÜFEN'}
                </span>
                <button
                  onClick={() => { setResult(null); setInputUrl(""); }}
                  style={{
                    fontFamily: 'Share Tech Mono', fontSize: '0.6rem',
                    color: 'rgba(232,244,248,0.3)',
                    background: 'none', border: 'none', cursor: 'pointer',
                    letterSpacing: '0.1em',
                  }}
                >
                  NEUE SUCHE
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Feature Pills */}
      {!result && !isLoading && !errorMsg && (
        <section className="container py-12">
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            justifyContent: 'center',
            maxWidth: 680,
            margin: '0 auto',
          }}>
            {[
              { icon: '⚡', label: 'Exakte Spotify-Daten' },
              { icon: '🎵', label: 'Amazon Music Streaming' },
              { icon: '💿', label: 'CD & Vinyl kaufen' },
              { icon: '🔒', label: 'Verlauf nur auf deinem Gerät' },
            ].map((f) => (
              <div
                key={f.label}
                style={{
                  background: 'rgba(10,14,26,0.8)',
                  border: '1px solid var(--dark-border)',
                  padding: '0.5rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'Rajdhani',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  color: 'rgba(232,244,248,0.6)',
                }}
              >
                <span>{f.icon}</span>
                {f.label}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--dark-border)',
        padding: '1.5rem 0',
        marginTop: '2rem',
      }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', alignItems: 'center' }}>
          <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'rgba(232,244,248,0.2)', letterSpacing: '0.08em' }}>
            SPOTIFY2AMAZON
          </span>
          <span style={{ color: 'rgba(232,244,248,0.15)', fontSize: '0.6rem' }}>·</span>
          <Link href="/impressum">
            <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'rgba(232,244,248,0.35)', cursor: 'pointer', letterSpacing: '0.08em' }}>
              IMPRESSUM
            </span>
          </Link>
          <span style={{ color: 'rgba(232,244,248,0.15)', fontSize: '0.6rem' }}>·</span>
          <Link href="/datenschutz">
            <span style={{ fontFamily: 'Share Tech Mono', fontSize: '0.65rem', color: 'rgba(232,244,248,0.35)', cursor: 'pointer', letterSpacing: '0.08em' }}>
              DATENSCHUTZ
            </span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
