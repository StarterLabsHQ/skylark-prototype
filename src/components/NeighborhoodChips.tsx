"use client";

import { useState } from "react";

const neighborhoods = [
  "Midtown",
  "East ATL Village",
  "Buckhead",
  "Decatur",
  "West End",
  "Old Fourth Ward",
  "Inman Park",
  "Little Five Points",
];

export default function NeighborhoodChips() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="flex flex-wrap gap-2">
      {neighborhoods.map((name) => {
        const isActive = name === active;
        return (
          <button
            key={name}
            onClick={() => setActive(isActive ? null : name)}
            className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors ${
              isActive
                ? "bg-gold text-white"
                : "bg-warm-gray text-navy hover:bg-warm-gray-dark"
            }`}
          >
            {name}
          </button>
        );
      })}
      <button className="px-3 py-1.5 text-sm font-medium rounded-full bg-warm-gray text-text-muted hover:bg-warm-gray-dark transition-colors">
        + More
      </button>
    </div>
  );
}
