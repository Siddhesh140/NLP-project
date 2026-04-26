"use client";

import { useState, useCallback } from "react";
import DropZone from "../components/DropZone";
import FileChip from "../components/FileChip";
import OptionsBar from "../components/OptionsBar";
import ResultsTable from "../components/ResultsTable";
import Spinner from "../components/Spinner";
import { screenResumes } from "../lib/api";
import { ScreenOptions, ScreenResponse, Mode } from "../lib/types";

export default function Home() {
  const [jdText, setJdText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [options, setOptions] = useState<ScreenOptions>({
    mode: "both",
    topN: 10,
    skillsEnabled: true,
  });
  const [results, setResults] = useState<ScreenResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilesAdded = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleScreen = async () => {
    if (!jdText.trim()) {
      setError("Please enter a job description");
      return;
    }
    if (files.length === 0) {
      setError("Please add at least one resume");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await screenResumes(jdText, files, options);
      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to screen resumes");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Resume Screener</h1>
          <p className="text-gray-600 mt-1">AI-powered resume screening tool</p>
        </header>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Job Description</label>
            <textarea
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Enter job description..."
              className="w-full h-64 p-4 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Resumes</label>
              <DropZone onFilesAdded={handleFilesAdded} />
            </div>
            {files.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {files.map((file, index) => (
                  <FileChip
                    key={`${file.name}-${index}`}
                    filename={file.name}
                    onRemove={() => handleRemoveFile(index)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <OptionsBar options={options} onChange={setOptions} />

        <button
          onClick={handleScreen}
          disabled={loading || !jdText.trim() || files.length === 0}
          className="w-full py-3 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Screening..." : "Screen Resumes"}
        </button>

        {error && (
          <div className="p-4 bg-danger/10 text-danger rounded-lg animate-fadeIn">
            {error}
          </div>
        )}

        {results && <ResultsTable results={results.results} showSkills={options.skillsEnabled} />}

        {loading && <Spinner />}
      </div>
    </main>
  );
}