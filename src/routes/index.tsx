import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { CalendarDays, ClipboardList, Droplets, Languages, Leaf, Recycle, RefreshCw, Sprout, Wheat } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "@/components/agrixpert/app-context";
import { FeatureCard } from "@/components/agrixpert/parts";
import { features } from "@/lib/agrixpert-data";
import { pageHead } from "@/lib/seo";
import { forecastTiles, weatherQuery } from "@/lib/weather-query";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "AGRIXPERT | Smart Farming Companion",
      "Explore plant health, soil, weather and crop guidance in English, Hindi and Marathi — a nature-inspired smart farming companion.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(weatherQuery),
  errorComponent: (_props: ErrorComponentProps) => (
    <div className="empty">This page could not load. Please try again.</div>
  ),
  notFoundComponent: () => <div className="empty">This page was not found.</div>,
  component: Index,
});

function Index() {
  const { tr, lang, reports } = useApp();
  const { data: weather } = useSuspenseQuery(weatherQuery);
  const live = weather.mode === "live" ? weather : null;
  // The date depends on the visitor's clock, so it is filled in after the page loads.
  const [today, setToday] = useState("");
  useEffect(() => {
    const locale = lang === "en" ? "en-IN" : lang === "hi" ? "hi-IN" : "mr-IN";
    setToday(
      new Date().toLocaleDateString(locale, { weekday: "short", day: "numeric", month: "short", year: "numeric" }),
    );
  }, [lang]);

  return (
    <>
      <div className="welcome">
        <div>
          <span className="eyebrow">NATURE-INSPIRED SMART AGRICULTURE</span>
          <h1>{tr("greeting")}</h1>
          <p>{tr("subGreeting")}</p>
        </div>
        <div className="date-pill">
          <CalendarDays size={15} strokeWidth={1.8} aria-hidden />
          {today}
        </div>
      </div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">YOUR FARMING COMPANION</span>
          <h2>{tr("heroTitle")}</h2>
          <p>{tr("heroText")}</p>
          <Link className="btn light" to="/scanner">
            {tr("scanNow")} →
          </Link>
        </div>
        <div className="hero-art" aria-hidden>
          <Leaf size={72} strokeWidth={1.2} />
        </div>
      </section>
      <div className="stats">
        <div className="stat">
          <div className="stat-icon">
            <Sprout size={20} strokeWidth={1.8} aria-hidden />
          </div>
          <div>
            <small>SMART TOOLS</small>
            <b>40+</b>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">
            <Languages size={20} strokeWidth={1.8} aria-hidden />
          </div>
          <div>
            <small>LANGUAGES</small>
            <b>03</b>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">
            <ClipboardList size={20} strokeWidth={1.8} aria-hidden />
          </div>
          <div>
            <small>SAVED REPORTS</small>
            <b>{reports.length}</b>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">
            <Recycle size={20} strokeWidth={1.8} aria-hidden />
          </div>
          <div>
            <small>FOCUS</small>
            <b>Eco</b>
          </div>
        </div>
      </div>
      <div className="section-head">
        <div>
          <h2>{tr("quickTools")}</h2>
          <p>{tr("quickText")}</p>
        </div>
        <Link className="text-btn" to="/tools">
          {tr("viewAll")}
        </Link>
      </div>
      <div className="card-grid">
        {features.slice(0, 6).map((f) => (
          <FeatureCard key={f[0]} feature={f} />
        ))}
      </div>
      <div className="lower-grid">
        <section className="panel">
          <h3>{tr("weatherTitle")}</h3>
          <div className="weather-row">
            <div>
              <div className="weather-temp">{live ? Math.round(live.temperatureC) : 28}°</div>
              <p>{live ? `${live.description} · Nashik · Humidity ${live.humidity}%` : "Partly cloudy · Sample Nashik reading"}</p>
            </div>
            <div className="weather-icon">{live ? live.icon : "🌤"}</div>
          </div>
          <div className="forecast">
            {forecastTiles(weather, "Today").map((t, i) => (
              <div key={i}>
                {t.label}
                <b>{t.temp}°</b>
                {t.icon}
              </div>
            ))}
          </div>
          <p className="muted">{tr(live ? "weatherSubLive" : "weatherSub")}</p>
        </section>
        <section className="panel">
          <h3>{tr("tipsTitle")}</h3>
          <div className="tip">
            <span className="tip-icon">
              <Droplets size={18} strokeWidth={1.8} aria-hidden />
            </span>
            <div>
              <b>Check soil before watering</b>
              <p>Touch the topsoil first. Water only when the crop needs it.</p>
            </div>
          </div>
          <div className="tip">
            <span className="tip-icon">
              <Wheat size={18} strokeWidth={1.8} aria-hidden />
            </span>
            <div>
              <b>Keep soil covered</b>
              <p>Mulch can reduce evaporation and help protect soil.</p>
            </div>
          </div>
          <div className="tip">
            <span className="tip-icon">
              <RefreshCw size={18} strokeWidth={1.8} aria-hidden />
            </span>
            <div>
              <b>Rotate crop families</b>
              <p>Plan crop rotation to support soil health.</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
