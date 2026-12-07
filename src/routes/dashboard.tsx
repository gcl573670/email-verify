import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {/* Total emails uploaded card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-3xl font-semibold text-foreground">0</div>
          <div className="text-muted-foreground mt-2">Total uploaded</div>
        </div>

        {/* Total processed card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-3xl font-semibold text-foreground">0</div>
          <div className="text-muted-foreground mt-2">Total processed</div>
        </div>

        {/* Valid emails card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-3xl font-semibold text-foreground">0</div>
          <div className="text-muted-foreground mt-2">Valid</div>
        </div>

        {/* Invalid emails card */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-3xl font-semibold text-foreground">0</div>
          <div className="text-muted-foreground mt-2">Invalid</div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-lg shadow p-4">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <div className="space-y-2 text-sm">
          <div>No activity yet - verify some emails to get started</div>
          <div>No activity yet - verify some emails to get started</div>
          <div>No activity yet - verify some emails to get started</div>
          <div>No activity yet - verify some emails to get started</div>
        </div>
      </div>
    </div>
  );
}