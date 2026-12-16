import { createFileRoute } from "@tanstack/react-router";
import { InfoCard, PageTitle } from "@/components/agrixpert/parts";
import { tips } from "@/lib/agrixpert-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/tips")({
  head: () => pageHead("Smart Farming Tips | AGRIXPERT", "Small, practical steps like mulching, drip irrigation and crop rotation that support healthy crops."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageTitle title="Smart Farming Tips" desc="Small, practical steps that can support healthy crops and protect natural resources." />
      <div className="tool-grid">
        {tips.map((item) => (
          <InfoCard key={item[0]} item={item} label="SMART FARMING" />
        ))}
      </div>
    </>
  );
}
