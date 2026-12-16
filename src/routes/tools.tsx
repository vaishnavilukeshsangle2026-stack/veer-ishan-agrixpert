import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { useApp } from "@/components/agrixpert/app-context";
import { FeatureIcon } from "@/components/agrixpert/icons";
import { PageTitle } from "@/components/agrixpert/parts";
import { features } from "@/lib/agrixpert-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tools")({
  validateSearch: z.object({ q: z.string().optional() }),
  head: () =>
    pageHead(
      "All Smart Farming Tools | AGRIXPERT",
      "Browse 40+ AGRIXPERT tools for plant health, soil, weather, irrigation, pests and farm planning.",
    ),
  component: ToolsPage,
});

function ToolsPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { openFeature } = useApp();
  const filter = (q ?? "").toLowerCase();

  return (
    <>
      <PageTitle
        title="All smart farming tools"
        desc="Explore the AGRIXPERT collection of 40+ plant, soil, weather and farm-planning tools."
      />
      <input
        className="tool-filter"
        aria-label="Filter tools by name"
        placeholder="Filter tools by name..."
        value={q ?? ""}
        onChange={(e) => {
          const value = e.target.value;
          void navigate({ to: ".", search: value ? { q: value } : {}, replace: true });
        }}
      />
      <div className="tool-grid">
        {features
          .filter((f) => f[0].toLowerCase().includes(filter))
          .map((f) => (
            <article
              className="tool-card"
              key={f[0]}
              role="button"
              tabIndex={0}
              onClick={() => openFeature(f[4])}
              onKeyDown={(e) => {
                if (e.key === "Enter") openFeature(f[4]);
              }}
            >
              <div className="feature-icon">
                <FeatureIcon featureKey={f[4]} tag={f[3]} />
              </div>
              <h3>{f[0]}</h3>
              <p>{f[1]}</p>
              <span>Open tool →</span>
            </article>
          ))}
      </div>
    </>
  );
}
