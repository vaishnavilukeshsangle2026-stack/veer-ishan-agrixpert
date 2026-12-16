import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, type ErrorComponentProps } from "@tanstack/react-router";
import { PageTitle } from "@/components/agrixpert/parts";
import { sampleForecast } from "@/lib/agrixpert-data";
import { pageHead } from "@/lib/seo";
import { getWeather } from "@/lib/weather.functions";

const weatherQuery = queryOptions({
  queryKey: ["weather", "Nashik"],
  queryFn: () => getWeather({ data: { city: "Nashik" } }),
  staleTime: 10 * 60 * 1000,
});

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

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];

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
            <div className="weather-icon">🌤</div>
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
              ? "Live weather is connected. The 5-day forecast below is still a sample."
              : "Live weather is not connected yet. The values shown are illustrative demo values, not live readings."}
          </p>
        </div>
      </div>
      <div className="panel" style={{ marginTop: 14 }}>
        <h3>5-day sample forecast</h3>
        <div className="forecast">
          {days.map((d, i) => (
            <div key={d}>
              {d}
              <b>{sampleForecast.temps[i]}°</b>
              {sampleForecast.icons[i]}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
