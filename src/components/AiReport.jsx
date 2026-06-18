import { useState, useEffect } from "react";
import { complaints } from "../data/complaints";
import { Eye, AlertTriangle, CheckCircle, RefreshCw, Sparkles, Cpu } from "lucide-react";

const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY;

function buildPrompt() {
  const total    = complaints.length;
  const overdue  = complaints.filter((c) => c.status === "просрочена").length;
  const high     = complaints.filter((c) => c.priority === "высокий").length;
  const inWork   = complaints.filter((c) => c.status === "в работе").length;
  const resolved = complaints.filter((c) => c.status === "решена").length;
  const resolvedPct = Math.round((resolved / total) * 100);

  const byCategory = {};
  complaints.forEach((c) => { byCategory[c.category] = (byCategory[c.category] || 0) + 1; });

  const byDistrict = {};
  complaints.forEach((c) => { byDistrict[c.district] = (byDistrict[c.district] || 0) + 1; });
  const topDistricts = Object.entries(byDistrict).sort((a, b) => b[1] - a[1]).slice(0, 3);

  const overdueByCategory = {};
  complaints.filter((c) => c.status === "просрочена")
    .forEach((c) => { overdueByCategory[c.category] = (overdueByCategory[c.category] || 0) + 1; });

  const highByDistrict = {};
  complaints.filter((c) => c.priority === "высокий")
    .forEach((c) => { highByDistrict[c.district] = (highByDistrict[c.district] || 0) + 1; });
  const topHighDistrict = Object.entries(highByDistrict).sort((a, b) => b[1] - a[1])[0];

  return `Ты старший аналитик акимата города Талдыкорган. Дай чёткий управленческий отчёт по текущей ситуации.

ДАННЫЕ НА ${new Date().toLocaleDateString("ru-RU")}:
• Всего жалоб: ${total}
• Критичных: ${high} (${Math.round(high/total*100)}%)
• Просроченных: ${overdue}
• В работе: ${inWork}
• Решено: ${resolved} (${resolvedPct}%)
• По категориям: ${Object.entries(byCategory).map(([k, v]) => `${k} — ${v}`).join(", ")}
• Просрочено по категориям: ${Object.entries(overdueByCategory).map(([k, v]) => `${k} — ${v}`).join(", ")}
• Топ-3 района: ${topDistricts.map(([d, v], i) => `${i+1}. ${d} (${v})`).join(", ")}
• Самый критичный район: ${topHighDistrict ? `${topHighDistrict[0]} (${topHighDistrict[1]} критичных)` : "нет"}

Ответь СТРОГО в формате ниже, без вступлений:

**ЧТО ПРОИСХОДИТ:**
[2-3 предложения с конкретными цифрами о главных проблемах]

**НАСКОЛЬКО КРИТИЧНО:**
[Начни с ВЫСОКИЙ/СРЕДНИЙ/НИЗКИЙ. Обоснуй уровень и последствия бездействия]

**ЧТО ДЕЛАТЬ:**
[3 действия. Каждое начинается с числа и глагола. Только то, что можно сделать сегодня]`;
}

function parseReport(text) {
  const sections = { situation: "", severity: "", actions: "" };
  const situationMatch = text.match(/\*\*ЧТО ПРОИСХОДИТ:\*\*\s*([\s\S]*?)(?=\*\*НАСКОЛЬКО КРИТИЧНО:|$)/i);
  const severityMatch  = text.match(/\*\*НАСКОЛЬКО КРИТИЧНО:\*\*\s*([\s\S]*?)(?=\*\*ЧТО ДЕЛАТЬ:|$)/i);
  const actionsMatch   = text.match(/\*\*ЧТО ДЕЛАТЬ:\*\*\s*([\s\S]*?)$/i);
  if (situationMatch) sections.situation = situationMatch[1].trim();
  if (severityMatch)  sections.severity  = severityMatch[1].trim();
  if (actionsMatch)   sections.actions   = actionsMatch[1].trim();
  return sections;
}

function getSeverityLevel(text) {
  const upper = text.toUpperCase();
  if (upper.includes("ВЫСОКИЙ")) return "high";
  if (upper.includes("СРЕДНИЙ")) return "medium";
  return "low";
}

const columns = [
  { key: "situation", icon: Eye,           iconColor: "var(--blue)",   iconBg: "var(--blue-bg)",   topBorder: "var(--blue)",   title: "Что происходит", subtitle: "Текущая обстановка", headerColor: "var(--blue)"   },
  { key: "severity",  icon: AlertTriangle, iconColor: "var(--yellow)", iconBg: "var(--yellow-bg)", topBorder: "var(--yellow)", title: "Насколько критично", subtitle: "Оценка угрозы", headerColor: "var(--yellow)" },
  { key: "actions",   icon: CheckCircle,   iconColor: "var(--green)",  iconBg: "var(--green-bg)",  topBorder: "var(--green)",  title: "Что делать", subtitle: "Рекомендуемые шаги", headerColor: "var(--green)"  },
];

