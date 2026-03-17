"use client";

interface CategoryTabsProps {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
}

export default function CategoryTabs({
  categories,
  active,
  onSelect,
}: CategoryTabsProps) {
  return (
    <div className="overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="flex gap-2 pb-1">
        {categories.map((category) => {
          const isActive = category === active;
          return (
            <button
              key={category}
              onClick={() => onSelect(category)}
              className={`shrink-0 px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                isActive
                  ? "bg-navy text-white"
                  : "bg-warm-gray text-text-secondary hover:bg-warm-gray-dark"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
