import { Link } from "wouter";
import { ArrowLeft, Zap, Shield } from "lucide-react";

export default function Datenschutz() {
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
            <Shield size={18} style={{ color: "var(--neon-cyan)" }} />
            <h1
              style={{
                fontFamily: "Orbitron", fontWeight: 700,
                fontSize: "clamp(1.2rem, 3vw, 1.6rem)",
                color: "var(--neon-cyan)",
                textShadow: "0 0 10px rgba(0,245,255,0.5)",
              }}
            >
              DATENSCHUTZERKLÄRUNG
            </h1>
          </div>
          <div style={{ height: 1, background: "linear-gradient(to right, var(--neon-cyan), transparent)", marginTop: "0.75rem" }} />
        </div>

        <div className="cyber-card" style={{ padding: "2rem", lineHeight: 1.8 }}>

          <Section title="1. Verantwortlicher">
            <p style={textStyle}>
              Mark Voit<br />
              B.-A.-Zimmermann-Str. 38<br />
              50226 Frechen<br />
              E-Mail:{" "}
              <a href="mailto:mark@haidefinition.de" style={{ color: "var(--neon-cyan)" }}>
                mark@haidefinition.de
              </a>
            </p>
          </Section>

          <Section title="2. Erhebung und Verarbeitung personenbezogener Daten">
            <p style={textStyle}>
              Beim Besuch dieser Website erfasst der Hosting-Anbieter automatisch technische Zugriffsdaten (sog. Server-Logfiles). Dazu gehören IP-Adresse, Datum und Uhrzeit des Abrufs, aufgerufene Seite, Browsertyp und Betriebssystem. Diese Daten dienen ausschließlich dem sicheren Betrieb und werden nicht mit anderen Datenquellen zusammengeführt. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO.
            </p>
          </Section>

          <Section title="3. Verarbeitung von Spotify-Links">
            <p style={textStyle}>
              Wenn du einen Spotify-Track-Link eingibst, ruft dein Browser die Track-Daten (Titel, Interpret, Erscheinungsjahr, Cover) über einen eigenen Abfragedienst bei Cloudflare ab, der die öffentliche Spotify-Player-Seite ausliest; ersatzweise wird die öffentliche Spotify-oEmbed-Schnittstelle direkt angefragt. Dabei werden technisch bedingt deine IP-Adresse und der Track-Link an Cloudflare bzw. Spotify übermittelt. Es werden keine Daten auf unseren Servern gespeichert.
            </p>
          </Section>

          <Section title="4. Suchverlauf">
            <p style={textStyle}>
              Der Suchverlauf wird ausschließlich lokal in deinem Browser gespeichert (localStorage) und nicht an uns übertragen. Du kannst ihn jederzeit auf der Verlaufsseite oder über die Browsereinstellungen löschen.
            </p>
          </Section>

          <Section title="5. Cookies und Schriftarten">
            <p style={textStyle}>
              Diese Website verwendet keine Cookies und keine Tracking- oder Analysedienste. Alle Schriftarten werden direkt von dieser Website geladen; es besteht keine Verbindung zu Google Fonts.
            </p>
          </Section>

          <Section title="6. Deine Rechte (DSGVO)">
            <p style={textStyle}>
              Du hast das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO) sowie das Recht auf Datenübertragbarkeit (Art. 20 DSGVO). Zur Ausübung dieser Rechte wende dich bitte an:{" "}
              <a href="mailto:mark@haidefinition.de" style={{ color: "var(--neon-cyan)" }}>
                mark@haidefinition.de
              </a>
            </p>
            <p style={{ ...textStyle, marginTop: "0.75rem" }}>
              Du hast zudem das Recht, dich bei einer Datenschutz-Aufsichtsbehörde zu beschweren. Die zuständige Behörde für Nordrhein-Westfalen ist die Landesbeauftragte für Datenschutz und Informationsfreiheit NRW (LDI NRW).
            </p>
          </Section>

          <Section title="7. Externe Links">
            <p style={textStyle}>
              Diese Website enthält Links zu Amazon Music und Amazon.de. Beim Aufruf dieser Links gelten die Datenschutzbestimmungen von Amazon. Wir haben keinen Einfluss auf die Datenverarbeitung durch Amazon.
            </p>
          </Section>

          <Section title="8. Hosting">
            <p style={textStyle}>
              Diese Website wird über GitHub Pages (GitHub Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA) bereitgestellt. GitHub verarbeitet dabei technische Zugriffsdaten (u. a. IP-Adresse) zur Auslieferung der Seite. Der Abfragedienst für Spotify-Daten läuft bei Cloudflare, Inc. (101 Townsend St., San Francisco, CA 94107, USA). Beide Anbieter sind nach dem EU-US Data Privacy Framework zertifiziert.
            </p>
          </Section>

          <Section title="9. Aktualität">
            <p style={textStyle}>
              Diese Datenschutzerklärung ist aktuell gültig und hat den Stand Dezember 2026. Durch die Weiterentwicklung unserer Website oder aufgrund geänderter gesetzlicher bzw. behördlicher Vorgaben kann es notwendig werden, diese Datenschutzerklärung zu ändern.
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
          <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.65rem", color: "var(--neon-cyan)", cursor: "pointer", letterSpacing: "0.08em" }}>
            DATENSCHUTZ
          </span>
        </Link>
        <span style={{ color: "rgba(232,244,248,0.15)", fontSize: "0.6rem" }}>·</span>
        <Link href="/impressum">
          <span style={{ fontFamily: "Share Tech Mono", fontSize: "0.65rem", color: "rgba(232,244,248,0.3)", cursor: "pointer", letterSpacing: "0.08em" }}>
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
