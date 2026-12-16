import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { PageTitle } from "@/components/agrixpert/parts";
import { pageHead } from "@/lib/seo";
import { forecastTiles, weatherQuery } from "@/lib/weather-query";

export const Route = createFileRoute("/weather")({
  head: () =>
    pageHead(
      "Weather & Farm Conditions | AGRIXPERT",
      "Weather-aware farming guidance to help plan irrigation, spraying and field activities.",
    ),
  loader: ({ context }) => context.queryClient.ensureQueryData(weatherQuery),
  errorComponent: (_props: ErrorComponentProps) => (
    <div className="empty">The weather page could not load. Please try again.</div>
  ),
  notFoundComponent: () => <div className="empty">Weather information was not found.</div>,
  component: WeatherPage,
});

function WeatherPage() {
  const { data } = useSuspenseQuery(weatherQuery);
  const live = data.mode === "live" ? data : null;

  return (
    <>
      <PageTitle
        title="Weather & Farm Conditions"
        desc="Weather-aware farming helps you plan irrigation, spraying and field activities."
      />
      <div className="card-grid">
        <div className="panel">
          <span className="eyebrow">{live ? "LIVE LOCAL WEATHER" : "SAMPLE LOCAL WEATHER"}</span>
          <div className="weather-row">
            <div>
              <div className="weather-temp">{live ? `${Math.round(live.temperatureC)}°C` : "28°C"}</div>
              <b>{live ? `${live.city} · Live · Humidity ${live.humidity}%` : "Nashik · Demo data"}</b>
              <p>{live ? live.description : "Partly cloudy"}</p>
            </div>
            <div className="weather-icon">{live ? live.icon : "🌤"}</div>
          </div>
        </div>
        <div className="panel">
          <h3>Farm condition guide</h3>
          <p className="muted">
            Check local forecasts before irrigation or applying crop treatments. Avoid spraying when wind or rain may
            cause drift or wash-off.
          </p>
        </div>
        <div className="panel">
          <h3>Weather connection</h3>
          <p className="muted">
            {live
              ? "Live weather for Nashik is connected. Weather data by Open-Meteo.com."
              : "Live weather could not be reached right now. The values shown are illustrative sample values, not live readings."}
          </p>
        </div>
      </div>
      <div className="panel" style={{ marginTop: 14 }}>
        <h3>{live ? "5-day forecast" : "5-day sample forecast"}</h3>
        <div className="forecast">
          {forecastTiles(data, live ? "Today" : undefined).map((t, i) => (
            <div key={i}>
              {t.label}
              <b>{t.temp}°</b>
              {t.icon}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
