export type Mode = "tfidf" | "embedding" | "both";

export interface ScreenOptions {
  mode: Mode;
  topN: number;
  skillsEnabled: boolean;
}

export interface CandidateResult {
  rank: number;
  candidate: string;
  score: number;
  match_percent: number;
  skills?: string[];
}

export interface ScreenResponse {
  total: number;
  mode: Mode;
  results: CandidateResult[];
}