"use client";

interface SkillTagProps {
  skill: string;
}

export default function SkillTag({ skill }: SkillTagProps) {
  return (
    <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
      {skill}
    </span>
  );
}