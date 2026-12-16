import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import logoMark from "@/assets/agrixpert-logo-mark.png.asset.json";
import type { Lang } from "@/lib/agrixpert-data";
import { useApp } from "./app-context";
import { FeatureDialog } from "./feature-dialog";

const nav = [
  { label: "workspace" },
  { to: "/", icon: "⌂", key: "overview" },
  { to: "/scanner", icon: "⌕", key: "plantScanner", ai: true },
  { to: "/doctor", icon: "✚", key: "plantDoctor", ai: true },
  { to: "/assistant", icon: "◌", key: "assistant" },
  { to: "/weather", icon: "☼", key: "weather" },
  { label: "discover" },
  { to: "/crops", icon: "♧", key: "cropLibrary" },
  { to: "/diseases", icon: "✿", key: "diseaseLibrary" },
  { to: "/soil", icon: "▤", key: "soilInsights" },
  { to: "/tools", icon: "▦", key: "allTools" },
  { label: "yourFarm" },
  { to: "/reports", icon: "▧", key: "myReports" },
  { to: "/tips", icon: "☘", key: "farmingTips" },
] as const;

const languageToast: Record<Lang, string> = {
  en: "Language changed to English.",
  hi: "भाषा हिन्दी में बदल दी गई।",
  mr: "भाषा मराठीत बदलली.",
};

export function AppShell({ children }: { children: ReactNode }) {
  const { lang, setLang, tr, toast, toastMessage, toastVisible } = useApp();
  const pathname = useLocation({ select: (l) => l.pathname });
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const current = nav.find((item) => "to" in item && item.to === pathname);
  const crumb = current && "key" in current ? tr(current.key) : "AGRIXPERT";

  return (
    <div className="app-shell">
      <div className={`sidebar-backdrop${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(false)} />
      <aside className={`sidebar${menuOpen ? " open" : ""}`}>
        <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
          <img className="brand-logo" src={logoMark.url} alt="" width={44} height={44} />
          <span>
            <b>AGRIXPERT</b>
            <small>GROW SMARTER</small>
          </span>
        </Link>
        {nav.map((item) =>
          "label" in item ? (
            <div className="side-label" key={item.label}>
              {tr(item.label)}
            </div>
          ) : (
            <Link
              key={item.to}
              to={item.to}
              className={`nav-link${pathname === item.to ? " active" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.icon}</span>
              <span>{tr(item.key)}</span>
              {"ai" in item && <em>AI</em>}
            </Link>
          ),
        )}
        <div className="sidebar-bottom">
          <div className="eco-card">
            <span>🌱</span>
            <b>{tr("smallSteps")}</b>
            <p>{tr("ecoText")}</p>
          </div>
          <div className="profile">
            <div className="avatar">F</div>
            <span>
              <b>{tr("farmerProfile")}</b>
              <small>{tr("demoAccount")}</small>
            </span>
            <span className="dots">•••</span>
          </div>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Menu" onClick={() => setMenuOpen((open) => !open)}>
            ☰
          </button>
          <div className="breadcrumb">
            <span>{tr("workspace")}</span>
            <b>/</b>
            <strong>{crumb}</strong>
          </div>
          <div className="top-actions">
            <label className="searchbox">
              <span>⌕</span>
              <input
                aria-label={tr("searchPlaceholder")}
                placeholder={tr("searchPlaceholder")}
                value={search}
                onChange={(e) => {
                  const q = e.target.value;
                  setSearch(q);
                  if (q) void navigate({ to: "/tools", search: { q: q.toLowerCase() }, replace: pathname === "/tools" });
                }}
              />
            </label>
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => {
                const next = e.target.value as Lang;
                setLang(next);
                toast(languageToast[next]);
              }}
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी</option>
              <option value="mr">मराठी</option>
            </select>
            <button className="icon-btn" title="Notifications">
              ♧
            </button>
            <div className="avatar">F</div>
          </div>
        </header>
        <div className="content">{children}</div>
        <footer>
          © 2026 AGRIXPERT · <span>{tr("footer")}</span>
        </footer>
      </main>
      <div className={`toast${toastVisible ? " show" : ""}`} role="status">
        {toastMessage}
      </div>
      <FeatureDialog />
    </div>
  );
}
