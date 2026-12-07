import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/results")({
  component: Results,
});

function Results() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6">Verification Results</h1>
      <p>Results page - under construction</p>
    </div>
  );
}