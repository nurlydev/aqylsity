import { useState, useEffect, useRef, useMemo } from "react";
import { complaints } from "../data/complaints";
import {
  Search, X, ArrowRight, MapPin, Clock,
  AlertTriangle, MessageSquare, ChevronRight, Command,
} from "lucide-react";

const statusColors = {
  просрочена: "#ef4444",
  "в работе": "#f59e0b",
  открыта:    "#3b82f6",
  решена:     "#10b981",
};

const priorityColors = {
  высокий: "#ef4444",
  средний: "#f59e0b",
  низкий:  "#10b981",
};

const categoryIcons = {
  "ЖКХ":          "🏠",
  "Дороги":       "🛣️",
  "Мусор":        "🗑️",
  "Безопасность": "🛡️",
};

// Quick navigation actions
const quickActions = [
  { label: "Обзор",        page: 0, desc: "Главная сводка",      icon: "📊" },
  { label: "Карта жалоб",  page: 1, desc: "Интерактивная карта",  icon: "🗺️" },
  { label: "Жалобы",       page: 2, desc: "Все обращения",        icon: "📝" },
  { label: "AI Отчёты",    page: 3, desc: "Аналитический отчёт",  icon: "🤖" },
  { label: "Жители",       page: 4, desc: "Статистика граждан",   icon: "👥" },
  { label: "Районы",       page: 5, desc: "Аналитика по районам", icon: "🏢" },
  { label: "Безопасность", page: 6, desc: "Мониторинг",           icon: "🛡️" },
];

