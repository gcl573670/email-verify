import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/verify-single")({
  component: VerifySingle,
});

function VerifySingle() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<
    | { status: "idle" }
    | { status: "loading"; email: string }
    | { status: "result"; verification: EmailVerificationResult }
  >("idle");
  const [status, setStatus] = useState<"syntax" | "domain" | "complete">("syntax");

  const verify = async () => {
    if (!email.trim()) return;
    setResult({ status: "loading", email });
    setStatus("domain");

    try {
      const response = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();

      if (response.ok) {
        setResult({
          status: "result",
          verification: data as EmailVerificationResult,
        });
      } else {
        setResult({ status: "idle", email });
        alert(data.error || "Verification failed");
      }
    } catch {
      setResult({ status: "idle", email });
      alert("Verification could not be completed");
    }
  };

  return (
    <div className="p-4 max-w-md">
      <h1 className="text-2xl font-bold mb-6">Verify Email</h1>

      <div className="bg-white rounded-lg shadow p-6">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Email Address</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email address..."
            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          onClick={verify}
          className="w-full py-2 bg-primary text-white rounded-md hover:bg-primary/90 font-medium transition-colors"
          disabled={!email.trim() || result.status !== "idle"}
        >
          Verify
        </button>
      </div>

      {result.status === "loading" && (
        <div className="mt-6 p-4 bg-background rounded-md">
          <p>Verifying <strong>{result.email}</strong>...</p>
        </div>
      )}

      {result.status === "result" && <VerificationResultCard verification={result.verification} />}

      {result.status === "idle" && email && (
        <p className="mt-2 text-sm text-muted-foreground">Enter an email address to verify</p>
      )}
    </div>
  );
}