import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from "recharts";
import { TrendingUp, PieChart as PieIcon } from "lucide-react";
import { weeklyData, complaints } from "../data/complaints";

const areaSeries = [
  { key: "жкх",          name: "ЖКХ",          color: "#ef4444" },
  { key: "дороги",       name: "Дороги",        color: "#f59e0b" },
  { key: "мусор",        name: "Мусор",         color: "#3b82f6" },
  { key: "безопасность", name: "Безопасность",  color: "#8b5cf6" },
];

function buildDonutData() {
  const counts = {};
  complaints.forEach((c) => { counts[c.category] = (counts[c.category] || 0) + 1; });
  return Object.entries(counts).map(([name, value]) => ({ name, value }));
}

const donutColors = ["#ef4444", "#f59e0b", "#3b82f6", "#8b5cf6", "#10b981"];

const AreaTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--tooltip-bg)",
      border: "1px solid var(--tooltip-border)",
      borderRadius: 12, padding: "12px 16px",
      boxShadow: "var(--tooltip-shadow)", minWidth: 170,
      backdropFilter: "blur(10px)",
    }}>
      <p style={{ color: "var(--text-muted)", fontSize: 11, fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>
        {label}
      </p>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, marginBottom: 5 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--text-secondary)", fontSize: 12 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: p.color, display: "inline-block" }} />
            {p.name}
          </span>
          <span style={{ color: "var(--text-primary)", fontSize: 12, fontWeight: 700 }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const DonutTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--tooltip-bg)", border: "1px solid var(--tooltip-border)",
      borderRadius: 10, padding: "8px 14px",
      boxShadow: "var(--tooltip-shadow)", fontSize: 12, color: "var(--text-primary)",
      backdropFilter: "blur(10px)",
    }}>
      <span style={{ color: payload[0].payload.fill, marginRight: 6 }}>●</span>
      {payload[0].name}: <strong>{payload[0].value} жалоб</strong>
    </div>
  );
};

export default function ComplaintsChart({ compact = false }) {
  const donutData = buildDonutData();
  const total = donutData.reduce((s, d) => s + d.value, 0);

  return (
    <div style={{ display: "flex", gap: 16, flexDirection: compact ? "column" : "row" }}>
      {/* Area Chart */}
      <div className="dash-card card-hover" style={{ flex: "2" }}>
        <div className="dash-card-header">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: "var(--blue-bg)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <TrendingUp size={16} color="var(--blue)" />
            </div>
            <div>
              <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14, letterSpacing: "-0.01em" }}>
                Динамика жалоб
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>
                По категориям за последние 7 дней
              </p>
            </div>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {areaSeries.map(({ name, color }) => (
              <span key={name} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--text-muted)" }}>
                <span style={{ width: 8, height: 8, borderRadius: 3, background: color, display: "inline-block", opacity: 0.85 }} />
                {name}
              </span>
            ))}
          </div>
        </div>
        <div className="dash-card-body">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={weeklyData} margin={{ top: 4, right: 4, left: -24, bottom: 0 }}>
              <defs>
                {areaSeries.map(({ key, color }) => (
                  <linearGradient key={key} id={`ag-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={color} stopOpacity={0.18} />
                    <stop offset="100%" stopColor={color} stopOpacity={0} />
                  </linearGradient>
                ))}
              </defs>
              <XAxis dataKey="day" stroke="transparent"
                tick={{ fill: "#9ca3af", fontSize: 11, fontFamily: "Inter" }}
                axisLine={false} tickLine={false} />
              <YAxis stroke="transparent"
                tick={{ fill: "#9ca3af", fontSize: 11, fontFamily: "Inter" }}
                axisLine={false} tickLine={false} />
              <Tooltip content={<AreaTooltip />} cursor={{ stroke: "var(--border)", strokeWidth: 1 }} />
              {areaSeries.map(({ key, name, color }) => (
                <Area key={key} type="monotone" dataKey={key} name={name}
                  stroke={color} strokeWidth={2} fill={`url(#ag-${key})`}
                  dot={false} activeDot={{ r: 4, fill: color, stroke: "var(--bg-card)", strokeWidth: 2 }} />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Donut Chart */}
      {!compact && (
        <div className="dash-card card-hover" style={{ flex: "1" }}>
          <div className="dash-card-header">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "var(--purple-bg)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <PieIcon size={16} color="var(--purple)" />
              </div>
              <div>
                <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>
                  По категориям
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>
                  Распределение {total} жалоб
                </p>
              </div>
            </div>
          </div>
          <div className="dash-card-body" style={{ paddingTop: 8 }}>
            <div style={{ position: "relative", height: 160 }}>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={donutData} cx="50%" cy="50%"
                    innerRadius={48} outerRadius={72} paddingAngle={2} dataKey="value" stroke="none">
                    {donutData.map((entry, i) => (
                      <Cell key={entry.name} fill={donutColors[i % donutColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<DonutTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{
                position: "absolute", inset: 0,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                pointerEvents: "none",
              }}>
                <span style={{ fontSize: 28, fontWeight: 800, color: "var(--donut-number)", lineHeight: 1, letterSpacing: "-0.03em" }}>{total}</span>
                <span style={{ fontSize: 11, color: "var(--donut-label)", marginTop: 3 }}>жалоб</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 16 }}>
              {donutData.map((entry, i) => {
                const pct = Math.round((entry.value / total) * 100);
                return (
                  <div key={entry.name} style={{
                    display: "flex", alignItems: "center", justifyContent: "space-between",
                    padding: "6px 10px", borderRadius: 8,
                    background: "var(--donut-item-bg)",
                    transition: "background 0.15s",
                    cursor: "default",
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--donut-item-hover)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "var(--donut-item-bg)"}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "var(--text-secondary)" }}>
                      <span style={{
                        width: 8, height: 8, borderRadius: "50%",
                        background: donutColors[i % donutColors.length], display: "inline-block", flexShrink: 0,
                      }} />
                      {entry.name}
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 12, color: "var(--donut-value)" }}>{entry.value}</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "var(--donut-pct)", minWidth: 32, textAlign: "right" }}>
                        {pct}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
