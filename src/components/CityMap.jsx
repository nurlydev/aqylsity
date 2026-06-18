import { useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import { complaints } from "../data/complaints";
import { Filter, MapPin } from "lucide-react";
import "leaflet/dist/leaflet.css";

const priorityConfig = {
  высокий: { color: "#ef4444", radius: 11, label: "Высокий" },
  средний:  { color: "#f59e0b", radius: 8,  label: "Средний" },
  низкий:   { color: "#10b981", radius: 6,  label: "Низкий"  },
};

const statusColors = {
  просрочена: "#ef4444",
  "в работе": "#f59e0b",
  открыта:    "#3b82f6",
  решена:     "#10b981",
};

const categories = ["Все", "ЖКХ", "Дороги", "Мусор", "Безопасность"];

export default function CityMap() {
  const [activeCategory, setActiveCategory] = useState("Все");
  // Read current theme
  const isDark = typeof document !== "undefined" && document.documentElement.getAttribute("data-theme") === "dark";

  const filtered = activeCategory === "Все"
    ? complaints
    : complaints.filter((c) => c.category === activeCategory);

  const highCount   = filtered.filter((c) => c.priority === "высокий").length;
  const medCount    = filtered.filter((c) => c.priority === "средний").length;
  const lowCount    = filtered.filter((c) => c.priority === "низкий").length;
  const overdueCount = filtered.filter((c) => c.status === "просрочена").length;

  // Use different tile layer depending on theme
  const tileUrl = isDark
    ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";

  return (
    <div className="dash-card">
      <div className="dash-card-header" style={{ flexDirection: "column", alignItems: "stretch", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "var(--blue-bg)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <MapPin size={16} color="var(--blue)" />
            </div>
            <div>
              <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 15 }}>Карта жалоб</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>
                г. Талдыкорган · {filtered.length} точек
              </p>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {Object.entries(priorityConfig).map(([, cfg]) => (
              <span key={cfg.label} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "var(--text-muted)" }}>
                <span style={{
                  width: cfg.radius - 2, height: cfg.radius - 2,
                  borderRadius: "50%", background: cfg.color,
                  display: "inline-block", opacity: 0.85,
                }} />
                {cfg.label}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <Filter size={13} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`filter-pill${activeCategory === cat ? " active" : ""}`}
              style={{ fontSize: 12, padding: "4px 14px" }}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ position: "relative" }}>
        <MapContainer center={[45.0156, 78.3741]} zoom={13}
          style={{ height: 460, width: "100%" }} zoomControl={true}>
          <TileLayer url={tileUrl}
            attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> &copy; <a href='https://carto.com/attributions'>CARTO</a>" />
          {filtered.map((c) => {
            const cfg = priorityConfig[c.priority] || priorityConfig["низкий"];
            const statusColor = statusColors[c.status] || "#3b82f6";
            return (
              <CircleMarker key={c.id} center={[c.lat, c.lng]} radius={cfg.radius}
                pathOptions={{ color: "#ffffff", fillColor: cfg.color, fillOpacity: 0.9, weight: 2, opacity: 0.6 }}>
                <Popup minWidth={240} maxWidth={300}>
                  <div style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}>
                    {/* Header */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, paddingBottom: 10, borderBottom: "1px solid #e5e7eb" }}>
                      <span style={{ width: 10, height: 10, borderRadius: "50%", background: cfg.color, display: "inline-block", flexShrink: 0 }} />
                      <div>
                        <div style={{ fontWeight: 700, color: "#111827", fontSize: 13, lineHeight: 1.2 }}>{c.category}</div>
                        <div style={{ fontSize: 11, color: "#6b7280", marginTop: 1 }}>{c.subcategory}</div>
                      </div>
                      <span style={{
                        marginLeft: "auto", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 999,
                        background: `${statusColor}18`, color: statusColor, border: `1px solid ${statusColor}40`,
                        whiteSpace: "nowrap",
                      }}>{c.status}</span>
                    </div>
                    {/* Description */}
                    <p style={{ fontSize: 12, color: "#374151", lineHeight: 1.6, marginBottom: 10 }}>{c.description}</p>
                    {/* Meta */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                        <span style={{ color: "#9ca3af" }}>Район</span>
                        <span style={{ color: "#374151", fontWeight: 600 }}>{c.district}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                        <span style={{ color: "#9ca3af" }}>Дата</span>
                        <span style={{ color: "#374151", fontWeight: 600 }}>{new Date(c.date).toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11 }}>
                        <span style={{ color: "#9ca3af" }}>Приоритет</span>
                        <span style={{ fontWeight: 700, color: cfg.color }}>{c.priority}</span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </CircleMarker>
            );
          })}
        </MapContainer>

        {/* Status legend */}
        <div style={{
          position: "absolute", top: 12, right: 12, zIndex: 1000,
          background: "var(--map-overlay-bg)", backdropFilter: "blur(12px)",
          border: "1px solid var(--border)", borderRadius: 12, padding: "12px 14px",
          minWidth: 150, boxShadow: "var(--shadow-lg)",
        }}>
          <p style={{ color: "var(--text-muted)", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 10 }}>
            Статус
          </p>
          {Object.entries(statusColors).map(([status, color]) => (
            <div key={status} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 7 }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, display: "inline-block", flexShrink: 0 }} />
              <span style={{ color: "var(--text-secondary)", fontSize: 12, textTransform: "capitalize" }}>{status}</span>
            </div>
          ))}
        </div>

        {/* Stats overlay */}
        <div style={{
          position: "absolute", bottom: 16, left: 12, zIndex: 1000,
          background: "var(--map-overlay-bg)", backdropFilter: "blur(12px)",
          border: "1px solid var(--border)", borderRadius: 12, padding: "12px 16px",
          boxShadow: "var(--shadow-lg)", display: "flex", gap: 20, alignItems: "center",
        }}>
          {[
            { count: highCount, label: "Высокий", color: "#ef4444" },
            { count: medCount,  label: "Средний", color: "#f59e0b" },
            { count: lowCount,  label: "Низкий",  color: "#10b981" },
          ].map(({ count, label, color }, idx) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: idx > 0 ? 0 : 0 }}>
              {idx > 0 && <div style={{ width: 1, height: 28, background: "var(--border)", marginRight: 20 }} />}
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color, lineHeight: 1 }}>{count}</div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 2 }}>{label}</div>
              </div>
            </div>
          ))}
          {overdueCount > 0 && (
            <>
              <div style={{ width: 1, height: 28, background: "var(--border)" }} />
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#ef4444", lineHeight: 1 }}>{overdueCount}</div>
                <div style={{ fontSize: 10, color: "#ef4444", marginTop: 2 }}>Просроч.</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
