"use client";

interface FileChipProps {
  filename: string;
  onRemove: () => void;
}

export default function FileChip({ filename, onRemove }: FileChipProps) {
  const truncated = filename.length > 25 ? filename.slice(0, 22) + "..." : filename;

  return (
    <span className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
      <span className="max-w-[150px] truncate">{truncated}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onRemove();
        }}
        className="hover:bg-primary/20 rounded-full p-0.5"
        type="button"
      >
        ×
      </button>
    </span>
  );
}