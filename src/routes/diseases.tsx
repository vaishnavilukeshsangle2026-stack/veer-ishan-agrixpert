import { createFileRoute } from "@tanstack/react-router";
import { InfoCard, PageTitle } from "@/components/agrixpert/parts";
import { diseases } from "@/lib/agrixpert-data";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/diseases")({
  head: () => pageHead("Plant Disease Library | AGRIXPERT", "Learn the warning signs of common plant diseases like powdery mildew, leaf spot, rust and root rot."),
  component: Page,
});

function Page() {
  return (
    <>
      <PageTitle title="Plant Disease Library" desc="Learn common warning signs. Similar symptoms can have different causes." />
      <div className="tool-grid">
        {diseases.map((item) => (
          <InfoCard key={item[0]} item={item} label="LEARN MORE" />
        ))}
      </div>
    </>
  );
}
