import { districts } from "../data/complaints";
import { MapPin, AlertTriangle, TrendingUp, Trophy } from "lucide-react";

const severityConfig = {
  red:    { color: "var(--red)",    rawColor: "#ef4444", label: "Критично",  bg: "var(--red-bg)",    border: "var(--red-border)",    badgeLabel: "КРИТИЧНО"  },
  yellow: { color: "var(--yellow)", rawColor: "#f59e0b", label: "Внимание",  bg: "var(--yellow-bg)", border: "var(--yellow-border)", badgeLabel: "ВНИМАНИЕ"  },
  green:  { color: "var(--green)",  rawColor: "#10b981", label: "Норма",     bg: "var(--green-bg)",  border: "var(--green-border)",  badgeLabel: "НОРМА"     },
};

function getSeverity(high, total) {
  const ratio = high / total;
  if (ratio > 0.5) return "red";
  if (ratio > 0.3) return "yellow";
  return "green";
}

export default function DistrictsTable() {
  const maxTotal = Math.max(...districts.map((d) => d.total));
  const sorted   = [...districts].sort((a, b) => b.total - a.total);
  const totalAll = sorted.reduce((s, x) => s + x.total, 0);

  return (
    <div className="dash-card">
      <div className="dash-card-header">
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "var(--blue-bg)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <MapPin size={16} color="var(--blue)" />
          </div>
          <div>
            <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 15 }}>Рейтинг районов</h3>
            <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>По количеству жалоб</p>
          </div>
        </div>
        <span className="badge" style={{
          background: "var(--badge-bg)",
          color: "var(--text-secondary)",
          border: "1px solid var(--border)",
          fontSize: 11, fontWeight: 600,
        }}>
          {sorted.length} районов
        </span>
      </div>

      <div style={{ padding: "16px 22px", display: "flex", flexDirection: "column", gap: 10 }}>
        {sorted.map((d, i) => {
          const sev    = getSeverity(d.high, d.total);
          const cfg    = severityConfig[sev];
          const barPct = Math.round((d.total / maxTotal) * 100);
          const highPct = Math.round((d.high / d.total) * 100);
          const shareAll = Math.round((d.total / totalAll) * 100);

          return (
            <div key={d.name} style={{
              background: i === 0 ? "var(--card-accent-red)" : "var(--glass-light)",
              border: `1px solid ${i === 0 ? "var(--red-border)" : "var(--border-subtle)"}`,
              borderRadius: 12, padding: "14px 16px",
              transition: "background 0.15s, border-color 0.15s", cursor: "default",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--donut-item-hover)"; e.currentTarget.style.borderColor = "var(--border)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = i === 0 ? "var(--card-accent-red)" : "var(--glass-light)"; e.currentTarget.style.borderColor = i === 0 ? "var(--red-border)" : "var(--border-subtle)"; }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 8,
                    background: i === 0 ? "var(--red-bg)" : "var(--stat-icon-bg)",
                    color: i === 0 ? "var(--red)" : "var(--text-muted)",
                    fontSize: 11, fontWeight: 700,
                    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  }}>
                    {i === 0 ? <Trophy size={13} /> : i + 1}
                  </div>
                  <div>
                    <span style={{ color: "var(--text-primary)", fontSize: 14, fontWeight: 600 }}>{d.name}</span>
                    {i === 0 && (
                      <span style={{
                        marginLeft: 8, fontSize: 10, fontWeight: 700,
                        padding: "2px 7px", borderRadius: 999,
                        background: "var(--red-bg)", color: "var(--red)",
                        border: "1px solid var(--red-border)",
                      }}>
                        Топ-1
                      </span>
                    )}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{
                    fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 999,
                    background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}`,
                    letterSpacing: "0.04em",
                  }}>
                    {cfg.badgeLabel}
                  </span>
                  <span style={{ color: "var(--text-primary)", fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>{d.total}</span>
                  <span style={{ color: "var(--text-muted)", fontSize: 11 }}>жалоб</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: 16, marginBottom: 10 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-secondary)" }}>
                  <AlertTriangle size={11} color="var(--red)" />
                  <span style={{ color: "var(--red)", fontWeight: 600 }}>{d.high}</span> критичных
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--text-secondary)" }}>
                  <TrendingUp size={11} color="var(--text-muted)" />
                  {shareAll}% от всех жалоб
                </span>
              </div>

              <div style={{
                width: "100%", height: 5, borderRadius: 999,
                background: "var(--progress-bg)", overflow: "hidden", position: "relative",
              }}>
                <div style={{
                  position: "absolute", left: 0, top: 0, height: "100%",
                  width: `${barPct}%`, borderRadius: 999, background: "var(--progress-fill)",
                }} />
                <div style={{
                  position: "absolute", left: 0, top: 0, height: "100%",
                  width: `${(barPct * highPct) / 100}%`, borderRadius: 999,
                  background: cfg.rawColor, opacity: 0.85, transition: "width 0.6s ease",
                }} />
              </div>
            </div>
          );
        })}
      </div>

      <div style={{
        padding: "12px 22px 16px",
        borderTop: "1px solid var(--border-subtle)",
        display: "flex", gap: 20, flexWrap: "wrap",
      }}>
        {Object.entries(severityConfig).map(([, cfg]) => (
          <span key={cfg.label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-muted)" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: cfg.rawColor, display: "inline-block" }} />
            {cfg.label}
          </span>
        ))}
        <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--text-muted)" }}>
          <span style={{ width: 30, height: 4, borderRadius: 999, background: "var(--progress-fill)", display: "inline-block" }} />
          Все жалобы
        </span>
      </div>
    </div>
  );
}
