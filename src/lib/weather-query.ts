import { queryOptions } from "@tanstack/react-query";
import { sampleForecast } from "./agrixpert-data";
import { getWeather, type Weather } from "./weather.functions";

export const weatherQuery = queryOptions({
  queryKey: ["weather", "Nashik"],
  queryFn: () => getWeather(),
  staleTime: 10 * 60 * 1000,
});

const sampleDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];

/** Five forecast tiles: live days when available, the original sample otherwise. */
export function forecastTiles(weather: Weather, firstLabel?: string) {
  const tiles =
    weather.mode === "live"
      ? weather.days.map((d) => ({
          label: new Date(`${d.date}T00:00:00Z`).toLocaleDateString("en-IN", { weekday: "short", timeZone: "UTC" }),
          temp: Math.round(d.maxC),
          icon: d.icon,
        }))
      : sampleDays.map((label, i) => ({
          label,
          temp: sampleForecast.temps[i] ?? 28,
          icon: sampleForecast.icons[i] ?? "☀",
        }));
  return tiles.map((t, i) => (i === 0 && firstLabel ? { ...t, label: firstLabel } : t));
}
