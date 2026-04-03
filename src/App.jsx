import { useState, useEffect } from "react";
import KpiCard from "./components/KpiCard";
import ComplaintsChart from "./components/ComplaintsChart";
import DistrictsTable from "./components/DistrictsTable";
import CityMap from "./components/CityMap";
import AiReport from "./components/AiReport";
import { complaints, districts } from "./data/complaints";
import {
  LayoutDashboard, Map, MessageSquare,
  AlertTriangle, BarChart2, ArrowUpDown,
  Clock, CheckCircle, Activity, Bell, Search,
  ChevronRight, TrendingUp, TrendingDown, Zap, Shield,
  Users, Building2, Sun, Moon, Phone, Mail, Eye,
  ShieldCheck, ShieldAlert, Lightbulb, Lock, Camera, Siren,
  UserCheck, UserX, Megaphone, Star, Hash, Percent,
  ArrowRight, MapPin, Filter, EyeOff, LogOut,
  SendHorizontal, Bot, User, Radio,
} from "lucide-react";

// ── Login Page ────────────────────────────────────────────────────────────────
function LoginPage({ onLogin }) {
  const [login,    setLogin]    = useState("");
  const [password, setPassword] = useState("");
  const [showPwd,  setShowPwd]  = useState(false);
  const [error,    setError]    = useState("");
  const [loading,  setLoading]  = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (login === "admin" && password === "aqyl2026") {
      setLoading(true);
      setTimeout(() => onLogin(), 800);
    } else {
      setError("Неверный логин или пароль");
    }
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "var(--bg-main)",
      backgroundImage: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.12) 0%, transparent 70%)",
    }}>
      <div style={{ width: "100%", maxWidth: 400, padding: "0 24px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            width: 56, height: 56, borderRadius: "50%",
            background: "linear-gradient(135deg, #3b82f6, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            margin: "0 auto 16px", boxShadow: "0 8px 32px rgba(99,102,241,0.35)",
          }}>
            <BarChart2 size={24} color="#fff" />
          </div>
          <div style={{ color: "var(--text-primary)", fontWeight: 800, fontSize: 22, letterSpacing: "-0.03em" }}>AqylCity</div>
          <div style={{ color: "var(--text-muted)", fontSize: 13, marginTop: 4 }}>Платформа управления городом · Алматы</div>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--bg-card)", border: "1px solid var(--border-medium)",
          borderRadius: 18, padding: "32px 28px",
          boxShadow: "0 16px 48px rgba(0,0,0,0.18)",
        }}>
          <h2 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 18, marginBottom: 6 }}>Вход в систему</h2>
          <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 28 }}>Введите ваши учётные данные</p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {/* Login field */}
            <div>
              <label style={{ color: "var(--text-secondary)", fontSize: 12, fontWeight: 600, display: "block", marginBottom: 6 }}>Логин</label>
              <input
                type="text" value={login} onChange={e => { setLogin(e.target.value); setError(""); }}
                placeholder="Введите логин" autoComplete="username" autoFocus
                style={{
                  width: "100%", padding: "11px 14px", borderRadius: 10,
                  border: `1px solid ${error ? "var(--red)" : "var(--border-medium)"}`,
                  background: "var(--bg-elevated)", color: "var(--text-primary)",
                  fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none",
                  boxSizing: "border-box", transition: "border-color 0.15s",
                }}
                onFocus={e => e.target.style.borderColor = "var(--blue)"}
                onBlur={e => e.target.style.borderColor = error ? "var(--red)" : "var(--border-medium)"}
              />
            </div>

            {/* Password field */}
            <div>
              <label style={{ color: "var(--text-secondary)", fontSize: 12, fontWeight: 600, display: "block", marginBottom: 6 }}>Пароль</label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPwd ? "text" : "password"} value={password}
                  onChange={e => { setPassword(e.target.value); setError(""); }}
                  placeholder="Введите пароль" autoComplete="current-password"
                  style={{
                    width: "100%", padding: "11px 44px 11px 14px", borderRadius: 10,
                    border: `1px solid ${error ? "var(--red)" : "var(--border-medium)"}`,
                    background: "var(--bg-elevated)", color: "var(--text-primary)",
                    fontSize: 14, fontFamily: "Inter, sans-serif", outline: "none",
                    boxSizing: "border-box", transition: "border-color 0.15s",
                  }}
                  onFocus={e => e.target.style.borderColor = "var(--blue)"}
                  onBlur={e => e.target.style.borderColor = error ? "var(--red)" : "var(--border-medium)"}
                />
                <button type="button" onClick={() => setShowPwd(v => !v)} style={{
                  position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)",
                  background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)", padding: 0,
                }}>
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 12px", borderRadius: 8, background: "var(--red-bg)", border: "1px solid var(--red-border)" }}>
                <AlertTriangle size={14} color="var(--red)" />
                <span style={{ color: "var(--red)", fontSize: 13 }}>{error}</span>
              </div>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading} style={{
              marginTop: 4, padding: "13px", borderRadius: 10, border: "none",
              background: loading ? "var(--border)" : "linear-gradient(135deg, #3b82f6, #6366f1)",
              color: "#fff", fontSize: 14, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "Inter, sans-serif", transition: "opacity 0.15s",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}>
              {loading ? (
                <>
                  <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "#fff", borderRadius: "50%", display: "inline-block", animation: "spin 0.7s linear infinite" }} />
                  Вход...
                </>
              ) : "Войти"}
            </button>
          </form>
        </div>

        <p style={{ textAlign: "center", color: "var(--text-muted)", fontSize: 11, marginTop: 20 }}>
          AqylCity · Акимат г. Алматы · 2026
        </p>
      </div>
    </div>
  );
}

function getStats() {
  const total    = complaints.length;
  const overdue  = complaints.filter((c) => c.status === "просрочена").length;
  const high     = complaints.filter((c) => c.priority === "высокий").length;
  const resolved = complaints.filter((c) => c.status === "решена").length;
  const inWork   = complaints.filter((c) => c.status === "в работе").length;
  return { total, overdue, high, resolved, inWork };
}

const statusStyle = {
  просрочена: { bg: "var(--red-bg)",    color: "var(--red)",    border: "var(--red-border)"    },
  "в работе": { bg: "var(--yellow-bg)", color: "var(--yellow)", border: "var(--yellow-border)" },
  открыта:    { bg: "var(--blue-bg)",   color: "var(--blue)",   border: "var(--blue-border)"   },
  решена:     { bg: "var(--green-bg)",  color: "var(--green)",  border: "var(--green-border)"  },
};

// All sidebar navigation items — main + tools
const allNavItems = [
  // Main section (0-2)
  { label: "Обзор",         icon: LayoutDashboard, section: "main" },
  { label: "Карта",         icon: Map,             section: "main" },
  { label: "Жалобы",        icon: MessageSquare,   section: "main" },
  // Tools section (3-5)
  { label: "Жители",        icon: Users,           section: "tools" },
  { label: "Районы",        icon: Building2,       section: "tools" },
  { label: "Безопасность",  icon: Shield,          section: "tools" },
];

function SectionTitle({ title, subtitle }) {
  return (
    <div className="section-header" style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
      <div>
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}

// ═══════ Helper: Mini stat card ═══════
function MiniStat({ icon: Icon, iconColor, iconBg, label, value, sub }) {
  return (
    <div className="quick-stat-card">
      <div className="quick-stat-icon" style={{ background: iconBg }}>
        <Icon size={20} color={iconColor} />
      </div>
      <div>
        <div style={{ color: "var(--text-secondary)", fontSize: 12, fontWeight: 500, marginBottom: 2 }}>{label}</div>
        <div style={{ color: "var(--text-primary)", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>{value}</div>
        {sub && <div style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 1 }}>{sub}</div>}
      </div>
    </div>
  );
}

// ═══════ Helper: InfoRow inside cards ═══════
function InfoRow({ icon: Icon, iconColor, label, value, extra }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "12px 16px", borderRadius: 10, background: "var(--donut-item-bg)",
      transition: "background 0.15s",
    }}
      onMouseEnter={(e) => e.currentTarget.style.background = "var(--donut-item-hover)"}
      onMouseLeave={(e) => e.currentTarget.style.background = "var(--donut-item-bg)"}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8,
          background: `${iconColor}15`, display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <Icon size={15} color={iconColor} />
        </div>
        <div>
          <div style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 600 }}>{label}</div>
          {extra && <div style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 1 }}>{extra}</div>}
        </div>
      </div>
      <span style={{ color: "var(--text-primary)", fontSize: 16, fontWeight: 700 }}>{value}</span>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PAGES
// ═══════════════════════════════════════════════════════════════════════════════

const LIVE_POOL = complaints.filter(c => c.status !== "решена").slice(0, 60);

