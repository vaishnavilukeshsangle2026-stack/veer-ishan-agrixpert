import { useEffect, useRef, useState } from "react";
import { defaultFeatureInfo, featureInfo } from "@/lib/agrixpert-data";
import { useApp } from "./app-context";

export function FeatureDialog() {
  const { dialogFeature, closeFeature } = useApp();
  const ref = useRef<HTMLDialogElement>(null);
  const [input, setInput] = useState("");
  const [answerFor, setAnswerFor] = useState<string | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (dialogFeature) {
      setInput("");
      setAnswerFor(null);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [dialogFeature]);

  const [title, text] = (dialogFeature ? featureInfo[dialogFeature] : undefined) ?? defaultFeatureInfo;

  return (
    <dialog ref={ref} className="feature-dialog" onClose={closeFeature} aria-labelledby="dialogTitle">
      <div className="dialog-head">
        <div>
          <span className="eyebrow">AGRIXPERT TOOL</span>
          <h2 id="dialogTitle">{title}</h2>
        </div>
        <button className="icon-btn" onClick={closeFeature} aria-label="Close">
          ✕
        </button>
      </div>
      <p className="muted">{text}</p>
      <label className="feature-label" htmlFor="featureInput">
        Try this tool
      </label>
      <input
        id="featureInput"
        className="feature-input"
        placeholder="Enter a crop, question or observation"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="btn" style={{ marginTop: 12 }} onClick={() => setAnswerFor(input || "your farm")}>
        Get guidance
      </button>
      {answerFor !== null && (
        <div className="result">
          🌱 <b>AGRIXPERT learning note</b>
          <p>
            For “{answerFor}”: start with careful observation, check local conditions and keep a written record. This
            demonstration does not make a verified AI identification or live market prediction.
          </p>
        </div>
      )}
    </dialog>
  );
}
