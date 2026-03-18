export async function analyzeCode(payload: { repo_url?: string; code?: string }) {
  const res = await fetch("http://localhost:8000/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.detail || "Analysis failed");
  }
  return res.json();
}
