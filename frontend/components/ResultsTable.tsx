"use client";

import { CandidateResult } from "../lib/types";
import ResultCard from "./ResultCard";
import { exportCSV } from "../lib/utils";

interface ResultsTableProps {
  results: CandidateResult[];
  showSkills: boolean;
}

export default function ResultsTable({ results, showSkills }: ResultsTableProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {results.length} resumes screened
        </p>
        <button
          onClick={() => exportCSV(results)}
          className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
          type="button"
        >
          Download CSV
        </button>
      </div>
      <div className="grid gap-4">
        {results.map((result) => (
          <ResultCard key={result.rank} result={result} />
        ))}
      </div>
    </div>
  );
}