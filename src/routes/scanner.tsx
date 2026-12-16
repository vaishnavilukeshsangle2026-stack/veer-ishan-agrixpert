import { createFileRoute } from "@tanstack/react-router";
import { ScanPage } from "@/components/agrixpert/scan-page";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/scanner")({
  head: () =>
    pageHead(
      "AI Plant Scanner | AGRIXPERT",
      "Upload a clear leaf photo and get an AI-assisted, educational plant health check.",
    ),
  component: () => <ScanPage mode="scanner" />,
});
