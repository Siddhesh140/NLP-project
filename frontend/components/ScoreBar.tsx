"use client";

interface ScoreBarProps {
  percent: number;
}

export default function ScoreBar({ percent }: ScoreBarProps) {
  const color =
    percent >= 70 ? "bg-success" : percent >= 40 ? "bg-warning" : "bg-danger";

  return (
    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} transition-all duration-500`}
        style={{ width: `${Math.min(100, percent)}%` }}
      />
    </div>
  );
}