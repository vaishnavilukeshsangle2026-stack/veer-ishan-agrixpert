import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageTitle } from "@/components/agrixpert/parts";
import { soilMessages } from "@/lib/agrixpert-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/soil")({
  head: () =>
    pageHead(
      "Soil Insights | AGRIXPERT",
      "Understand soil texture and health with a simple observation guide for sandy, clay and loamy soils.",
    ),
  component: SoilPage,
});

function SoilPage() {
  const [soilType, setSoilType] = useState("loam");
  const [message, setMessage] = useState<string | null>(null);

  return (
    <>
      <PageTitle
        title="Soil Insights"
        desc="Understand soil texture and health. A photo alone cannot reliably determine soil type or nutrient status."
      />
      <div className="form-card">
        <h3>Soil observation guide</h3>
        <label htmlFor="soilType">What does your soil feel like when slightly moist?</label>
        <select id="soilType" value={soilType} onChange={(e) => setSoilType(e.target.value)}>
          <option value="loam">Soft and crumbly</option>
          <option value="sand">Gritty and drains quickly</option>
          <option value="clay">Sticky and forms a ribbon</option>
          <option value="unknown">Not sure</option>
        </select>
        <label htmlFor="soilGoal">What do you want to know?</label>
        <select id="soilGoal">
          <option>Water retention</option>
          <option>Improving soil structure</option>
          <option>Compost and organic matter</option>
        </select>
        <button
          className="btn"
          style={{ marginTop: 15 }}
          onClick={() => setMessage(soilMessages[soilType] ?? soilMessages["unknown"] ?? "")}
        >
          Get soil guidance
        </button>
        {message !== null && (
          <div className="result">
            {message}
            <p>For nutrient levels and pH, use a proper soil test rather than appearance alone.</p>
          </div>
        )}
      </div>
    </>
  );
}
