import { createFileRoute } from "@tanstack/react-router";
import { InfoCard, PageTitle } from "@/components/agrixpert/parts";
import { crops } from "@/lib/agrixpert-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/crops")({
  head: () => pageHead("Crop Library | AGRIXPERT", "A quick reference to common crops such as tomato, rice, wheat, cotton and onion, with their general growing needs."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageTitle title="Crop Library" desc="A quick reference to common crops and their general growing needs." />
      <div className="tool-grid">
        {crops.map((item) => (
          <InfoCard key={item[0]} item={item} label="GENERAL CROP NOTE" />
        ))}
      </div>
    </>
  );
}
