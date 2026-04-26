import { ScreenOptions, ScreenResponse } from "./types";

export async function screenResumes(
  jdText: string,
  files: File[],
  options: ScreenOptions
): Promise<ScreenResponse> {
  const formData = new FormData();
  formData.append("jd_text", jdText);
  formData.append("mode", options.mode);
  formData.append("top_n", options.topN.toString());
  formData.append("skills", options.skillsEnabled.toString());

  for (const file of files) {
    formData.append("resumes", file);
  }

  const response = await fetch("http://localhost:8001/screen", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Failed to screen resumes");
  }

  return response.json();
}