function PageOverview({ stats, onNavigate }) {
  const resolvedPct = Math.round((stats.resolved / stats.total) * 100);
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Доброе утро" : hour < 18 ? "Добрый день" : "Добрый вечер";
  const districtCount = {};
  complaints.forEach(c => { districtCount[c.district] = (districtCount[c.district] || 0) + 1; });
  const topDistrict = Object.entries(districtCount).sort((a,b) => b[1]-a[1])[0];
  const categoryCount = {};
  complaints.forEach(c => { categoryCount[c.category] = (categoryCount[c.category] || 0) + 1; });
  const topCategory = Object.entries(categoryCount).sort((a,b) => b[1]-a[1])[0];
  const overdueList = complaints.filter(c => c.status === "просрочена" && c.priority === "высокий").slice(0, 3);

  const [feed, setFeed] = useState(() => LIVE_POOL.slice(0, 5).map((c, i) => ({ ...c, _new: false, _ts: Date.now() - i * 45000 })));
  const feedIdxRef = useState(5)[0];
  const nextIdxRef = { current: 5 };

  useEffect(() => {
    const iv = setInterval(() => {
      const next = LIVE_POOL[nextIdxRef.current % LIVE_POOL.length];
      nextIdxRef.current += 1;
      setFeed(prev => [{ ...next, _new: true, _ts: Date.now() }, ...prev.slice(0, 6)]);
    }, 7000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>

      {/* Приветствие */}
      <div style={{
        background: "linear-gradient(135deg, var(--blue-bg), var(--bg-card))",
        border: "1px solid var(--blue-border)", borderRadius: 16, padding: "24px 28px",
        display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16,
      }}>
        <div>
          <h1 style={{ color: "var(--text-primary)", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>
            Панель управления городом
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 14, marginTop: 6, lineHeight: 1.6 }}>
            {now.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · Красный цвет означает что требуется ваше внимание
          </p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ textAlign: "center", padding: "14px 20px", borderRadius: 12, background: stats.overdue > 5 ? "var(--red-bg)" : "var(--green-bg)", border: `1px solid ${stats.overdue > 5 ? "var(--red-border)" : "var(--green-border)"}` }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: stats.overdue > 5 ? "var(--red)" : "var(--green)", lineHeight: 1 }}>{stats.overdue > 5 ? "⚠️" : "✅"}</div>
            <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 4, fontWeight: 500 }}>
              {stats.overdue > 5 ? "Требует внимания" : "Ситуация в норме"}
            </div>
          </div>
        </div>
      </div>

      {/* Что сейчас важно — 3 сигнала */}
      {overdueList.length > 0 && (
        <div style={{ background: "var(--red-bg)", border: "1px solid var(--red-border)", borderRadius: 14, padding: "16px 20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <AlertTriangle size={16} color="var(--red)" />
            <span style={{ color: "var(--red)", fontWeight: 700, fontSize: 14 }}>Срочно — требует вашего решения сегодня</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {overdueList.map(c => (
              <div key={c.id} onClick={() => onNavigate(2)} style={{
                display: "flex", alignItems: "center", gap: 12,
                background: "var(--bg-card)", borderRadius: 10, padding: "12px 16px",
                cursor: "pointer", border: "1px solid var(--border)", transition: "border-color 0.15s",
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = "var(--red-border)"}
                onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--red)", flexShrink: 0, display: "inline-block" }} />
                <span style={{ flex: 1, color: "var(--text-primary)", fontSize: 13 }}>{c.description}</span>
                <span style={{ color: "var(--text-muted)", fontSize: 12, whiteSpace: "nowrap" }}>{c.district}</span>
                <ArrowRight size={14} color="var(--text-muted)" />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4 главных числа */}
      <div>
        <p style={{ color: "var(--text-muted)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>
          Главные показатели за последние 7 дней
        </p>
        <div className="grid-4">
          <div className="fade-in-up stagger-1">
            <KpiCard title="Всего жалоб поступило" value={stats.total} trendValue="+12%" trendLabel="больше чем на прошлой неделе" status="yellow" icon={BarChart2} />
          </div>
          <div className="fade-in-up stagger-2">
            <KpiCard title="Требуют срочных мер" value={stats.high} trendValue="+3" trendLabel="новых сегодня" status="red" icon={AlertTriangle} />
          </div>
          <div className="fade-in-up stagger-3">
            <KpiCard title="Не отвечено вовремя" value={stats.overdue} trendValue="-1" trendLabel="меньше чем вчера" status="red" icon={Clock} />
          </div>
          <div className="fade-in-up stagger-4">
            <KpiCard title="Успешно решено" value={stats.resolved} trendValue={`${resolvedPct}%`} trendLabel="от всех жалоб" status="green" icon={CheckCircle} />
          </div>
        </div>
      </div>

      {/* Что происходит прямо сейчас */}
      <div>
        <p style={{ color: "var(--text-muted)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>
          Что происходит прямо сейчас
        </p>
        <div className="grid-3">
          <MiniStat icon={Clock} iconColor="#f59e0b" iconBg="#f59e0b15" label="В процессе решения" value={stats.inWork} sub="жалоб обрабатывается сейчас" />
          <MiniStat icon={MapPin} iconColor="#ef4444" iconBg="#ef444415" label="Самый проблемный район" value={topDistrict?.[0] || "—"} sub={`${topDistrict?.[1] || 0} обращений — больше всего`} />
          <MiniStat icon={Activity} iconColor="#ef4444" iconBg="#ef444415" label="Главная проблема города" value={topCategory?.[0] || "—"} sub={`${topCategory?.[1] || 0} жалоб по этой категории`} />
        </div>
      </div>

      {/* График */}
      <div>
        <p style={{ color: "var(--text-muted)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>
          Динамика жалоб по дням — растёт или снижается?
        </p>
        <ComplaintsChart compact />
      </div>

      {/* Live feed */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <span style={{ position: "relative", display: "flex", width: 8, height: 8 }}>
            <span className="live-ring" style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "var(--green)", opacity: 0.75 }} />
            <span style={{ position: "relative", width: 8, height: 8, borderRadius: "50%", background: "var(--green)", display: "inline-block" }} />
          </span>
          <p style={{ color: "var(--text-muted)", fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Живая лента — новые обращения
          </p>
        </div>
        <div className="dash-card" style={{ padding: 0, overflow: "hidden" }}>
          {feed.map((c, i) => {
            const pri = PRIORITY_CONFIG[c.priority] || PRIORITY_CONFIG["низкий"];
            const ago = Math.floor((Date.now() - c._ts) / 1000);
            const agoStr = ago < 60 ? `${ago}с назад` : ago < 3600 ? `${Math.floor(ago/60)}м назад` : `${Math.floor(ago/3600)}ч назад`;
            return (
              <div key={`${c.id}-${i}`} onClick={() => onNavigate(2)} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "12px 16px",
                borderBottom: i < feed.length - 1 ? "1px solid var(--border-subtle)" : "none",
                cursor: "pointer", transition: "background 0.15s",
                animation: c._new ? "slideInFeed 0.4s ease" : "none",
                background: c._new && i === 0 ? "var(--blue-bg)" : "transparent",
              }}
                onMouseEnter={e => e.currentTarget.style.background = "var(--row-hover)"}
                onMouseLeave={e => e.currentTarget.style.background = c._new && i === 0 ? "var(--blue-bg)" : "transparent"}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: pri.color, flexShrink: 0, display: "inline-block" }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ color: "var(--text-primary)", fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.description}</p>
                  <p style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 2 }}>{c.category} · {c.district}</p>
                </div>
                {c._new && i === 0 && <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 999, background: "var(--blue)", color: "#fff", whiteSpace: "nowrap", flexShrink: 0 }}>Новое</span>}
                <span style={{ color: "var(--text-muted)", fontSize: 11, whiteSpace: "nowrap", flexShrink: 0 }}>{agoStr}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PageMap() {
  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionTitle title="Карта жалоб" subtitle="Где находятся проблемы города прямо сейчас" />
      <div style={{ background: "var(--blue-bg)", border: "1px solid var(--blue-border)", borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
        <MapPin size={16} color="var(--blue)" style={{ flexShrink: 0 }} />
        <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.6 }}>
          <strong style={{ color: "var(--text-primary)" }}>Как читать карту:</strong> Красные точки — срочные проблемы, жёлтые — средние, зелёные — незначительные. Нажмите на точку чтобы увидеть подробности. Используйте фильтры выше карты чтобы смотреть только нужную категорию.
        </p>
      </div>
      <CityMap tall />
      <DistrictsTable />
    </div>
  );
}

// ── Complaint Detail Modal ────────────────────────────────────────────────────
const PRIORITY_CONFIG = {
  "высокий": { color: "var(--red)",    bg: "var(--red-bg)",    border: "var(--red-border)",    label: "Высокий" },
  "средний": { color: "var(--yellow)", bg: "var(--yellow-bg)", border: "var(--yellow-border)", label: "Средний" },
  "низкий":  { color: "var(--green)",  bg: "var(--green-bg)",  border: "var(--green-border)",  label: "Низкий"  },
};
const STATUS_STEPS = ["открыта", "в работе", "решена"];

function ComplaintModal({ complaint: c, onClose }) {
  if (!c) return null;
  const pri = PRIORITY_CONFIG[c.priority] || PRIORITY_CONFIG["низкий"];
  const stepIdx = STATUS_STEPS.indexOf(c.status === "просрочена" ? "открыта" : c.status);
  const isOverdue = c.status === "просрочена";

  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1100, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: 520, maxHeight: "90vh",
        background: "var(--bg-card)", border: "1px solid var(--border-medium)",
        borderRadius: 20, boxShadow: "0 32px 80px rgba(0,0,0,0.45)",
        overflow: "hidden", display: "flex", flexDirection: "column",
        animation: "fadeInScale 0.22s cubic-bezier(0.16,1,0.3,1)",
      }}>
        {/* Top bar */}
        <div style={{ height: 3, background: isOverdue ? "var(--red)" : `linear-gradient(90deg, ${pri.color}, #7c6ef7)` }} />
        {/* Header */}
        <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 12px", borderRadius: 999, background: pri.bg, color: pri.color, border: `1px solid ${pri.border}` }}>{pri.label} приоритет</span>
              {isOverdue && <span style={{ fontSize: 12, fontWeight: 700, padding: "3px 12px", borderRadius: 999, background: "var(--red-bg)", color: "var(--red)", border: "1px solid var(--red-border)" }}>Просрочена</span>}
              <span style={{ fontSize: 12, padding: "3px 12px", borderRadius: 999, background: "var(--badge-bg)", color: "var(--badge-text)", border: "1px solid var(--border)" }}>{c.category}</span>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: 11 }}>#{c.id} · {c.subcategory}</p>
          </div>
          <button onClick={onClose} style={{ width: 32, height: 32, borderRadius: 8, border: "1px solid var(--border)", background: "var(--badge-bg)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", flexShrink: 0 }}>✕</button>
        </div>

        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 20, overflowY: "auto", flex: 1 }}>
          {/* Description */}
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>Описание обращения</p>
            <p style={{ color: "var(--text-primary)", fontSize: 14, lineHeight: 1.7, background: "var(--bg-elevated)", padding: "14px 16px", borderRadius: 10, border: "1px solid var(--border)" }}>{c.description}</p>
          </div>

          {/* Meta grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Район",    value: c.district },
              { label: "Дата подачи", value: new Date(c.date).toLocaleDateString("ru-RU", { day: "2-digit", month: "long", year: "numeric" }) },
              { label: "Категория", value: c.category },
              { label: "Источник", value: c.source },
            ].map(({ label, value }) => (
              <div key={label} style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: "12px 14px", border: "1px solid var(--border)" }}>
                <p style={{ color: "var(--text-muted)", fontSize: 11, marginBottom: 4 }}>{label}</p>
                <p style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 600 }}>{value}</p>
              </div>
            ))}
          </div>

          {/* Status timeline */}
          <div>
            <p style={{ color: "var(--text-muted)", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Статус обращения</p>
            <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
              {STATUS_STEPS.map((step, i) => {
                const done = i <= stepIdx && !isOverdue;
                const isCurrent = i === stepIdx;
                const stepColor = done ? "var(--green)" : isOverdue && i === 0 ? "var(--red)" : "var(--border)";
                return (
                  <div key={step} style={{ display: "flex", alignItems: "center", flex: i < STATUS_STEPS.length - 1 ? 1 : "none" }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 28, height: 28, borderRadius: "50%", border: `2px solid ${stepColor}`, background: done || (isOverdue && i === 0) ? stepColor : "var(--bg-elevated)", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s" }}>
                        {(done || (isOverdue && i === 0)) ? <CheckCircle size={14} color="#fff" /> : <span style={{ width: 8, height: 8, borderRadius: "50%", background: isCurrent && !isOverdue ? "var(--blue)" : "var(--border)", display: "block" }} />}
                      </div>
                      <span style={{ fontSize: 10, color: done ? "var(--green)" : isOverdue && i === 0 ? "var(--red)" : "var(--text-muted)", fontWeight: isCurrent ? 700 : 400, whiteSpace: "nowrap" }}>{isOverdue && i === 0 ? "Просрочена" : step}</span>
                    </div>
                    {i < STATUS_STEPS.length - 1 && (
                      <div style={{ flex: 1, height: 2, background: i < stepIdx && !isOverdue ? "var(--green)" : "var(--border)", margin: "0 4px", marginBottom: 22 }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      </div>
    </>
  );
}

const SOURCE_ICONS = {
  "Мобильное приложение": { icon: Phone,     color: "#3b82f6" },
  "e-Otinish":            { icon: Megaphone, color: "#8b5cf6" },
  "Телефон 109":          { icon: Phone,     color: "#f59e0b" },
  "Email":                { icon: Mail,      color: "#10b981" },
};

function PageComplaints() {
  const [catFilter, setCatFilter] = useState("Все");
  const [srcFilter, setSrcFilter] = useState("Все");
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [selected, setSelected] = useState(null);
  

  const activeComplaints = complaints.filter((c) => c.status !== "решена");

  const catCounts = ["Все", "ЖКХ", "Дороги", "Мусор", "Безопасность"].map(cat => ({
    cat,
    count: cat === "Все" ? activeComplaints.length : activeComplaints.filter(c => c.category === cat).length,
  }));

  const filtered = activeComplaints
    .filter(c => catFilter === "Все" || c.category === catFilter)
    .filter(c => srcFilter === "Все" || c.source === srcFilter);

  function toggleSort(key) {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  }

  const sorted = sortKey ? [...filtered].sort((a, b) => {
    let va = a[sortKey], vb = b[sortKey];
    if (sortKey === "date") { va = new Date(va); vb = new Date(vb); }
    else { va = String(va).toLowerCase(); vb = String(vb).toLowerCase(); }
    if (va < vb) return sortDir === "asc" ? -1 : 1;
    if (va > vb) return sortDir === "asc" ? 1 : -1;
    return 0;
  }) : filtered;

  const SortTh = ({ label, field }) => {
    const active = sortKey === field;
    return (
      <th onClick={() => toggleSort(field)} style={{ cursor: "pointer", userSelect: "none" }}>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {label}
          <ArrowUpDown size={10} style={{ opacity: active ? 1 : 0.35, color: active ? "var(--blue)" : "inherit" }} />
        </span>
      </th>
    );
  };

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <ComplaintModal complaint={selected} onClose={() => setSelected(null)} />
      <SectionTitle title="Жалобы граждан" subtitle="Все обращения граждан из системы e-Otinish" />
      <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
        <MessageSquare size={16} color="var(--blue)" style={{ flexShrink: 0 }} />
        <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.6 }}>
          Это все жалобы которые поступили от жителей через e-Otinish. <strong style={{ color: "var(--red)" }}>Красный статус «просрочена»</strong> — значит жалоба не была обработана вовремя и требует срочного внимания.
        </p>
      </div>
      <ComplaintsChart />
      <div className="dash-card">
        <div className="dash-card-header" style={{ flexDirection: "column", alignItems: "stretch", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--blue-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <MessageSquare size={16} color="var(--blue)" />
              </div>
              <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 15 }}>Все активные жалобы</h3>
            </div>
            <span className="badge" style={{ background: "var(--blue-bg)", color: "var(--blue)", border: "1px solid var(--blue-border)" }}>
              {sorted.length} из {activeComplaints.length}
            </span>
          </div>
          {/* Category filter pills */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <Filter size={13} color="var(--text-muted)" style={{ flexShrink: 0 }} />
            {catCounts.map(({ cat, count }) => (
              <button key={cat} onClick={() => setCatFilter(cat)}
                className={`filter-pill${catFilter === cat ? " active" : ""}`}
                style={{ fontSize: 12, padding: "4px 14px" }}>
                {cat}
                <span style={{ marginLeft: 5, opacity: 0.7, fontSize: 11 }}>({count})</span>
              </button>
            ))}
          </div>

          {/* Source filter pills */}
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
            <Radio size={13} color="var(--text-muted)" style={{ flexShrink: 0 }} />
            {["Все", "Мобильное приложение", "e-Otinish", "Телефон 109", "Email"].map(src => {
              const cfg = SOURCE_ICONS[src];
              const SrcIcon = cfg?.icon;
              const srcCount = src === "Все" ? activeComplaints.length : activeComplaints.filter(c => c.source === src).length;
              return (
                <button key={src} onClick={() => setSrcFilter(src)}
                  className={`filter-pill${srcFilter === src ? " active" : ""}`}
                  style={{ fontSize: 12, padding: "4px 14px", display: "flex", alignItems: "center", gap: 5 }}>
                  {SrcIcon && <SrcIcon size={11} color={srcFilter === src ? "#fff" : cfg.color} />}
                  {src}
                  <span style={{ opacity: 0.7, fontSize: 11 }}>({srcCount})</span>
                </button>
              );
            })}
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <SortTh label="Категория" field="category" />
                <th>Описание</th>
                <SortTh label="Район" field="district" />
                <SortTh label="Источник" field="source" />
                <SortTh label="Приоритет" field="priority" />
                <SortTh label="Статус" field="status" />
                <SortTh label="Дата" field="date" />
              </tr>
            </thead>
            <tbody>
              {sorted.map((c, i) => {
                const ss = statusStyle[c.status] || statusStyle["открыта"];
                return (
                  <tr key={c.id} onClick={(e) => { setClickPos({ x: e.clientX, y: e.clientY }); setSelected(c); }} style={{ cursor: "pointer" }}>
                    <td style={{ color: "var(--text-muted)", fontSize: 12, fontWeight: 600 }}>{String(i + 1).padStart(2, "0")}</td>
                    <td><span style={{ fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 8, background: "var(--badge-bg)", color: "var(--badge-text)", whiteSpace: "nowrap" }}>{c.category}</span></td>
                    <td style={{ color: "var(--text-secondary)", maxWidth: 260 }}><span style={{ display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{c.description}</span></td>
                    <td style={{ color: "var(--text-secondary)", whiteSpace: "nowrap" }}>{c.district}</td>
                    <td>{(() => { const cfg = SOURCE_ICONS[c.source]; const SI = cfg?.icon; return <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 500, padding: "3px 9px", borderRadius: 8, whiteSpace: "nowrap", background: `${cfg?.color}15`, color: cfg?.color, border: `1px solid ${cfg?.color}30` }}>{SI && <SI size={11} />}{c.source}</span>; })()}</td>
                    <td><span style={{ fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 8, whiteSpace: "nowrap", background: c.priority === "высокий" ? "var(--red-bg)" : c.priority === "средний" ? "var(--yellow-bg)" : "var(--green-bg)", color: c.priority === "высокий" ? "var(--red)" : c.priority === "средний" ? "var(--yellow)" : "var(--green)" }}>{c.priority}</span></td>
                    <td><span className="badge" style={{ background: ss.bg, color: ss.color, border: `1px solid ${ss.border}` }}><span className="badge-dot" style={{ background: ss.color }} />{c.status}</span></td>
                    <td style={{ color: "var(--text-muted)", fontSize: 12, whiteSpace: "nowrap" }}>{new Date(c.date).toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PageReports() {
  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionTitle title="AI Отчёт" subtitle="Умный анализ ситуации — система сама читает данные и пишет что делать" />
      <div style={{ background: "var(--blue-bg)", border: "1px solid var(--blue-border)", borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
        <Zap size={16} color="var(--blue)" style={{ flexShrink: 0 }} />
        <p style={{ color: "var(--text-secondary)", fontSize: 13, lineHeight: 1.6 }}>
          AI автоматически изучает все жалобы города и готовит для вас краткий отчёт: <strong style={{ color: "var(--text-primary)" }}>что происходит</strong>, <strong style={{ color: "var(--text-primary)" }}>насколько серьёзно</strong> и <strong style={{ color: "var(--text-primary)" }}>что конкретно нужно сделать</strong>. Отчёт обновляется при каждом открытии страницы.
        </p>
      </div>
      <div className="dash-card" style={{ borderTop: "3px solid var(--blue)" }}>
        <div className="dash-card-body" style={{ padding: 28 }}><AiReport /></div>
      </div>
      <DistrictsTable />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// TOOLS PAGES
// ═══════════════════════════════════════════════════════════════════════════════

function PageResidents() {
  const total = complaints.length;
  const uniqueDistricts = [...new Set(complaints.map(c => c.district))].length;
  const avgPerDistrict = Math.round(total / uniqueDistricts);
  const activeAuthors = 18; // simulated
  const satisfactionPct = 62;

  // Channel distribution
  const channels = [
    { name: "Мобильное приложение", value: 42, icon: Phone, color: "#3b82f6" },
    { name: "Веб-портал e-Otinish",  value: 31, icon: Megaphone, color: "#8b5cf6" },
    { name: "Телефон 109",         value: 18, icon: Phone, color: "#f59e0b" },
    { name: "Email обращения",     value: 9,  icon: Mail, color: "#10b981" },
  ];

  // Activity by time
  const timeSlots = [
    { time: "08:00 – 12:00", complaints: 11, pct: 44 },
    { time: "12:00 – 17:00", complaints: 8,  pct: 32 },
    { time: "17:00 – 21:00", complaints: 4,  pct: 16 },
    { time: "21:00 – 08:00", complaints: 2,  pct: 8  },
  ];

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionTitle title="Жители" subtitle="Статистика обращений и профиль активности граждан" />

      {/* KPIs */}
      <div className="grid-4">
        <div className="fade-in-up stagger-1"><KpiCard title="Обращений" value={total} trendValue="+12%" trendLabel="за неделю" status="blue" icon={Megaphone} /></div>
        <div className="fade-in-up stagger-2"><KpiCard title="Активных жителей" value={activeAuthors} trendValue="+5" trendLabel="новых за неделю" status="green" icon={UserCheck} /></div>
        <div className="fade-in-up stagger-3"><KpiCard title="Среднее на район" value={avgPerDistrict} trendValue="+2" trendLabel="vs прошлая неделя" status="yellow" icon={Hash} /></div>
        <div className="fade-in-up stagger-4"><KpiCard title="Удовлетвор." value={`${satisfactionPct}%`} trendValue="-3%" trendLabel="vs прошлый месяц" status="yellow" icon={Star} /></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Channel distribution */}
        <div className="dash-card">
          <div className="dash-card-header">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--blue-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Megaphone size={16} color="var(--blue)" />
              </div>
              <div>
                <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>Каналы обращений</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>Откуда поступают жалобы</p>
              </div>
            </div>
          </div>
          <div className="dash-card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {channels.map(ch => (
              <div key={ch.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: `${ch.color}15`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <ch.icon size={14} color={ch.color} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 500 }}>{ch.name}</span>
                    <span style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 700 }}>{ch.value}%</span>
                  </div>
                  <div style={{ height: 5, borderRadius: 999, background: "var(--progress-bg)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${ch.value}%`, borderRadius: 999, background: ch.color, transition: "width 0.6s ease" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity by time */}
        <div className="dash-card">
          <div className="dash-card-header">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--purple-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Clock size={16} color="var(--purple)" />
              </div>
              <div>
                <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>Активность по времени</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>Когда жители подают жалобы</p>
              </div>
            </div>
          </div>
          <div className="dash-card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {timeSlots.map(slot => (
              <InfoRow key={slot.time} icon={Clock} iconColor="#8b5cf6" label={slot.time} value={`${slot.complaints} жалоб`} extra={`${slot.pct}% от дневного потока`} />
            ))}
          </div>
        </div>
      </div>

      {/* Demographics bar */}
      <div className="dash-card">
        <div className="dash-card-header">
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--green-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Users size={16} color="var(--green)" />
            </div>
            <div>
              <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>Профиль активных граждан</h3>
              <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>Ключевые характеристики обратившихся</p>
            </div>
          </div>
        </div>
        <div className="dash-card-body">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {[
              { label: "Повторные обращения", value: "32%", desc: "подавали ранее", icon: UserCheck, color: "#3b82f6" },
              { label: "Новые граждане", value: "68%", desc: "первое обращение", icon: UserX, color: "#10b981" },
              { label: "Ср. возраст", value: "34 года", desc: "медианный возраст", icon: Users, color: "#8b5cf6" },
              { label: "Отклик на решение", value: "41%", desc: "оставили отзыв", icon: Star, color: "#f59e0b" },
            ].map(item => (
              <div key={item.label} className="quick-stat-card" style={{ flexDirection: "column", alignItems: "flex-start", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${item.color}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <item.icon size={16} color={item.color} />
                </div>
                <div>
                  <div style={{ color: "var(--text-primary)", fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>{item.value}</div>
                  <div style={{ color: "var(--text-secondary)", fontSize: 12, fontWeight: 500, marginTop: 2 }}>{item.label}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 1 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PageDistricts() {
  const totalComplaints = complaints.length;
  const sorted = [...districts].sort((a, b) => b.total - a.total);
  const bestDistrict = [...districts].sort((a, b) => (a.high / a.total) - (b.high / b.total))[0];
  const worstDistrict = sorted[0];

  // Per-district detailed data
  const districtDetails = districts.map(d => {
    const dc = complaints.filter(c => c.district === d.name);
    const statuses = { просрочена: 0, "в работе": 0, открыта: 0, решена: 0 };
    dc.forEach(c => { if (statuses[c.status] !== undefined) statuses[c.status]++; });
    const categories = {};
    dc.forEach(c => { categories[c.category] = (categories[c.category] || 0) + 1; });
    const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];
    return { ...d, statuses, topCategory: topCategory ? topCategory[0] : "—", complaintsCount: dc.length };
  }).sort((a, b) => b.total - a.total);

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <SectionTitle title="Районы" subtitle="Детальная аналитика по каждому району г. Алматы" />

      {/* KPIs */}
      <div className="grid-4">
        <div className="fade-in-up stagger-1"><KpiCard title="Районов" value={districts.length} trendValue="5" trendLabel="мониторятся" status="blue" icon={Building2} /></div>
        <div className="fade-in-up stagger-2"><KpiCard title="Проблемный" value={worstDistrict.name.slice(0, 8)} unit="" trendValue={`${worstDistrict.total} жалоб`} trendLabel="лидер" status="red" icon={AlertTriangle} /></div>
        <div className="fade-in-up stagger-3"><KpiCard title="Лучший" value={bestDistrict.name.slice(0, 8)} unit="" trendValue={`${Math.round((bestDistrict.high / bestDistrict.total) * 100)}% крит.`} trendLabel="мин. критичных" status="green" icon={CheckCircle} /></div>
        <div className="fade-in-up stagger-4"><KpiCard title="Ср. жалоб" value={Math.round(totalComplaints / districts.length)} trendValue="+1" trendLabel="vs прошлая неделя" status="yellow" icon={Percent} /></div>
      </div>

      {/* District cards grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {districtDetails.map((d, i) => {
          const highRatio = d.total > 0 ? Math.round((d.high / d.total) * 100) : 0;
          const isWorst = i === 0;
          return (
            <div key={d.name} className="dash-card card-hover" style={{ borderTop: isWorst ? "3px solid var(--red)" : undefined }}>
              <div className="dash-card-header">
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: isWorst ? "var(--red-bg)" : "var(--blue-bg)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: isWorst ? "var(--red)" : "var(--blue)" }}>#{i + 1}</span>
                  </div>
                  <div>
                    <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 15 }}>{d.name}</h3>
                    <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 1 }}>Топ категория: {d.topCategory}</p>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ color: "var(--text-primary)", fontSize: 24, fontWeight: 800 }}>{d.total}</span>
                  <span style={{ color: "var(--text-muted)", fontSize: 12 }}>жалоб</span>
                </div>
              </div>
              <div className="dash-card-body">
                {/* Status breakdown */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8, marginBottom: 16 }}>
                  {[
                    { label: "Просрочена", count: d.statuses["просрочена"], color: "#ef4444" },
                    { label: "В работе",   count: d.statuses["в работе"],   color: "#f59e0b" },
                    { label: "Открыта",    count: d.statuses["открыта"],    color: "#3b82f6" },
                    { label: "Решена",     count: d.statuses["решена"],     color: "#10b981" },
                  ].map(s => (
                    <div key={s.label} style={{
                      textAlign: "center", padding: "10px 6px", borderRadius: 10,
                      background: `${s.color}08`, border: `1px solid ${s.color}18`,
                    }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: s.color, lineHeight: 1 }}>{s.count}</div>
                      <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 4 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
                {/* Critical ratio bar */}
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "var(--text-muted)", fontSize: 11, whiteSpace: "nowrap" }}>Критичность</span>
                  <div style={{ flex: 1, height: 6, borderRadius: 999, background: "var(--progress-bg)", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${highRatio}%`, borderRadius: 999, background: highRatio > 50 ? "#ef4444" : highRatio > 30 ? "#f59e0b" : "#10b981", transition: "width 0.5s ease" }} />
                  </div>
                  <span style={{ color: highRatio > 50 ? "var(--red)" : highRatio > 30 ? "var(--yellow)" : "var(--green)", fontSize: 13, fontWeight: 700, minWidth: 36, textAlign: "right" }}>{highRatio}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PageSecurity() {
  const [selected,       setSelected]       = useState(null);
  const [typeFilter,     setTypeFilter]      = useState("Все");
  const [priorityFilter, setPriorityFilter]  = useState("Все");
  const [statusFilter,   setStatusFilter]    = useState("Все");

  const securityComplaints = complaints.filter(c => c.category === "Безопасность");
  const allHighPriority = complaints.filter(c => c.priority === "высокий");
  const overdueHigh = complaints.filter(c => c.status === "просрочена" && c.priority === "высокий");

  // Security metrics
  const securityIndex = 72;
  const cameraCoverage = 64;
  const responseTime = "2.4ч";
  const incidentsToday = securityComplaints.filter(c => c.date === "2026-04-03").length;

  // Breakdown by subcategory
  const subCategories = {};
  securityComplaints.forEach(c => { subCategories[c.subcategory] = (subCategories[c.subcategory] || 0) + 1; });

  // Risk zones
  const riskZones = districts.map(d => {
    const dc = complaints.filter(c => c.district === d.name);
    const secCount = dc.filter(c => c.category === "Безопасность").length;
    const overdueCount = dc.filter(c => c.status === "просрочена").length;
    const riskScore = Math.min(100, Math.round((d.high / d.total) * 60 + (overdueCount / Math.max(d.total, 1)) * 40));
    return { name: d.name, secCount, overdueCount, riskScore, total: d.total };
  }).sort((a, b) => b.riskScore - a.riskScore);

  const getRiskColor = (s) => s > 60 ? "#ef4444" : s > 35 ? "#f59e0b" : "#10b981";
  const getRiskLabel = (s) => s > 60 ? "ВЫСОКИЙ" : s > 35 ? "СРЕДНИЙ" : "НИЗКИЙ";

  return (
    <div className="fade-in" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      <ComplaintModal complaint={selected} onClose={() => setSelected(null)} />
      <SectionTitle title="Безопасность" subtitle="Мониторинг безопасности и анализ рисков города" />

      {/* KPIs */}
      <div className="grid-4">
        <div className="fade-in-up stagger-1"><KpiCard title="Индекс безоп." value={securityIndex} unit="/100" trendValue="+4" trendLabel="за неделю" status="green" icon={ShieldCheck} /></div>
        <div className="fade-in-up stagger-2"><KpiCard title="Инцидентов" value={securityComplaints.length} trendValue={`${incidentsToday} сегодня`} trendLabel="" status="yellow" icon={ShieldAlert} /></div>
        <div className="fade-in-up stagger-3"><KpiCard title="Критич. просроч." value={overdueHigh.length} trendValue="-2" trendLabel="vs прошлая неделя" status="red" icon={Siren} /></div>
        <div className="fade-in-up stagger-4"><KpiCard title="Ср. ответ" value={responseTime} trendValue="-18мин" trendLabel="улучшение" status="green" icon={Clock} /></div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {/* Risk zones */}
        <div className="dash-card">
          <div className="dash-card-header">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--red-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ShieldAlert size={16} color="var(--red)" />
              </div>
              <div>
                <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>Зоны риска</h3>
                <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>Уровень угрозы по районам</p>
              </div>
            </div>
          </div>
          <div className="dash-card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {riskZones.map(zone => {
              const rColor = getRiskColor(zone.riskScore);
              return (
                <div key={zone.name} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 14px", borderRadius: 10,
                  background: "var(--donut-item-bg)", transition: "background 0.15s",
                }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "var(--donut-item-hover)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "var(--donut-item-bg)"}
                >
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: `${rColor}12`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <MapPin size={14} color={rColor} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <span style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 600 }}>{zone.name}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 7px", borderRadius: 999, background: `${rColor}12`, color: rColor, border: `1px solid ${rColor}30` }}>
                          {getRiskLabel(zone.riskScore)}
                        </span>
                        <span style={{ color: rColor, fontSize: 16, fontWeight: 800 }}>{zone.riskScore}</span>
                      </div>
                    </div>
                    <div style={{ height: 4, borderRadius: 999, background: "var(--progress-bg)", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${zone.riskScore}%`, borderRadius: 999, background: rColor, transition: "width 0.5s ease" }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Security measures & incidents */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Camera & lighting */}
          <div className="dash-card">
            <div className="dash-card-header">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--green-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Camera size={16} color="var(--green)" />
                </div>
                <div>
                  <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>Инфраструктура</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>Камеры и освещение</p>
                </div>
              </div>
            </div>
            <div className="dash-card-body" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <InfoRow icon={Camera} iconColor="#3b82f6" label="Покрытие камерами" value={`${cameraCoverage}%`} extra="256 из 400 зон" />
              <InfoRow icon={Lightbulb} iconColor="#f59e0b" label="Уличное освещение" value="78%" extra="исправно в городе" />
              <InfoRow icon={Lock} iconColor="#10b981" label="Безопасные маршруты" value="12" extra="активных маршрутов" />
            </div>
          </div>

          {/* Incident types */}
          <div className="dash-card">
            <div className="dash-card-header">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--yellow-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Eye size={16} color="var(--yellow)" />
                </div>
                <div>
                  <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>Типы инцидентов</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>Категории безопасности</p>
                </div>
              </div>
            </div>
            <div className="dash-card-body" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {Object.entries(subCategories).length > 0 ? Object.entries(subCategories).map(([name, count]) => (
                <InfoRow key={name} icon={ShieldAlert} iconColor="#f59e0b" label={name} value={count} extra={`${Math.round((count / securityComplaints.length) * 100)}% от инцидентов`} />
              )) : (
                <div style={{ padding: 20, textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>Нет данных по подкатегориям</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Security incidents table with filters */}
      {(() => {
        const filtered = securityComplaints
          .filter(c => typeFilter     === "Все" || c.subcategory === typeFilter)
          .filter(c => priorityFilter === "Все" || c.priority    === priorityFilter)
          .filter(c => statusFilter   === "Все" || c.status      === statusFilter);
        const types = ["Все", ...Object.keys(
          securityComplaints.reduce((a, c) => { a[c.subcategory] = 1; return a; }, {})
        ).sort()];

        return (
          <div className="dash-card">
            <div className="dash-card-header" style={{ flexDirection: "column", alignItems: "stretch", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--red-bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Siren size={16} color="var(--red)" />
                  </div>
                  <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>Инциденты безопасности</h3>
                </div>
                <span className="badge" style={{ background: "var(--red-bg)", color: "var(--red)", border: "1px solid var(--red-border)" }}>
                  {filtered.length} из {securityComplaints.length}
                </span>
              </div>

              {/* Type */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                <Filter size={12} color="var(--text-muted)" />
                <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, whiteSpace: "nowrap" }}>Тип:</span>
                {types.map(t => (
                  <button key={t} onClick={() => setTypeFilter(t)}
                    className={`filter-pill${typeFilter === t ? " active" : ""}`}
                    style={{ fontSize: 11, padding: "3px 12px" }}>{t}</button>
                ))}
              </div>

              {/* Priority + Status */}
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, whiteSpace: "nowrap" }}>Приоритет:</span>
                  {["Все", "высокий", "средний", "низкий"].map(p => {
                    const col = p === "высокий" ? "var(--red)" : p === "средний" ? "var(--yellow)" : p === "низкий" ? "var(--green)" : null;
                    const brd = p === "высокий" ? "var(--red-border)" : p === "средний" ? "var(--yellow-border)" : p === "низкий" ? "var(--green-border)" : null;
                    return (
                      <button key={p} onClick={() => setPriorityFilter(p)}
                        className={`filter-pill${priorityFilter === p ? " active" : ""}`}
                        style={{ fontSize: 11, padding: "3px 12px", ...(priorityFilter !== p && col ? { color: col, borderColor: brd } : {}) }}>
                        {p === "Все" ? "Все" : p.charAt(0).toUpperCase() + p.slice(1)}
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 11, color: "var(--text-muted)", fontWeight: 600, whiteSpace: "nowrap" }}>Статус:</span>
                  {["Все", "открыта", "в работе", "просрочена"].map(s => (
                    <button key={s} onClick={() => setStatusFilter(s)}
                      className={`filter-pill${statusFilter === s ? " active" : ""}`}
                      style={{ fontSize: 11, padding: "3px 12px" }}>
                      {s === "Все" ? "Все" : s.charAt(0).toUpperCase() + s.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ overflowX: "auto" }}>
              {filtered.length === 0 ? (
                <div style={{ padding: "40px 20px", textAlign: "center", color: "var(--text-muted)", fontSize: 13 }}>
                  Нет инцидентов по выбранным фильтрам
                </div>
              ) : (
                <table className="data-table">
                  <thead>
                    <tr>{["#","Тип","Описание","Район","Приоритет","Статус","Дата"].map(h => <th key={h}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {filtered.map((c, i) => {
                      const ss = statusStyle[c.status] || statusStyle["открыта"];
                      return (
                        <tr key={c.id} onClick={() => setSelected(c)} style={{ cursor: "pointer" }}>
                          <td style={{ color: "var(--text-muted)", fontSize: 12, fontWeight: 600 }}>{String(i + 1).padStart(2, "0")}</td>
                          <td><span style={{ fontSize: 12, fontWeight: 600, padding: "4px 10px", borderRadius: 8, background: "var(--badge-bg)", color: "var(--badge-text)", whiteSpace: "nowrap" }}>{c.subcategory}</span></td>
                          <td style={{ color: "var(--text-secondary)", maxWidth: 260 }}><span style={{ display: "-webkit-box", WebkitLineClamp: 1, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{c.description}</span></td>
                          <td style={{ color: "var(--text-secondary)", whiteSpace: "nowrap" }}>{c.district}</td>
                          <td><span style={{ fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 8, whiteSpace: "nowrap", background: c.priority === "высокий" ? "var(--red-bg)" : c.priority === "средний" ? "var(--yellow-bg)" : "var(--green-bg)", color: c.priority === "высокий" ? "var(--red)" : c.priority === "средний" ? "var(--yellow)" : "var(--green)" }}>{c.priority}</span></td>
                          <td><span className="badge" style={{ background: ss.bg, color: ss.color, border: `1px solid ${ss.border}` }}><span className="badge-dot" style={{ background: ss.color }} />{c.status}</span></td>
                          <td style={{ color: "var(--text-muted)", fontSize: 12, whiteSpace: "nowrap" }}>{new Date(c.date).toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric" })}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════════

// ── Search Modal ─────────────────────────────────────────────────────────────
function SearchModal({ onClose, onNavigate }) {
  const [query, setQuery] = useState("");

  const results = query.trim().length > 1
    ? complaints.filter((c) =>
        c.description.toLowerCase().includes(query.toLowerCase()) ||
        c.category.toLowerCase().includes(query.toLowerCase()) ||
        c.district.toLowerCase().includes(query.toLowerCase()) ||
        c.subcategory.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 8)
    : [];

  const priorityColors = { высокий: "var(--red)", средний: "var(--yellow)", низкий: "var(--green)" };

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "flex-start", justifyContent: "center",
      paddingTop: 80,
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "100%", maxWidth: 580,
        background: "var(--bg-card)", borderRadius: 16,
        border: "1px solid var(--border-medium)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.35)",
        overflow: "hidden",
      }}>
        {/* Input */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
          <Search size={18} color="var(--blue)" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по жалобам, районам, категориям..."
            style={{
              flex: 1, border: "none", outline: "none", background: "transparent",
              color: "var(--text-primary)", fontSize: 15, fontFamily: "Inter, sans-serif",
            }}
          />
          <kbd onClick={onClose} style={{
            padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600,
            background: "var(--badge-bg)", color: "var(--text-muted)",
            border: "1px solid var(--border)", cursor: "pointer",
          }}>ESC</kbd>
        </div>

        {/* Results */}
        {query.trim().length > 1 && (
          <div style={{ maxHeight: 380, overflowY: "auto" }}>
            {results.length === 0 ? (
              <div style={{ padding: "32px 20px", textAlign: "center", color: "var(--text-muted)", fontSize: 14 }}>
                Ничего не найдено по запросу «{query}»
              </div>
            ) : (
              <>
                <div style={{ padding: "8px 20px 4px", color: "var(--text-muted)", fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {results.length} результатов
                </div>
                {results.map((c) => (
                  <div key={c.id} onClick={() => { onNavigate(2); onClose(); }} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    padding: "12px 20px", cursor: "pointer", transition: "background 0.12s",
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--row-hover)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: priorityColors[c.priority], flexShrink: 0, display: "inline-block" }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.description}</div>
                      <div style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 2 }}>{c.category} · {c.district} · {c.date}</div>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 999, background: "var(--badge-bg)", color: "var(--text-secondary)", whiteSpace: "nowrap" }}>{c.status}</span>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {query.trim().length <= 1 && (
          <div style={{ padding: "20px", display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["ЖКХ", "Дороги", "Мусор", "Алмалинский", "просрочена", "Безопасность"].map((hint) => (
              <button key={hint} onClick={() => setQuery(hint)} style={{
                padding: "6px 12px", borderRadius: 8, border: "1px solid var(--border)",
                background: "var(--badge-bg)", color: "var(--text-secondary)",
                fontSize: 12, cursor: "pointer", fontFamily: "Inter, sans-serif",
              }}>{hint}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Notifications Dropdown ────────────────────────────────────────────────────
function NotifDropdown({ onClose, onNavigate }) {
  const critical = complaints
    .filter((c) => c.priority === "высокий" && c.status !== "решена")
    .sort((a, b) => (b.status === "просрочена") - (a.status === "просрочена"))
    .slice(0, 6);

  const statusColors = { просрочена: "var(--red)", "в работе": "var(--yellow)", открыта: "var(--blue)" };

  useEffect(() => {
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 999 }} />
      <div style={{
        position: "absolute", top: "calc(100% + 8px)", right: 0, zIndex: 1000,
        width: 360, background: "var(--bg-card)",
        border: "1px solid var(--border-medium)", borderRadius: 14,
        boxShadow: "0 16px 48px rgba(0,0,0,0.25)", overflow: "hidden",
      }}>
        <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Bell size={15} color="var(--text-primary)" />
            <span style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 14 }}>Уведомления</span>
          </div>
          <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 999, background: "var(--red-bg)", color: "var(--red)", border: "1px solid var(--red-border)" }}>
            {critical.length} критичных
          </span>
        </div>

        <div style={{ maxHeight: 340, overflowY: "auto" }}>
          {critical.map((c) => {
            const sc = statusColors[c.status] || "var(--blue)";
            return (
              <div key={c.id} onClick={() => { onNavigate(2); onClose(); }} style={{
                display: "flex", gap: 12, padding: "12px 18px",
                borderBottom: "1px solid var(--border-subtle)",
                cursor: "pointer", transition: "background 0.12s",
              }}
                onMouseEnter={(e) => e.currentTarget.style.background = "var(--row-hover)"}
                onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
              >
                <div style={{ width: 36, height: 36, borderRadius: 10, background: "var(--red-bg)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <AlertTriangle size={15} color="var(--red)" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.description}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                    <span style={{ fontSize: 10, fontWeight: 600, padding: "1px 7px", borderRadius: 999, background: `${sc}15`, color: sc, border: `1px solid ${sc}30` }}>{c.status}</span>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.district} · {c.date}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ padding: "12px 18px", borderTop: "1px solid var(--border)" }}>
          <button onClick={() => { onNavigate(2); onClose(); }} style={{
            width: "100%", padding: "9px", borderRadius: 10, border: "1px solid var(--border)",
            background: "var(--badge-bg)", color: "var(--blue)",
            fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "Inter, sans-serif",
          }}>
            Смотреть все жалобы →
          </button>
        </div>
      </div>
    </>
  );
}

// ── AQYL Chat Modal ───────────────────────────────────────────────────────────
const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

function buildChatContext() {
  const total    = complaints.length;
  const high     = complaints.filter(c => c.priority === "высокий").length;
  const overdue  = complaints.filter(c => c.status === "просрочена").length;
  const byDist   = {};
  complaints.forEach(c => { byDist[c.district] = (byDist[c.district] || 0) + 1; });
  const topDist  = Object.entries(byDist).sort((a,b) => b[1]-a[1]).slice(0,3).map(([d,n]) => `${d}(${n})`).join(", ");
  const byCat    = {};
  complaints.forEach(c => { byCat[c.category] = (byCat[c.category] || 0) + 1; });
  return `Ты AQYL — AI-аналитик системы AqylCity для акимата г. Алматы. Отвечай кратко, по делу, на русском.
Данные города сегодня: всего жалоб ${total}, критичных ${high}, просрочено ${overdue}.
Топ-3 района по жалобам: ${topDist}.
По категориям: ${Object.entries(byCat).map(([k,v])=>`${k}—${v}`).join(", ")}.
Отвечай как профессиональный городской аналитик. Не более 3-4 предложений если не просят подробнее.`;
}

function AqylModal({ onClose }) {
  const [tab, setTab]         = useState("chat");
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Здравствуйте! Я AQYL — ваш AI-аналитик. Спросите меня о ситуации в городе, по районам или категориям жалоб." }
  ]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef             = useState(null)[0];
  const endRef                = { current: null };

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const h = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const newMessages = [...messages, { role: "user", text }];
    setMessages(newMessages);
    setLoading(true);
    try {
      const history = newMessages.map(m => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.text }));
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-haiku-4-5-20251001",
          max_tokens: 400,
          system: buildChatContext(),
          messages: history,
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      setMessages(prev => [...prev, { role: "assistant", text: data.content[0].text }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "assistant", text: `Ошибка: ${e.message}` }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div onClick={onClose} style={{ position: "fixed", inset: 0, zIndex: 1000, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }} />
      <div style={{
        position: "fixed", bottom: 100, right: 28, zIndex: 1001,
        width: "min(520px, calc(100vw - 56px)", maxHeight: "75vh",
        background: "var(--bg-card)", border: "1px solid var(--border-medium)",
        borderRadius: 20, boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
        display: "flex", flexDirection: "column", overflow: "hidden",
      }}>
        {/* Header */}
        <div style={{ padding: "14px 18px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", background: "linear-gradient(135deg, #3b82f610, #6366f110)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 38, height: 38, borderRadius: "50%", background: "linear-gradient(135deg, #3b82f6, #6366f1)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 10px rgba(99,102,241,0.4)" }}>
              <Zap size={16} color="#fff" />
            </div>
            <div>
              <div style={{ color: "var(--text-primary)", fontWeight: 800, fontSize: 14 }}>AQYL</div>
              <div style={{ color: "var(--text-muted)", fontSize: 10, marginTop: 1 }}>AI-аналитик · AqylCity</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {/* Tabs */}
            <div style={{ display: "flex", background: "var(--bg-elevated)", borderRadius: 8, padding: 3, border: "1px solid var(--border)", gap: 2 }}>
              {[["chat", "Чат"], ["report", "Отчёт"]].map(([key, label]) => (
                <button key={key} onClick={() => setTab(key)} style={{
                  padding: "5px 14px", borderRadius: 6, border: "none", cursor: "pointer",
                  background: tab === key ? "linear-gradient(135deg, #3b82f6, #6366f1)" : "transparent",
                  color: tab === key ? "#fff" : "var(--text-muted)",
                  fontSize: 12, fontWeight: 600, fontFamily: "Inter, sans-serif", transition: "all 0.15s",
                }}>{label}</button>
              ))}
            </div>
            <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, border: "1px solid var(--border)", background: "var(--badge-bg)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: 14 }}>✕</button>
          </div>
        </div>

        {/* Body */}
        {tab === "report" ? (
          <div style={{ overflowY: "auto", padding: 20, flex: 1 }}>
            <AiReport />
          </div>
        ) : (
          <>
            {/* Messages */}
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
              {messages.map((m, i) => (
                <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", flexDirection: m.role === "user" ? "row-reverse" : "row" }}>
                  <div style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: m.role === "assistant" ? "linear-gradient(135deg,#3b82f6,#6366f1)" : "var(--bg-elevated)", border: "1px solid var(--border)" }}>
                    {m.role === "assistant" ? <Bot size={14} color="#fff" /> : <User size={14} color="var(--text-muted)" />}
                  </div>
                  <div style={{
                    maxWidth: "80%", padding: "10px 14px", borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                    background: m.role === "user" ? "linear-gradient(135deg,#3b82f6,#6366f1)" : "var(--bg-elevated)",
                    border: m.role === "user" ? "none" : "1px solid var(--border)",
                    color: m.role === "user" ? "#fff" : "var(--text-primary)",
                    fontSize: 13, lineHeight: 1.6,
                  }}>
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}>
                    <Bot size={14} color="#fff" />
                  </div>
                  <div style={{ padding: "12px 16px", borderRadius: "14px 14px 14px 4px", background: "var(--bg-elevated)", border: "1px solid var(--border)", display: "flex", gap: 5, alignItems: "center" }}>
                    {[0, 0.15, 0.3].map((d, i) => (
                      <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--blue)", display: "inline-block", animation: `bounce 0.9s ${d}s infinite` }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={r => endRef.current = r} />
            </div>

            {/* Suggestions */}
            <div style={{ padding: "0 18px 10px", display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["Что срочно?", "Топ-3 района", "Проблемы ЖКХ", "Сколько просрочено?"].map(hint => (
                <button key={hint} onClick={() => { setInput(hint); }} style={{ padding: "4px 12px", borderRadius: 999, border: "1px solid var(--border)", background: "var(--badge-bg)", color: "var(--text-secondary)", fontSize: 11, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>{hint}</button>
              ))}
            </div>

            {/* Input */}
            <div style={{ padding: "10px 18px 16px", borderTop: "1px solid var(--border)", display: "flex", gap: 8 }}>
              <input
                value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder="Спросите AQYL о городе..."
                style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: "1px solid var(--border-medium)", background: "var(--bg-elevated)", color: "var(--text-primary)", fontSize: 13, fontFamily: "Inter, sans-serif", outline: "none" }}
                onFocus={e => e.target.style.borderColor = "var(--blue)"}
                onBlur={e => e.target.style.borderColor = "var(--border-medium)"}
              />
              <button onClick={sendMessage} disabled={loading || !input.trim()} style={{ width: 42, height: 42, borderRadius: 10, border: "none", background: loading || !input.trim() ? "var(--border)" : "linear-gradient(135deg,#3b82f6,#6366f1)", cursor: loading || !input.trim() ? "not-allowed" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.15s" }}>
                <SendHorizontal size={16} color="#fff" />
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

// ── Onboarding Modal ──────────────────────────────────────────────────────────
const ONBOARDING_STEPS = [
  { icon: LayoutDashboard, color: "#3b82f6", title: "Обзор города", desc: "Главная страница показывает все ключевые показатели: сколько жалоб поступило, что критично и что решено." },
  { icon: Map,             color: "#8b5cf6", title: "Карта жалоб",  desc: "Интерактивная карта Алматы — каждая точка это реальное обращение. Красные — срочные, нажмите чтобы увидеть детали." },
  { icon: Zap,             color: "#6366f1", title: "AQYL — ваш AI", desc: "Нажмите синюю кнопку AQYL внизу справа. AI прочитает все данные города и скажет что нужно сделать сегодня." },
];

function OnboardingModal({ onClose }) {
  const [step, setStep] = useState(0);
  const current = ONBOARDING_STEPS[step];
  const Icon = current.icon;
  const isLast = step === ONBOARDING_STEPS.length - 1;

  function finish() {
    localStorage.setItem("aqyl-onboarded", "1");
    onClose();
  }

  return (
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 1200, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }} />
      <div style={{
        position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        zIndex: 1201, width: "min(440px, 92vw)",
        background: "var(--bg-card)", border: "1px solid var(--border-medium)",
        borderRadius: 24, boxShadow: "0 32px 80px rgba(0,0,0,0.4)",
        overflow: "hidden",
      }}>
        {/* Top gradient */}
        <div style={{ height: 4, background: `linear-gradient(90deg, #3b82f6, #6366f1, #8b5cf6)` }} />
        <div style={{ padding: "32px 28px 28px" }}>
          {/* Step icon */}
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: `${current.color}15`, border: `2px solid ${current.color}30`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <Icon size={30} color={current.color} />
            </div>
            <h2 style={{ color: "var(--text-primary)", fontWeight: 800, fontSize: 20, marginBottom: 10 }}>{current.title}</h2>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7 }}>{current.desc}</p>
          </div>

          {/* Step dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
            {ONBOARDING_STEPS.map((_, i) => (
              <div key={i} onClick={() => setStep(i)} style={{ width: i === step ? 20 : 8, height: 8, borderRadius: 999, background: i === step ? "#3b82f6" : "var(--border)", cursor: "pointer", transition: "all 0.3s" }} />
            ))}
          </div>

          {/* Buttons */}
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={finish} style={{ flex: 1, padding: "11px", borderRadius: 10, border: "1px solid var(--border)", background: "transparent", color: "var(--text-muted)", fontSize: 13, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
              Пропустить
            </button>
            <button onClick={() => isLast ? finish() : setStep(s => s + 1)} style={{ flex: 2, padding: "11px", borderRadius: 10, border: "none", background: "linear-gradient(135deg, #3b82f6, #6366f1)", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "Inter, sans-serif" }}>
              {isLast ? "Начать работу →" : "Далее →"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Export Toast ──────────────────────────────────────────────────────────────
function ExportToast({ onHide }) {
  useEffect(() => {
    const t = setTimeout(onHide, 3000);
    return () => clearTimeout(t);
  }, [onHide]);
  return (
    <div style={{
      position: "fixed", bottom: 100, left: "50%", transform: "translateX(-50%)",
      zIndex: 1300, background: "var(--bg-card)", border: "1px solid var(--green-border)",
      borderRadius: 12, padding: "12px 20px",
      display: "flex", alignItems: "center", gap: 10,
      boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
      animation: "fadeInUp 0.3s ease",
    }}>
      <CheckCircle size={16} color="var(--green)" />
      <span style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 600 }}>Отчёт успешно экспортирован</span>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [authed,     setAuthed]     = useState(() => sessionStorage.getItem("aqyl-auth") === "1");
  const [activePage, setActivePage] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen,  setNotifOpen]  = useState(false);
  const [aqylOpen,   setAqylOpen]   = useState(false);
  const [onboarding, setOnboarding] = useState(() => authed && !localStorage.getItem("aqyl-onboarded"));
  const [exportToast, setExportToast] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") return localStorage.getItem("smart-city-theme") || "dark";
    return "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("smart-city-theme", theme);
  }, [theme]);

  useEffect(() => {
    const handler = (e) => { if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); } };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  function handleLogin() {
    sessionStorage.setItem("aqyl-auth", "1");
    setAuthed(true);
    if (!localStorage.getItem("aqyl-onboarded")) setOnboarding(true);
  }
  function handleLogout() {
    sessionStorage.removeItem("aqyl-auth");
    setAuthed(false);
  }

  if (!authed) return <LoginPage onLogin={handleLogin} />;

  const stats = getStats();
  const resolvedPct = Math.round((stats.resolved / stats.total) * 100);
  const healthScore = Math.round(resolvedPct * 0.6 + (1 - stats.overdue / stats.total) * 40);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const criticalCount = complaints.filter((c) => c.priority === "высокий" && c.status !== "решена").length;

  const now = new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
  const healthColorRaw = healthScore >= 70 ? "#10b981" : healthScore >= 45 ? "#f59e0b" : "#ef4444";

  const pages = [
    <PageOverview stats={stats} onNavigate={setActivePage} />,
    <PageMap />,
    <PageComplaints />,
    <PageResidents />,
    <PageDistricts />,
    <PageSecurity />,
  ];

  const mainItems = allNavItems.filter(n => n.section === "main");
  const toolItems = allNavItems.filter(n => n.section === "tools");

  return (
    <div className="dashboard-layout">
      {searchOpen   && <SearchModal onClose={() => setSearchOpen(false)} onNavigate={setActivePage} />}
      {onboarding   && <OnboardingModal onClose={() => setOnboarding(false)} />}
      {exportToast  && <ExportToast onHide={() => setExportToast(false)} />}

      {/* ── SIDEBAR ── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon"><BarChart2 size={18} color="#fff" /></div>
          <div>
            <div style={{ color: "var(--text-primary)", fontWeight: 900, fontSize: 16, letterSpacing: "-0.03em" }}>AqylCity</div>
            <div style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 2 }}>Алматы</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Навигация</div>
          {mainItems.map(({ label, icon: Icon }, i) => (
            <button key={label} onClick={() => setActivePage(i)} className={`sidebar-item${activePage === i ? " active" : ""}`}>
              <span className="sidebar-item-icon"><Icon size={18} /></span>
              {label}
              {activePage === i && <ChevronRight size={14} style={{ marginLeft: "auto", opacity: 0.5 }} />}
            </button>
          ))}

          <div className="sidebar-section-label" style={{ marginTop: 8 }}>Инструменты</div>
          {toolItems.map(({ label, icon: Icon }, i) => {
            const pageIndex = mainItems.length + i;
            return (
              <button key={label} onClick={() => setActivePage(pageIndex)} className={`sidebar-item${activePage === pageIndex ? " active" : ""}`}>
                <span className="sidebar-item-icon"><Icon size={18} /></span>
                {label}
                {activePage === pageIndex && <ChevronRight size={14} style={{ marginLeft: "auto", opacity: 0.5 }} />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div style={{ background: "var(--promo-bg)", border: "1px solid var(--promo-border)", borderRadius: 12, padding: "14px", marginBottom: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <Zap size={14} color="var(--blue)" />
              <span style={{ color: "var(--blue)", fontSize: 12, fontWeight: 600 }}>Совет</span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: 11, lineHeight: 1.6 }}>
              Нажмите кнопку <strong style={{ color: "var(--text-primary)" }}>AQYL</strong> справа внизу — AI уже подготовил что делать сегодня
            </p>
          </div>
          <button onClick={handleLogout} style={{
            width: "100%", padding: "10px 14px", borderRadius: 10,
            border: "1px solid var(--border)", background: "transparent",
            color: "var(--text-muted)", fontSize: 13, fontWeight: 500,
            cursor: "pointer", display: "flex", alignItems: "center", gap: 8,
            fontFamily: "Inter, sans-serif", transition: "background 0.15s, color 0.15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "var(--red-bg)"; e.currentTarget.style.color = "var(--red)"; e.currentTarget.style.borderColor = "var(--red-border)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-muted)"; e.currentTarget.style.borderColor = "var(--border)"; }}
          >
            <LogOut size={15} />
            Выйти
          </button>
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <div className="main-area">
        <header className="top-header">
          <div className="top-header-left">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <button onClick={() => setActivePage(0)} style={{
                background: "none", border: "none", padding: 0, cursor: "pointer",
                color: activePage === 0 ? "var(--text-primary)" : "var(--text-muted)",
                fontSize: 13, fontFamily: "Inter, sans-serif",
                fontWeight: activePage === 0 ? 600 : 400,
                transition: "color 0.15s",
              }}
                onMouseEnter={(e) => e.currentTarget.style.color = "var(--text-primary)"}
                onMouseLeave={(e) => e.currentTarget.style.color = activePage === 0 ? "var(--text-primary)" : "var(--text-muted)"}
              >
                Дашборд
              </button>
              {activePage !== 0 && (
                <>
                  <ChevronRight size={12} color="var(--text-muted)" />
                  <span style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 600 }}>
                    {allNavItems[activePage]?.label}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="top-header-right">
            {/* Search button */}
            <button onClick={() => setSearchOpen(true)} style={{
              display: "flex", alignItems: "center", gap: 8, padding: "7px 14px",
              borderRadius: 10, background: "var(--notif-bg)", border: "1px solid var(--notif-border)",
              cursor: "pointer", color: "var(--text-muted)", fontFamily: "Inter, sans-serif",
              transition: "border-color 0.15s, background 0.15s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--blue)"; e.currentTarget.style.background = "var(--blue-bg)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--notif-border)"; e.currentTarget.style.background = "var(--notif-bg)"; }}
            >
              <Search size={14} color="var(--text-muted)" />
              <span style={{ fontSize: 13 }}>Поиск...</span>
              <kbd style={{ padding: "1px 6px", borderRadius: 5, fontSize: 10, fontWeight: 600, background: "var(--badge-bg)", border: "1px solid var(--border)", color: "var(--text-muted)" }}>⌘K</kbd>
            </button>

            {/* Export button */}
            <button onClick={() => { setExportToast(true); setTimeout(() => window.print(), 200); }} style={{
              display: "flex", alignItems: "center", gap: 6, padding: "7px 14px",
              borderRadius: 10, background: "var(--notif-bg)", border: "1px solid var(--notif-border)",
              cursor: "pointer", color: "var(--text-muted)", fontFamily: "Inter, sans-serif", fontSize: 13,
              transition: "all 0.15s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--green)"; e.currentTarget.style.background = "var(--green-bg)"; e.currentTarget.style.color = "var(--green)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--notif-border)"; e.currentTarget.style.background = "var(--notif-bg)"; e.currentTarget.style.color = "var(--text-muted)"; }}
            >
              <ArrowUpDown size={13} style={{ rotate: "90deg" }} />
              Экспорт
            </button>

            <span style={{ color: "var(--text-muted)", fontSize: 13, whiteSpace: "nowrap" }}>{now}</span>

            {/* Theme toggle */}
            <button className="theme-toggle" onClick={toggleTheme} title={theme === "dark" ? "Светлая тема" : "Тёмная тема"}>
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Notifications */}
            <div style={{ position: "relative" }}>
              <button onClick={() => setNotifOpen((v) => !v)} style={{
                width: 40, height: 40, borderRadius: 10, background: notifOpen ? "var(--blue-bg)" : "var(--notif-bg)",
                border: `1px solid ${notifOpen ? "var(--blue-border)" : "var(--notif-border)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", color: notifOpen ? "var(--blue)" : "var(--text-secondary)",
                cursor: "pointer", transition: "all 0.15s",
              }}>
                <Bell size={17} />
                {!notifOpen && (
                  <span style={{
                    position: "absolute", top: -3, right: -3, minWidth: 17, height: 17,
                    borderRadius: 999, background: "var(--red)", color: "#fff",
                    fontSize: 9, fontWeight: 700, display: "flex", alignItems: "center",
                    justifyContent: "center", border: "2px solid var(--bg-sidebar)", padding: "0 3px",
                  }}>
                    {criticalCount > 9 ? "9+" : criticalCount}
                  </span>
                )}
              </button>
              {notifOpen && <NotifDropdown onClose={() => setNotifOpen(false)} onNavigate={setActivePage} />}
            </div>

          </div>
        </header>
        <main className="page-content">{pages[activePage]}</main>
      </div>

      {/* ── AQYL Floating Button ── */}
      <button
        onClick={() => setAqylOpen(true)}
        title="Открыть AQYL AI"
        style={{
          position: "fixed", bottom: 28, right: 28, zIndex: 900,
          width: 58, height: 58, borderRadius: "50%",
          background: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
          border: "none", cursor: "pointer",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 24px rgba(99,102,241,0.45)",
          transition: "transform 0.15s, box-shadow 0.15s",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.08)"; e.currentTarget.style.boxShadow = "0 6px 32px rgba(99,102,241,0.60)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 24px rgba(99,102,241,0.45)"; }}
      >
        <Zap size={18} color="#fff" />
        <span style={{ fontSize: 8, fontWeight: 800, color: "#fff", letterSpacing: "0.05em", marginTop: 2 }}>AQYL</span>
      </button>

      {/* ── AQYL Modal ── */}
      {aqylOpen && <AqylModal onClose={() => setAqylOpen(false)} />}
    </div>
  );
}
