import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { describeWeatherCode } from "./weather-codes";

export type WeatherDay = { date: string; maxC: number; icon: string };
export type Weather =
  | { mode: "demo"; city: string }
  | {
      mode: "live";
      city: string;
      temperatureC: number;
      humidity: number;
      description: string;
      icon: string;
      days: WeatherDay[];
    };

const NASHIK = { city: "Nashik", latitude: 19.9975, longitude: 73.7898 };

const responseSchema = z.object({
  current: z.object({
    temperature_2m: z.number(),
    relative_humidity_2m: z.number(),
    weather_code: z.number(),
  }),
  daily: z.object({
    time: z.array(z.string()),
    weather_code: z.array(z.number()),
    temperature_2m_max: z.array(z.number()),
  }),
});

/** Live Nashik weather from Open-Meteo (no key needed); sample mode when the service fails. */
export const getWeather = createServerFn({ method: "GET" }).handler(async (): Promise<Weather> => {
  const demo: Weather = { mode: "demo", city: NASHIK.city };
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.searchParams.set("latitude", String(NASHIK.latitude));
  url.searchParams.set("longitude", String(NASHIK.longitude));
  url.searchParams.set("current", "temperature_2m,relative_humidity_2m,weather_code");
  url.searchParams.set("daily", "weather_code,temperature_2m_max");
  url.searchParams.set("timezone", "Asia/Kolkata");
  url.searchParams.set("forecast_days", "5");
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.error("Weather service failed", res.status);
      return demo;
    }
    const parsed = responseSchema.safeParse(await res.json());
    if (!parsed.success) {
      console.error("Weather service returned an unexpected shape");
      return demo;
    }
    const { current, daily } = parsed.data;
    const days: WeatherDay[] = [];
    daily.time.slice(0, 5).forEach((date, i) => {
      const maxC = daily.temperature_2m_max[i];
      const code = daily.weather_code[i];
      if (maxC !== undefined && code !== undefined) days.push({ date, maxC, icon: describeWeatherCode(code).icon });
    });
    if (days.length < 5) return demo;
    const now = describeWeatherCode(current.weather_code);
    return {
      mode: "live",
      city: NASHIK.city,
      temperatureC: current.temperature_2m,
      humidity: current.relative_humidity_2m,
      description: now.description,
      icon: now.icon,
      days,
    };
  } catch (error) {
    console.error("Weather service unreachable", error);
    return demo;
  }
});
