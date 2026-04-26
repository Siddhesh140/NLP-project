import { CandidateResult } from "./types";

export function exportCSV(results: CandidateResult[]): void {
  const headers = ["Rank", "Candidate", "Score", "Match %", "Skills"];
  const rows = results.map((r) => [
    r.rank.toString(),
    r.candidate,
    r.score.toFixed(2),
    r.match_percent.toString(),
    r.skills ? r.skills.join("; ") : "",
  ]);

  const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "resume_screening_results.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatScore(score: number): string {
  return `${Math.round(score * 100)}%`;
}