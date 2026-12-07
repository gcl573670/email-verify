import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/verify-bulk")({
  component: VerifyBulk,
});

function VerifyBulk() {
  return <div>Bulk Verification Placeholder</div>;
}