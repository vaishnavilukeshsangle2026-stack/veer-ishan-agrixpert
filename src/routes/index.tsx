import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useApp } from "@/components/agrixpert/app-context";
import { FeatureCard } from "@/components/agrixpert/parts";
import { features, sampleForecast } from "@/lib/agrixpert-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "AGRIXPERT | Smart Farming Companion",
      "Explore plant health, soil, weather and crop guidance in English, Hindi and Marathi — a nature-inspired smart farming companion.",
    ),
  component: Index,
});

const days = ["Today", "Tue", "Wed", "Thu", "Fri"];

function Index() {
  const { tr, lang, reports } = useApp();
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
        <div className="date-pill">◷ &nbsp; {today}</div>
      </div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">YOUR FARMING COMPANION</span>
          <h2>{tr("heroTitle")}</h2>
          <p>{tr("heroText")}</p>
          <Link className="btn light" to="/scanner">
            {tr("scanNow")} &nbsp; →
          </Link>
        </div>
        <div className="hero-art">🌿</div>
      </section>
      <div className="stats">
        <div className="stat">
          <div className="stat-icon">🌱</div>
          <div>
            <small>SMART TOOLS</small>
            <b>40+</b>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">🌐</div>
          <div>
            <small>LANGUAGES</small>
            <b>03</b>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">📋</div>
          <div>
            <small>SAVED REPORTS</small>
            <b>{reports.length}</b>
          </div>
        </div>
        <div className="stat">
          <div className="stat-icon">♻</div>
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
              <div className="weather-temp">28°</div>
              <p>Partly cloudy · Sample Nashik reading</p>
            </div>
            <div className="weather-icon">🌤</div>
          </div>
          <div className="forecast">
            {days.map((d, i) => (
              <div key={d}>
                {d}
                <b>{sampleForecast.temps[i]}°</b>
                {sampleForecast.icons[i]}
              </div>
            ))}
          </div>
          <p className="muted">{tr("weatherSub")}</p>
        </section>
        <section className="panel">
          <h3>{tr("tipsTitle")}</h3>
          <div className="tip">
            <span className="tip-icon">💧</span>
            <div>
              <b>Check soil before watering</b>
              <p>Touch the topsoil first. Water only when the crop needs it.</p>
            </div>
          </div>
          <div className="tip">
            <span className="tip-icon">🍂</span>
            <div>
              <b>Keep soil covered</b>
              <p>Mulch can reduce evaporation and help protect soil.</p>
            </div>
          </div>
          <div className="tip">
            <span className="tip-icon">🌾</span>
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
