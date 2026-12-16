import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ImagePlus } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { analysePlant } from "@/lib/ai.functions";
import { useApp } from "./app-context";
import { PageTitle } from "./parts";

const MAX_BYTES = 8 * 1024 * 1024;

/** Shrinks a photo in the browser so only a small JPEG is sent for analysis. */
async function toSmallDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available");
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}

type Result = { plant: string; symptoms: string; aiText: string | null; note: string | null };

export function ScanPage({ mode }: { mode: "scanner" | "doctor" }) {
  const { saveReport, toast } = useApp();
  const analyse = useServerFn(analysePlant);
  const mutation = useMutation({ mutationFn: analyse });
  const [plant, setPlant] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const plantName = plant.trim() || "Unknown plant";
    const notes = symptoms.trim();
    const shown = notes || "No symptoms described";

    if (!file && !notes) {
      setResult({ plant: plantName, symptoms: shown, aiText: null, note: null });
      return;
    }
    let image: string | undefined;
    if (file) {
      if (!file.type.startsWith("image/")) {
        toast("Please upload an image file.");
        return;
      }
      if (file.size > MAX_BYTES) {
        toast("Image must be smaller than 8 MB.");
        return;
      }
      try {
        image = await toSmallDataUrl(file);
      } catch {
        toast("This photo could not be read. Try a JPG or PNG.");
        return;
      }
    }
    try {
      const res = await mutation.mutateAsync({
        data: { plant: plant.trim().slice(0, 120), symptoms: notes.slice(0, 2000), ...(image ? { image } : {}) },
      });
      if (res.ok) setResult({ plant: plantName, symptoms: shown, aiText: res.reply, note: null });
      else
        setResult({
          plant: plantName,
          symptoms: shown,
          aiText: null,
          note:
            res.reason === "busy"
              ? "The AI analysis is busy right now. Please try again in a minute."
              : "The AI analysis is not available right now, so this is the general guidance.",
        });
    } catch {
      setResult({
        plant: plantName,
        symptoms: shown,
        aiText: null,
        note: "The AI analysis could not be reached, so this is the general guidance.",
      });
    }
  }

  return (
    <>
      <PageTitle
        title={mode === "scanner" ? "AI Plant Scanner" : "AI Plant Doctor"}
        desc={
          mode === "scanner"
            ? "Upload a clear leaf photo to begin a guided plant health check."
            : "Describe symptoms or upload a photo to explore possible causes."
        }
      />
      <div className="form-card">
        <form onSubmit={onSubmit}>
          <label htmlFor="plantName">Plant name (if known)</label>
          <input
            id="plantName"
            placeholder="e.g. tomato, rose, chilli"
            maxLength={120}
            value={plant}
            onChange={(e) => setPlant(e.target.value)}
          />
          <label htmlFor="plantImage">Upload plant / leaf photo</label>
          <label className="upload" htmlFor="plantImage">
            <span className="upload-icon">
              <ImagePlus size={24} strokeWidth={1.6} aria-hidden />
            </span>
            <b>Choose a plant photo</b>
            <p className="muted">JPG, PNG or WEBP · clear, well-lit leaf photo works best</p>
            <input
              id="plantImage"
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
          {file && previewUrl && (
            <div>
              <p className="muted">Selected: {file.name}</p>
              <img className="preview-img" src={previewUrl} alt="Selected plant" />
            </div>
          )}
          <label htmlFor="symptoms">What have you noticed?</label>
          <textarea
            id="symptoms"
            placeholder="e.g. yellow spots, curling leaves, slow growth..."
            maxLength={2000}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
          />
          <button className="btn" style={{ marginTop: 14 }} disabled={mutation.isPending}>
            {mutation.isPending ? "Analysing plant…" : "Analyse plant →"}
          </button>
        </form>
        {result && !mutation.isPending && (
          <div className="result" data-testid="scan-result">
            <h3>{result.aiText ? "🌿 AI plant health report" : "🌿 Demo plant health report"}</h3>
            <b>Plant:</b> {result.plant}
            <br />
            <b>Observation:</b> {result.symptoms}
            {result.aiText ? (
              <>
                <p className="ai-text">{result.aiText}</p>
                <small>Mode: AI-assisted educational guidance · not a confirmed diagnosis.</small>
              </>
            ) : (
              <>
                {result.note && <p>{result.note}</p>}
                <p>
                  This prototype cannot confirm a disease from the description alone. Check both sides of leaves,
                  stems, soil moisture and recent weather. Compare symptoms with the disease library and consult a
                  local agricultural expert before treatment.
                </p>
                <ul>
                  <li>Take a clear photo in natural light.</li>
                  <li>Check whether symptoms are spreading.</li>
                  <li>Avoid applying pesticides or fertilisers without identifying the cause.</li>
                </ul>
                <small>Mode: educational demo · no verified AI diagnosis was performed.</small>
              </>
            )}
            <br />
            <button
              className="btn ghost"
              style={{ marginTop: 10 }}
              onClick={() => {
                saveReport("Plant scan", result.plant, result.symptoms).then(
                  (where) =>
                    toast(where === "account" ? "Report saved to your account." : "Report saved on this device."),
                  () => toast("The report could not be saved. Please try again."),
                );
              }}
            >
              Save report
            </button>
          </div>
        )}
        <p className="muted">
          AI results are educational guidance and are not a confirmed diagnosis. A photo alone may not confirm a
          disease; compare symptoms and seek local advice.
        </p>
      </div>
    </>
  );
}