export default function SearchModal({ isOpen, onClose, onNavigate }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Keyboard: Escape to close
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Global shortcut: Cmd/Ctrl+K
  useEffect(() => {
    const handler = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose.__open?.();
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Search results
  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return complaints
      .filter(c =>
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.subcategory.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q) ||
        c.status.toLowerCase().includes(q) ||
        c.priority.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query]);

  // Filter quick actions by query
  const filteredActions = useMemo(() => {
    if (!query.trim()) return quickActions;
    const q = query.toLowerCase();
    return quickActions.filter(a =>
      a.label.toLowerCase().includes(q) ||
      a.desc.toLowerCase().includes(q)
    );
  }, [query]);

  function handleSelectComplaint(c) {
    onNavigate(2); // navigate to Жалобы page
    onClose();
  }

  function handleSelectAction(action) {
    onNavigate(action.page);
    onClose();
  }

  if (!isOpen) return null;

  const hasQuery = query.trim().length > 0;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, zIndex: 9998,
          background: "rgba(0, 0, 0, 0.5)",
          backdropFilter: "blur(4px)",
          animation: "fadeIn 0.15s ease",
        }}
      />

      {/* Modal */}
      <div style={{
        position: "fixed", top: "15%", left: "50%",
        transform: "translateX(-50%)",
        width: "min(580px, 90vw)", maxHeight: "70vh",
        zIndex: 9999,
        background: "var(--bg-card)",
        border: "1px solid var(--border-medium)",
        borderRadius: 20,
        boxShadow: "0 25px 80px rgba(0,0,0,0.4), 0 0 0 1px var(--border)",
        display: "flex", flexDirection: "column",
        overflow: "hidden",
        animation: "fadeInScale 0.2s ease",
      }}>
        {/* Search input */}
        <div style={{
          display: "flex", alignItems: "center", gap: 12,
          padding: "16px 20px",
          borderBottom: "1px solid var(--border)",
        }}>
          <Search size={18} color="var(--text-muted)" style={{ flexShrink: 0 }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск жалоб, районов, страниц..."
            style={{
              flex: 1, background: "transparent", border: "none", outline: "none",
              color: "var(--text-primary)", fontSize: 15, fontWeight: 500,
              fontFamily: "Inter, sans-serif",
            }}
          />
          {query && (
            <button onClick={() => setQuery("")} style={{
              width: 24, height: 24, borderRadius: 6,
              background: "var(--badge-bg)", border: "none",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--text-muted)", flexShrink: 0,
            }}>
              <X size={12} />
            </button>
          )}
          <div style={{
            padding: "3px 8px", borderRadius: 6,
            background: "var(--badge-bg)", border: "1px solid var(--border)",
            color: "var(--text-muted)", fontSize: 11, fontWeight: 600,
            whiteSpace: "nowrap", flexShrink: 0,
          }}>
            ESC
          </div>
        </div>

        {/* Results area */}
        <div style={{ overflowY: "auto", maxHeight: "calc(70vh - 60px)" }}>

          {/* Complaint results */}
          {hasQuery && results.length > 0 && (
            <div style={{ padding: "8px" }}>
              <div style={{
                padding: "8px 12px", color: "var(--text-muted)",
                fontSize: 11, fontWeight: 600, textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}>
                Жалобы · {results.length} найдено
              </div>
              {results.map((c) => {
                const sColor = statusColors[c.status] || "#3b82f6";
                const pColor = priorityColors[c.priority] || "#3b82f6";
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelectComplaint(c)}
                    style={{
                      width: "100%", display: "flex", alignItems: "center", gap: 12,
                      padding: "10px 12px", borderRadius: 10,
                      background: "transparent", border: "none",
                      cursor: "pointer", textAlign: "left",
                      fontFamily: "Inter, sans-serif",
                      transition: "background 0.1s",
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = "var(--donut-item-hover)"}
                    onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                  >
                    {/* Category emoji */}
                    <div style={{
                      width: 38, height: 38, borderRadius: 10,
                      background: "var(--donut-item-bg)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 16, flexShrink: 0,
                    }}>
                      {categoryIcons[c.category] || "📋"}
                    </div>

                    {/* Details */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{
                        color: "var(--text-primary)", fontSize: 13, fontWeight: 600,
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                      }}>
                        {c.description}
                      </div>
                      <div style={{
                        display: "flex", alignItems: "center", gap: 8, marginTop: 3,
                      }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 3, color: "var(--text-muted)", fontSize: 11 }}>
                          <MapPin size={10} />{c.district}
                        </span>
                        <span style={{ color: "var(--border-bright)", fontSize: 11 }}>·</span>
                        <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.category}</span>
                        <span style={{ color: "var(--border-bright)", fontSize: 11 }}>·</span>
                        <span style={{
                          fontSize: 10, fontWeight: 600, padding: "1px 6px", borderRadius: 4,
                          background: `${pColor}12`, color: pColor,
                        }}>
                          {c.priority}
                        </span>
                      </div>
                    </div>

                    {/* Status */}
                    <span style={{
                      display: "inline-flex", alignItems: "center", gap: 4,
                      fontSize: 11, fontWeight: 600, padding: "3px 8px", borderRadius: 999,
                      background: `${sColor}12`, color: sColor,
                      border: `1px solid ${sColor}25`, whiteSpace: "nowrap", flexShrink: 0,
                    }}>
                      <span style={{ width: 5, height: 5, borderRadius: "50%", background: sColor }} />
                      {c.status}
                    </span>

                    <ArrowRight size={14} color="var(--text-muted)" style={{ flexShrink: 0, opacity: 0.4 }} />
                  </button>
                );
              })}
            </div>
          )}

          {/* No results */}
          {hasQuery && results.length === 0 && filteredActions.length === 0 && (
            <div style={{
              padding: "40px 20px", textAlign: "center",
            }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>🔍</div>
              <div style={{ color: "var(--text-primary)", fontSize: 14, fontWeight: 600, marginBottom: 4 }}>
                Ничего не найдено
              </div>
              <div style={{ color: "var(--text-muted)", fontSize: 12 }}>
                Попробуйте другой запрос
              </div>
            </div>
          )}

          {/* Quick navigation */}
          {filteredActions.length > 0 && (
            <div style={{ padding: "8px" }}>
              <div style={{
                padding: "8px 12px", color: "var(--text-muted)",
                fontSize: 11, fontWeight: 600, textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}>
                {hasQuery ? "Страницы" : "Быстрая навигация"}
              </div>
              {filteredActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => handleSelectAction(action)}
                  style={{
                    width: "100%", display: "flex", alignItems: "center", gap: 12,
                    padding: "10px 12px", borderRadius: 10,
                    background: "transparent", border: "none",
                    cursor: "pointer", textAlign: "left",
                    fontFamily: "Inter, sans-serif",
                    transition: "background 0.1s",
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = "var(--donut-item-hover)"}
                  onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <div style={{
                    width: 38, height: 38, borderRadius: 10,
                    background: "var(--donut-item-bg)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 16, flexShrink: 0,
                  }}>
                    {action.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "var(--text-primary)", fontSize: 13, fontWeight: 600 }}>{action.label}</div>
                    <div style={{ color: "var(--text-muted)", fontSize: 11, marginTop: 1 }}>{action.desc}</div>
                  </div>
                  <ChevronRight size={14} color="var(--text-muted)" style={{ opacity: 0.4, flexShrink: 0 }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Footer hint */}
        <div style={{
          padding: "10px 20px", borderTop: "1px solid var(--border)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--text-muted)", fontSize: 11 }}>
              <span style={{ padding: "2px 5px", borderRadius: 4, background: "var(--badge-bg)", border: "1px solid var(--border)", fontSize: 10, fontWeight: 600 }}>↵</span>
              выбрать
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--text-muted)", fontSize: 11 }}>
              <span style={{ padding: "2px 5px", borderRadius: 4, background: "var(--badge-bg)", border: "1px solid var(--border)", fontSize: 10, fontWeight: 600 }}>↑↓</span>
              навигация
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--text-muted)", fontSize: 11 }}>
            <Command size={10} />
            <span>K — открыть поиск</span>
          </div>
        </div>
      </div>
    </>
  );
}
