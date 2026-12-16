import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type Weather =
  | { mode: "demo"; city: string }
  | { mode: "live"; city: string; temperatureC: number; humidity: number; description: string };

/** Live reading from OpenWeather when OPENWEATHER_API_KEY is set; sample mode otherwise. */
export const getWeather = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ city: z.string().trim().min(1).max(80) }).parse(d))
  .handler(async ({ data }): Promise<Weather> => {
    const key = process.env["OPENWEATHER_API_KEY"];
    if (!key) return { mode: "demo", city: data.city };
    const url = new URL("https://api.openweathermap.org/data/2.5/weather");
    url.searchParams.set("q", data.city);
    url.searchParams.set("appid", key);
    url.searchParams.set("units", "metric");
    try {
      const res = await fetch(url);
      if (!res.ok) {
        console.error("Weather service failed", res.status);
        return { mode: "demo", city: data.city };
      }
      const parsed = z
        .object({
          main: z.object({ temp: z.number(), humidity: z.number() }),
          weather: z.array(z.object({ description: z.string() })).min(1),
        })
        .safeParse(await res.json());
      if (!parsed.success) return { mode: "demo", city: data.city };
      return {
        mode: "live",
        city: data.city,
        temperatureC: parsed.data.main.temp,
        humidity: parsed.data.main.humidity,
        description: parsed.data.weather[0]?.description ?? "",
      };
    } catch (error) {
      console.error("Weather service unreachable", error);
      return { mode: "demo", city: data.city };
    }
  });
