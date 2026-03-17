"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  type: string;
  required: boolean;
  completed: boolean;
}

interface ChallengeChecklistProps {
  challenges: Challenge[];
}

export default function ChallengeChecklist({
  challenges: initialChallenges,
}: ChallengeChecklistProps) {
  const [challenges, setChallenges] = useState(initialChallenges);

  const toggle = (id: string) => {
    setChallenges((prev) =>
      prev.map((c) => (c.id === id ? { ...c, completed: !c.completed } : c))
    );
  };

  return (
    <div className="space-y-2">
      {challenges.map((challenge) => (
        <div
          key={challenge.id}
          className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
            challenge.completed
              ? "bg-emerald/5 border-emerald/20"
              : "bg-white border-warm-gray-dark"
          }`}
        >
          {/* Checkbox */}
          <button
            onClick={() => toggle(challenge.id)}
            className={`shrink-0 h-5 w-5 rounded flex items-center justify-center border-2 transition-colors ${
              challenge.completed
                ? "bg-gold border-gold text-white"
                : "border-text-muted hover:border-gold"
            }`}
            aria-label={`Toggle ${challenge.title}`}
          >
            {challenge.completed && <Check size={14} strokeWidth={3} />}
          </button>

          {/* Title */}
          <span
            className={`flex-1 text-sm font-medium ${
              challenge.completed
                ? "line-through text-text-muted"
                : "text-navy"
            }`}
          >
            {challenge.title}
          </span>

          {/* Type badge */}
          <span className="shrink-0 px-2 py-0.5 text-xs font-medium bg-warm-gray text-text-secondary rounded-full">
            {challenge.type}
          </span>

          {/* Required / Optional */}
          <span
            className={`shrink-0 text-xs font-medium ${
              challenge.required ? "text-atl-red" : "text-text-muted"
            }`}
          >
            {challenge.required ? "Required" : "Optional"}
          </span>
        </div>
      ))}
    </div>
  );
}
