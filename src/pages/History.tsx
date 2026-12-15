import { useState } from "react";
import { Link } from "wouter";
import { clearHistory, loadHistory } from "@/lib/history";
import { toast } from "sonner";
import { ArrowLeft, Music, ExternalLink, ShoppingCart, Trash2, Clock, Zap, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export default function History() {
  const [searches, setSearches] = useState(loadHistory);
  const isLoading = false;
  const handleClear = () => {
    clearHistory();
    setSearches([]);
    toast.success("Verlauf gelöscht.", {
      style: { background: '#0a1a0a', border: '1px solid #00f5ff', color: '#00f5ff' },
    });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString('de-DE', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  const StatusIcon = ({ status }: { status: string }) => {
    if (status === 'success') return <CheckCircle size={14} style={{ color: 'var(--neon-cyan)' }} />;
    if (status === 'not_found') return <AlertCircle size={14} style={{ color: '#f5a623' }} />;
    return <XCircle size={14} style={{ color: 'var(--neon-pink)' }} />;
  };

  return (
    <div
      className="min-h-screen cyber-grid-bg"
      style={{ background: 'var(--dark-bg)' }}
    >
      {/* Navigation */}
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
              className="neon-text-pink"
            >
              SPOTIFY<span style={{ color: 'var(--neon-cyan)' }}>2</span>AMAZON
            </span>
          </div>
          <Link href="/">
            <button className="cyber-btn-secondary px-4 py-2 text-xs flex items-center gap-2">
              <ArrowLeft size={13} />
              Zurück
            </button>
          </Link>
        </div>
      </nav>

      <div className="container py-10">
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <Clock size={18} style={{ color: 'var(--neon-cyan)' }} />
            <h1 style={{
              fontFamily: 'Orbitron', fontWeight: 700,
              fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
              color: 'var(--neon-cyan)',
              textShadow: '0 0 10px rgba(0,245,255,0.5)',
            }}>
              SUCHVERLAUF
            </h1>
          </div>
          <p style={{
            fontFamily: 'Share Tech Mono', fontSize: '0.7rem',
            color: 'rgba(232,244,248,0.35)', letterSpacing: '0.1em',
          }}>
            {searches?.length ?? 0} EINTRÄGE GESPEICHERT
          </p>
        </div>

        {/* Clear button */}
        {searches && searches.length > 0 && (
          <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={handleClear}
              
              className="cyber-btn-secondary"
              style={{ padding: '0.6rem 1.25rem', fontSize: '0.7rem' }}
            >
              <Trash2 size={13} />
              Verlauf löschen
            </button>
          </div>
        )}

        {/* Loading */}
        {isLoading && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '4rem 0' }}>
            <div className="cyber-spinner" />
          </div>
        )}

        {/* Empty State */}
        {!isLoading && (!searches || searches.length === 0) && (
          <div style={{
            textAlign: 'center', padding: '5rem 0',
            border: '1px solid var(--dark-border)',
            background: 'rgba(10,14,26,0.6)',
          }}>
            <Music size={40} style={{ color: 'rgba(232,244,248,0.15)', margin: '0 auto 1rem' }} />
            <p style={{
              fontFamily: 'Orbitron', fontSize: '0.8rem',
              color: 'rgba(232,244,248,0.3)', letterSpacing: '0.15em',
            }}>
              KEINE EINTRÄGE
            </p>
            <p style={{
              fontFamily: 'Rajdhani', fontSize: '0.95rem',
              color: 'rgba(232,244,248,0.2)', marginTop: '0.5rem',
            }}>
              Suche deinen ersten Song, um den Verlauf zu füllen.
            </p>
            <Link href="/">
              <button className="cyber-btn-primary" style={{ marginTop: '1.5rem', padding: '0.75rem 2rem' }}>
                Zur Suche
              </button>
            </Link>
          </div>
        )}

        {/* Search List */}
        {searches && searches.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {searches.map((item) => (
              <div
                key={item.id}
                className="cyber-card fade-in-up"
                style={{ padding: '1rem 1.25rem' }}
              >
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  {/* Cover */}
                  <div style={{
                    width: 56, height: 56, flexShrink: 0,
                    border: item.status === 'success' ? '1px solid var(--neon-pink)' : '1px solid var(--dark-border)',
                    overflow: 'hidden',
                    boxShadow: item.status === 'success' ? '0 0 8px rgba(255,45,120,0.3)' : 'none',
                  }}>
                    {item.coverUrl ? (
                      <img
                        src={item.coverUrl}
                        alt={item.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <div style={{
                        width: '100%', height: '100%',
                        background: 'rgba(255,45,120,0.1)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <Music size={20} style={{ color: 'rgba(255,45,120,0.4)' }} />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.15rem' }}>
                      <StatusIcon status={item.status} />
                      {item.title ? (
                        <span style={{
                          fontFamily: 'Orbitron', fontWeight: 600,
                          fontSize: '0.85rem', color: '#e8f4f8',
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }}>
                          {item.title}
                        </span>
                      ) : (
                        <span style={{
                          fontFamily: 'Share Tech Mono', fontSize: '0.7rem',
                          color: 'rgba(232,244,248,0.4)',
                          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                        }}>
                          {item.spotifyUrl}
                        </span>
                      )}
                    </div>
                    {item.artists.length > 0 && (
                      <p style={{
                        fontFamily: 'Rajdhani', fontSize: '0.9rem', fontWeight: 500,
                        color: 'var(--neon-pink)', marginBottom: '0.1rem',
                      }}>
                        {item.artists.join(', ')}
                      </p>
                    )}
                    {item.status === 'error' && item.errorMessage && (
                      <p style={{
                        fontFamily: 'Rajdhani', fontSize: '0.8rem',
                        color: 'rgba(255,45,120,0.7)',
                      }}>
                        {item.errorMessage}
                      </p>
                    )}
                    <p style={{
                      fontFamily: 'Share Tech Mono', fontSize: '0.6rem',
                      color: 'rgba(232,244,248,0.25)', marginTop: '0.25rem',
                    }}>
                      {formatDate(item.createdAt)}
                    </p>
                  </div>

                  {/* Action links */}
                  {item.status === 'success' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flexShrink: 0 }}>
                      {item.amazonMusicUrl && (
                        <a href={item.amazonMusicUrl} target="_blank" rel="noopener noreferrer">
                          <button
                            className="cyber-btn-primary"
                            style={{ padding: '0.4rem 0.75rem', fontSize: '0.6rem' }}
                          >
                            <Music size={11} />
                            Streaming
                            <ExternalLink size={9} />
                          </button>
                        </a>
                      )}
                      {item.amazonBuyUrl && (
                        <a href={item.amazonBuyUrl} target="_blank" rel="noopener noreferrer">
                          <button
                            className="cyber-btn-secondary"
                            style={{ padding: '0.4rem 0.75rem', fontSize: '0.6rem' }}
                          >
                            <ShoppingCart size={11} />
                            Kaufen
                            <ExternalLink size={9} />
                          </button>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--dark-border)',
        padding: '1.5rem 0',
        marginTop: '3rem',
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
