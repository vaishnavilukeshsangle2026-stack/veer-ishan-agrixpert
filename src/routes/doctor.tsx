import { createFileRoute } from "@tanstack/react-router";
import { ScanPage } from "@/components/agrixpert/scan-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/doctor")({
  head: () =>
    pageHead(
      "AI Plant Doctor | AGRIXPERT",
      "Describe plant symptoms or upload a photo to explore possible causes and safe next steps.",
    ),
  component: () => <ScanPage mode="doctor" />,
});
