// KpiCard — theme-aware premium dashboard card
import { useState, useEffect } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

function useCountUp(target, duration = 900) {
  const num = typeof target === "number" ? target : parseInt(target);
  const isNum = !isNaN(num) && typeof target !== "string";
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isNum) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const pct = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - pct, 3);
      setCount(Math.floor(ease * num));
      if (pct < 1) requestAnimationFrame(step);
      else setCount(num);
    };
    requestAnimationFrame(step);
  }, [num, duration, isNum]);
  return isNum ? count : target;
}

const sparklinePaths = {
  red:    "M0,28 C10,28 12,20 20,18 C28,16 30,24 40,22 C50,20 52,10 62,8 C72,6 74,14 84,12 C94,10 96,4 106,2",
  yellow: "M0,20 C10,22 12,18 22,16 C32,14 34,20 44,18 C54,16 56,22 66,18 C76,14 78,10 88,12 C98,14 100,8 110,6",
  green:  "M0,26 C10,24 12,28 22,22 C32,16 34,20 44,16 C54,12 56,16 66,12 C76,8 78,12 88,8 C98,4 100,8 110,4",
  blue:   "M0,22 C10,20 12,24 22,20 C32,16 34,18 44,14 C54,10 56,14 66,10 C76,6 78,10 88,8 C98,6 100,4 110,2",
};

const statusConfig = {
  red: {
    borderColor:  "var(--red)",
    sparkColor:   "#ef4444",
    iconBg:       "var(--red-bg)",
    iconColor:    "var(--red)",
    badgeBg:      "var(--red-bg)",
    badgeColor:   "var(--red)",
    badgeBorder:  "var(--red-border)",
    badgeLabel:   "КРИТИЧНО",
    gradient:     "var(--card-accent-red)",
  },
  yellow: {
    borderColor:  "var(--yellow)",
    sparkColor:   "#f59e0b",
    iconBg:       "var(--yellow-bg)",
    iconColor:    "var(--yellow)",
    badgeBg:      "var(--yellow-bg)",
    badgeColor:   "var(--yellow)",
    badgeBorder:  "var(--yellow-border)",
    badgeLabel:   "ВНИМАНИЕ",
    gradient:     "var(--card-accent-yellow)",
  },
  green: {
    borderColor:  "var(--green)",
    sparkColor:   "#10b981",
    iconBg:       "var(--green-bg)",
    iconColor:    "var(--green)",
    badgeBg:      "var(--green-bg)",
    badgeColor:   "var(--green)",
    badgeBorder:  "var(--green-border)",
    badgeLabel:   "НОРМА",
    gradient:     "var(--card-accent-green)",
  },
  blue: {
    borderColor:  "var(--blue)",
    sparkColor:   "#3b82f6",
    iconBg:       "var(--blue-bg)",
    iconColor:    "var(--blue)",
    badgeBg:      "var(--blue-bg)",
    badgeColor:   "var(--blue)",
    badgeBorder:  "var(--blue-border)",
    badgeLabel:   "МОНИТОРИНГ",
    gradient:     "var(--card-accent-blue)",
  },
};

export default function KpiCard({ title, value, subtitle, unit, trendValue, trendLabel, status, icon: Icon }) {
  const cfg = statusConfig[status] || statusConfig.blue;
  const path = sparklinePaths[status] || sparklinePaths.blue;
  const isNegativeTrend = trendValue && trendValue.startsWith("-");
  const trendIsGood = status === "green" ? !isNegativeTrend : isNegativeTrend;
  const displayValue = useCountUp(value);

  return (
    <div
      className="card-hover"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border-medium)",
        borderTop: `3px solid ${cfg.borderColor}`,
        borderRadius: 12,
        padding: "20px 22px",
        minHeight: 148,
        display: "flex",
        flexDirection: "column",
        gap: 0,
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition: "border-color 0.2s, box-shadow 0.2s",
      }}
    >

      {/* Subtle corner glow */}
      <div style={{ position: "absolute", top: 0, right: 0, width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, ${cfg.sparkColor}0a 0%, transparent 70%)`, pointerEvents: "none" }} />

      {/* Top row */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {Icon && (
            <div style={{
              width: 38, height: 38, borderRadius: 10,
              background: cfg.iconBg,
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0,
            }}>
              <Icon size={17} color={cfg.iconColor} />
            </div>
          )}
          <p style={{ color: "var(--kpi-label)", fontSize: 13, fontWeight: 500, lineHeight: 1.3 }}>
            {title}
          </p>
        </div>
        <span style={{
          fontSize: 10, fontWeight: 700, padding: "3px 8px", borderRadius: 999,
          background: cfg.badgeBg, color: cfg.badgeColor,
          border: `1px solid ${cfg.badgeBorder}`,
          letterSpacing: "0.05em", flexShrink: 0,
        }}>
          {cfg.badgeLabel}
        </span>
      </div>

      {/* Giant number */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 4, marginBottom: 4, position: "relative" }}>
        <span style={{ fontSize: 46, fontWeight: 800, lineHeight: 1, color: "var(--kpi-number)", letterSpacing: "-0.03em", fontFamily: "'JetBrains Mono','Fira Code','Roboto Mono',ui-monospace,monospace", fontVariantNumeric: "tabular-nums" }}>
          {displayValue}
        </span>
        {unit && (
          <span style={{ fontSize: 16, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 8 }}>
            {unit}
          </span>
        )}
      </div>

      {subtitle && (
        <p style={{ color: cfg.badgeColor, fontSize: 12, fontWeight: 500, marginBottom: 14, opacity: 0.85, position: "relative" }}>
          {subtitle}
        </p>
      )}

      {/* Bottom: trend + sparkline */}
      <div style={{
        display: "flex", alignItems: "flex-end", justifyContent: "space-between",
        marginTop: "auto", paddingTop: subtitle ? 0 : 12, position: "relative",
      }}>
        {trendValue && (
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 3,
              fontSize: 12, fontWeight: 600, padding: "2px 8px", borderRadius: 6,
              background: trendIsGood ? "var(--green-bg)" : "var(--red-bg)",
              color: trendIsGood ? "var(--green)" : "var(--red)",
            }}>
              {isNegativeTrend ? <TrendingDown size={12} /> : <TrendingUp size={12} />}
              {trendValue}
            </span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>
              {trendLabel || "vs прошлая неделя"}
            </span>
          </div>
        )}

        <svg width="80" height="28" viewBox="0 0 110 36" fill="none" style={{ flexShrink: 0, opacity: 0.6 }}>
          <defs>
            <linearGradient id={`sf-${status}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={cfg.sparkColor} stopOpacity="0.25" />
              <stop offset="100%" stopColor={cfg.sparkColor} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} L110,36 L0,36 Z`} fill={`url(#sf-${status})`} />
          <path d={path} stroke={cfg.sparkColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
    </div>
  );
}
