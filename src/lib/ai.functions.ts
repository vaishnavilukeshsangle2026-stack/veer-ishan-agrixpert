import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { chatReply, diagnosePlant } from "./ai.server";

export const askAssistant = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({ message: z.string().trim().min(1).max(2000), language: z.enum(["en", "hi", "mr"]) }).parse(d),
  )
  .handler(async ({ data }) => chatReply(data.message, data.language));

export const analysePlant = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z
      .object({
        plant: z.string().max(120),
        symptoms: z.string().max(2000),
        // A downscaled photo as a data URL (the browser shrinks it before sending).
        image: z
          .string()
          .max(4_000_000)
          .regex(/^data:image\/(jpeg|png|webp);base64,/)
          .optional(),
      })
      .parse(d),
  )
  .handler(async ({ data }) => diagnosePlant(data.plant, data.symptoms, data.image));