function SkeletonCard({ col }) {
  return (
    <div style={{
      flex: 1, background: "var(--bg-card)", border: "1px solid var(--border)",
      borderTop: `3px solid ${col.topBorder}`, borderRadius: 16, padding: "24px",
      display: "flex", flexDirection: "column", gap: 14, minHeight: 240,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div className="skeleton" style={{ width: 40, height: 40, borderRadius: 10, flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div className="skeleton" style={{ width: "65%", height: 14, borderRadius: 6, marginBottom: 6 }} />
          <div className="skeleton" style={{ width: "45%", height: 11, borderRadius: 5 }} />
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
        {[100, 90, 85, 75, 80].map((w, i) => (
          <div key={i} className="skeleton" style={{ width: `${w}%`, height: 12, borderRadius: 5 }} />
        ))}
      </div>
    </div>
  );
}

export default function AiReport() {
  const [report, setReport]   = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  useEffect(() => { generateReport(); }, []);

  async function generateReport() {
    setLoading(true); setError(null); setReport(null);
    try {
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
          max_tokens: 600,
          messages: [{ role: "user", content: buildPrompt() }],
        }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error.message);
      setReport(data.content[0].text);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }

  const parsed = report ? parseReport(report) : null;
  const generatedAt = report ? new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }) : null;

  return (
    <div style={{ width: "100%" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12,
            background: "var(--blue-bg)", border: "1px solid var(--blue-border)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <Sparkles size={18} color="var(--blue)" />
          </div>
          <div>
            <h3 style={{ color: "var(--text-primary)", fontWeight: 700, fontSize: 16 }}>AI Аналитик</h3>
            <p style={{ color: "var(--text-muted)", fontSize: 12, marginTop: 2 }}>Автоматический анализ ситуации в городе</p>
          </div>
        </div>
        {report && !loading && (
          <button onClick={generateReport} style={{
            display: "flex", alignItems: "center", gap: 7, padding: "8px 16px", borderRadius: 10,
            background: "var(--notif-bg)", border: "1px solid var(--border)",
            color: "var(--text-secondary)", fontSize: 13, fontWeight: 500, fontFamily: "Inter, sans-serif",
          }}>
            <RefreshCw size={13} /> Обновить
          </button>
        )}
      </div>

      {!report && !loading && (
        <button onClick={generateReport} style={{
          width: "100%", padding: "16px 0", borderRadius: 14,
          background: "linear-gradient(135deg, var(--blue), var(--blue-dark))",
          border: "none", color: "#fff", fontSize: 15, fontWeight: 600, marginBottom: 24,
          boxShadow: "var(--shadow-blue)", letterSpacing: "0.01em",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
          fontFamily: "Inter, sans-serif",
        }}>
          <Sparkles size={16} /> Сгенерировать аналитический отчёт
        </button>
      )}

      {loading && (
        <div style={{
          width: "100%", padding: "16px 0", borderRadius: 14,
          background: "var(--blue-bg)", border: "1px solid var(--blue-border)",
          color: "var(--blue)", fontSize: 14, fontWeight: 500, marginBottom: 24,
          display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
        }}>
          <Cpu size={15} className="spinning" /> Анализирую данные города...
        </div>
      )}

      {error && (
        <div style={{
          padding: "14px 18px", borderRadius: 12,
          background: "var(--red-bg)", border: "1px solid var(--red-border)",
          color: "var(--red)", fontSize: 13, marginBottom: 20, lineHeight: 1.5,
        }}>
          <strong>Ошибка:</strong> {error}
        </div>
      )}

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {loading
          ? columns.map((col) => <SkeletonCard key={col.key} col={col} />)
          : columns.map((col) => {
              const Icon    = col.icon;
              const content = parsed ? parsed[col.key] : null;
              let topBorder = col.topBorder, iconColor = col.iconColor, headerColor = col.headerColor;
              if (col.key === "severity" && content) {
                const level = getSeverityLevel(content);
                if (level === "high")        { topBorder = headerColor = iconColor = "var(--red)"; }
                else if (level === "medium")  { topBorder = headerColor = iconColor = "var(--yellow)"; }
                else                          { topBorder = headerColor = iconColor = "var(--green)"; }
              }
              return (
                <div key={col.key} className="card-hover fade-in-up" style={{
                  flex: "1 1 260px", background: "var(--bg-card)", border: "1px solid var(--border)",
                  borderTop: `3px solid ${topBorder}`, borderRadius: 16, padding: "24px",
                  display: "flex", flexDirection: "column", gap: 14, minHeight: content ? "auto" : 240,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10, background: col.iconBg,
                      display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                    }}>
                      <Icon size={18} color={iconColor} />
                    </div>
                    <div>
                      <h4 style={{ color: headerColor, fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{col.title}</h4>
                      <p style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 2 }}>{col.subtitle}</p>
                    </div>
                  </div>
                  <div style={{ height: 1, background: "var(--border)" }} />
                  {content ? (
                    <p style={{ color: "var(--text-secondary)", fontSize: 13.5, lineHeight: 1.75, whiteSpace: "pre-wrap", flex: 1 }}>
                      {content}
                    </p>
                  ) : !loading && !report ? (
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, opacity: 0.4 }}>
                      <Icon size={28} color={iconColor} />
                      <p style={{ color: "var(--text-muted)", fontSize: 12, textAlign: "center" }}>Нажмите «Сгенерировать»</p>
                    </div>
                  ) : null}
                </div>
              );
            })}
      </div>

      {generatedAt && (
        <div style={{
          display: "flex", alignItems: "center", gap: 8, marginTop: 16,
          padding: "10px 14px", borderRadius: 10,
          background: "var(--glass-light)", border: "1px solid var(--border-subtle)",
        }}>
          <Cpu size={12} color="var(--text-muted)" />
          <span style={{ color: "var(--text-muted)", fontSize: 12 }}>Сгенерировано AI · Claude Haiku · {generatedAt}</span>
        </div>
      )}
    </div>
  );
}
