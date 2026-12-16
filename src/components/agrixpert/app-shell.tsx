import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  Bug,
  CloudSun,
  FileText,
  Home,
  Layers,
  LayoutGrid,
  Lightbulb,
  Menu,
  MessageCircle,
  ScanLine,
  Search,
  Sprout,
  Stethoscope,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import logoMark from "@/assets/agrixpert-logo-mark.png.asset.json";
import type { Lang } from "@/lib/agrixpert-data";
import { useApp } from "./app-context";
import { FeatureDialog } from "./feature-dialog";

const nav = [
  { label: "workspace" },
  { to: "/", icon: Home, key: "overview" },
  { to: "/scanner", icon: ScanLine, key: "plantScanner", ai: true },
  { to: "/doctor", icon: Stethoscope, key: "plantDoctor", ai: true },
  { to: "/assistant", icon: MessageCircle, key: "assistant" },
  { to: "/weather", icon: CloudSun, key: "weather" },
  { label: "discover" },
  { to: "/crops", icon: Sprout, key: "cropLibrary" },
  { to: "/diseases", icon: Bug, key: "diseaseLibrary" },
  { to: "/soil", icon: Layers, key: "soilInsights" },
  { to: "/tools", icon: LayoutGrid, key: "allTools" },
  { label: "yourFarm" },
  { to: "/reports", icon: FileText, key: "myReports" },
  { to: "/tips", icon: Lightbulb, key: "farmingTips" },
] as const;

const languageToast: Record<Lang, string> = {
  en: "Language changed to English.",
  hi: "भाषा हिन्दी में बदल दी गई।",
  mr: "भाषा मराठीत बदलली.",
};

export function AppShell({ children }: { children: ReactNode }) {
  const { lang, setLang, tr, toast, toastMessage, toastVisible, user, signOut } = useApp();
  const initial = (user?.email.charAt(0) || "F").toUpperCase();
  const pathname = useLocation({ select: (l) => l.pathname });
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const current = nav.find((item) => "to" in item && item.to === pathname);
  const crumb = current && "key" in current ? tr(current.key) : "AGRIXPERT";

  return (
    <div className="app-shell antialiased">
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
              <span className="nav-icon">
                <item.icon size={18} strokeWidth={1.8} aria-hidden />
              </span>
              <span>{tr(item.key)}</span>
              {"ai" in item && <em>AI</em>}
            </Link>
          ),
        )}
        <div className="sidebar-bottom">
          <div className="eco-card">
            <span className="eco-icon">
              <Sprout size={18} strokeWidth={1.8} aria-hidden />
            </span>
            <b>{tr("smallSteps")}</b>
            <p>{tr("ecoText")}</p>
          </div>
          {user ? (
            <div className="profile">
              <div className="avatar">{initial}</div>
              <span className="profile-text">
                <b title={user.email}>{user.email}</b>
                <small>{tr("signedIn")}</small>
              </span>
              <button
                className="profile-action"
                onClick={() => {
                  void signOut();
                  setMenuOpen(false);
                }}
              >
                {tr("signOut")}
              </button>
            </div>
          ) : (
            <Link className="profile" to="/auth" onClick={() => setMenuOpen(false)}>
              <div className="avatar">F</div>
              <span className="profile-text">
                <b>{tr("farmerProfile")}</b>
                <small>{tr("signIn")}</small>
              </span>
            </Link>
          )}
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Menu" onClick={() => setMenuOpen((open) => !open)}>
            <Menu size={22} aria-hidden />
          </button>
          <div className="breadcrumb">
            <span>{tr("workspace")}</span>
            <b>/</b>
            <strong>{crumb}</strong>
          </div>
          <div className="top-actions">
            <label className="searchbox">
              <Search size={16} aria-hidden />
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
            <button className="icon-btn" title="Notifications" aria-label="Notifications">
              <Bell size={17} strokeWidth={1.8} aria-hidden />
            </button>
            <Link className="avatar" to={user ? "/reports" : "/auth"} aria-label={user ? tr("myReports") : tr("signIn")}>
              {initial}
            </Link>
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
