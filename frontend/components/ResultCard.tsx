"use client";

import { CandidateResult } from "../lib/types";
import ScoreBar from "./ScoreBar";
import SkillTag from "./SkillTag";
import { formatScore } from "../lib/utils";

interface ResultCardProps {
  result: CandidateResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border border-gray-100 animate-fadeIn">
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
          {result.rank}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-gray-900 truncate">{result.candidate}</h3>
          <div className="mt-2">
            <div className="flex items-center gap-2">
              <ScoreBar percent={result.match_percent} />
              <span className="text-sm font-medium text-gray-600">
                {result.match_percent}%
              </span>
            </div>
          </div>
          {result.skills && result.skills.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {result.skills.slice(0, 5).map((skill) => (
                <SkillTag key={skill} skill={skill} />
              ))}
              {result.skills.length > 5 && (
                <span className="text-xs text-gray-400">+{result.skills.length - 5}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}