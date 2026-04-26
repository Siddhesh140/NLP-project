"use client";

import { useCallback, useState } from "react";

interface DropZoneProps {
  onFilesAdded: (files: File[]) => void;
}

export default function DropZone({ onFilesAdded }: DropZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const files = Array.from(e.dataTransfer.files).filter(
        (f) => f.name.endsWith(".pdf") || f.name.endsWith(".docx")
      );
      if (files.length > 0) {
        onFilesAdded(files);
      }
    },
    [onFilesAdded]
  );

  const handleClick = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.accept = ".pdf,.docx";
    input.onchange = (e) => {
      const files = Array.from((e.target as HTMLInputElement).files || []).filter(
        (f) => f.name.endsWith(".pdf") || f.name.endsWith(".docx")
      );
      if (files.length > 0) {
        onFilesAdded(files);
      }
    };
    input.click();
  }, [onFilesAdded]);

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
        ${
          isDragOver
            ? "border-primary bg-primary/10"
            : "border-gray-300 hover:border-primary/50"
        }
      `}
    >
      <p className="text-gray-600">
        Drag & drop resumes here or click to browse
      </p>
      <p className="text-sm text-gray-400 mt-2">PDF, DOCX</p>
    </div>
  );
}