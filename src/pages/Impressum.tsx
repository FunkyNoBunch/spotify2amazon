import { Link } from "wouter";
import { ArrowLeft, Zap, FileText } from "lucide-react";

export default function Impressum() {
  return (
    <div className="min-h-screen cyber-grid-bg" style={{ background: "var(--dark-bg)" }}>
      {/* Navigation */}
      <nav
        style={{
          borderBottom: "1px solid var(--dark-border)",
          background: "rgba(6,8,16,0.95)",
          backdropFilter: "blur(10px)",
        }}
        className="sticky top-0 z-50"
      >
        <div className="container flex items-center justify-between py-3">
          <Link href="/">
            <div className="flex items-center gap-3" style={{ cursor: "pointer" }}>
              <div
                style={{
                  width: 32, height: 32,
                  background: "linear-gradient(135deg, var(--neon-pink), var(--neon-cyan))",
                  clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                <Zap size={16} color="#fff" />
              </div>
              <span
                style={{ fontFamily: "Orbitron, sans-serif", fontWeight: 800, fontSize: "1rem", letterSpacing: "0.05em" }}
                className="neon-text-pink"
              >
                SPOTIFY<span style={{ color: "var(--neon-cyan)" }}>2</span>AMAZON
              </span>
            </div>
          </Link>
          <Link href="/">
            <button className="cyber-btn-secondary px-4 py-2 text-xs flex items-center gap-2">
              <ArrowLeft size={13} />
              Zurück
            </button>
          </Link>
        </div>
      </nav>

      <div className="container py-12" style={{ maxWidth: 760 }}>
        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
            <FileText size={18} style={{ color: "var(--neon-cyan)" }} />
            <h1
              style={{
                fontFamily: "Orbitron", fontWeight: 700,
                fontSize: "clamp(1.2rem, 3vw, 1.6rem)",
                color: "var(--neon-cyan)",
                textShadow: "0 0 10px rgba(0,245,255,0.5)",
              }}
            >
              IMPRESSUM
            </h1>
          </div>
          <div style={{ height: 1, background: "linear-gradient(to right, var(--neon-cyan), transparent)", marginTop: "0.75rem" }} />
        </div>

        <div
          className="cyber-card"
          style={{ padding: "2rem", lineHeight: 1.8 }}
        >
          <Section title="Angaben gemäß § 5 TMG">
            <p style={textStyle}>
              Mark Voit<br />
              B.-A.-Zimmermann-Str. 38<br />
              50226 Frechen<br />
              Deutschland
            </p>
          </Section>

          <Section title="Kontakt">
            <p style={textStyle}>
              E-Mail:{" "}
              <a href="mailto:mark@haidefinition.de" style={{ color: "var(--neon-cyan)" }}>
                mark@haidefinition.de
              </a>
            </p>
          </Section>

          <Section title="Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV">
            <p style={textStyle}>
              Mark Voit<br />
              B.-A.-Zimmermann-Str. 38<br />
              50226 Frechen
            </p>
          </Section>

          <Section title="Haftungsausschluss">
            <p style={textStyle}>
              Die Inhalte dieser Website wurden mit größtmöglicher Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte kann jedoch keine Gewähr übernommen werden. Als Diensteanbieter sind wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
            </p>
          </Section>

          <Section title="Haftung für Links">
            <p style={textStyle}>
              Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
            </p>
          </Section>

          <Section title="Urheberrecht">
            <p style={textStyle}>
              Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
            </p>
          </Section>

          <Section title="Hinweis">
            <p style={textStyle}>
              Spotify2Amazon ist ein inoffizielles Drittanbieter-Tool und steht in keiner Verbindung zu Spotify AB oder Amazon.com, Inc. Alle Markenzeichen sind Eigentum ihrer jeweiligen Inhaber.
            </p>
          </Section>
        </div>
      </div>

      <Footer />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "1.75rem" }}>
      <h2
        style={{
          fontFamily: "Orbitron", fontWeight: 600,
          fontSize: "0.8rem", letterSpacing: "0.12em",
          color: "var(--neon-pink)",
          textTransform: "uppercase",
          marginBottom: "0.6rem",
        }}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}

const textStyle: React.CSSProperties = {
  fontFamily: "Rajdhani, sans-serif",
  fontSize: "1rem",
  fontWeight: 400,
  color: "rgba(232,244,248,0.75)",
  lineHeight: 1.8,
};

function Footer() {
  return (
    <footer style={{ borderTop: "1px solid var(--dark-border)", padding: "1.5rem 0", marginTop: "2rem" }}>
      <div className="container" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center", alignItems: "center" }}>
        <Link href="/datenschutz">
          <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.65rem", color: "rgba(232,244,248,0.3)", cursor: "pointer", letterSpacing: "0.08em" }}>
            DATENSCHUTZ
          </span>
        </Link>
        <span style={{ color: "rgba(232,244,248,0.15)", fontSize: "0.6rem" }}>·</span>
        <Link href="/impressum">
          <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.65rem", color: "var(--neon-cyan)", cursor: "pointer", letterSpacing: "0.08em" }}>
            IMPRESSUM
          </span>
        </Link>
        <span style={{ color: "rgba(232,244,248,0.15)", fontSize: "0.6rem" }}>·</span>
        <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.65rem", color: "rgba(232,244,248,0.2)", letterSpacing: "0.08em" }}>
          SPOTIFY2AMAZON
        </span>
      </div>
    </footer>
  );
}
