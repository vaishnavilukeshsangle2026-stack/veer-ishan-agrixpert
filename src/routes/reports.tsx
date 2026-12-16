import { Link, createFileRoute } from "@tanstack/react-router";
import { useApp } from "@/components/agrixpert/app-context";
import { PageTitle } from "@/components/agrixpert/parts";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/reports")({
  head: () =>
    pageHead(
      "My Reports | AGRIXPERT",
      "Review and export the plant scan notes and farming observations saved on this device.",
    ),
  component: ReportsPage,
});

function ReportsPage() {
  const { reports, user } = useApp();

  function exportReports() {
    const blob = new Blob([JSON.stringify(reports, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "agrixpert-reports.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <>
      <PageTitle title="My Reports" desc="Your plant scan notes and saved farming observations." />
      {user ? (
        <p className="sync-note" data-testid="sync-note">
          Saved to your account ({user.email}). Sign in on any phone or computer to see these reports.
        </p>
      ) : (
        <p className="sync-note" data-testid="sync-note">
          These reports are saved only on this device. <Link to="/auth">Sign in</Link> to keep them on all your
          devices.
        </p>
      )}
      <div className="panel">
        <div className="section-head">
          <h2>Saved reports ({reports.length})</h2>
          <button className="text-btn" onClick={exportReports}>
            Export report ↓
          </button>
        </div>
        {reports.length ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>DATE</th>
                <th>PLANT</th>
                <th>OBSERVATION</th>
                <th>TYPE</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r, i) => (
                <tr key={i}>
                  <td>{r.date}</td>
                  <td>{r.plant}</td>
                  <td>{r.note}</td>
                  <td>{r.type}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty">🌱 No reports saved yet. Start a plant scan to create your first report.</div>
        )}
      </div>
    </>
  );
}
