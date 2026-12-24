import type { ServiceCategory } from "./homeData";

type CategoryTabsProps = {
  selectedCategory: ServiceCategory;
  onCategoryChange: (category: ServiceCategory) => void;
};

const categories: ServiceCategory[] = ["Cortes", "Barba", "Combos"];

export default function CategoryTabs({
  selectedCategory,
  onCategoryChange,
}: CategoryTabsProps) {
  return (
    <div
      aria-label="Categorías de servicio"
      className="mb-3 flex flex-wrap items-center gap-2"
      role="tablist"
    >
      {categories.map((category) => {
        const isSelected = category === selectedCategory;

        return (
          <button
            aria-selected={isSelected}
            className={`rounded-full border px-4 py-2 text-[10px] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              isSelected
                ? "border-accent bg-accent font-semibold text-accent-ink"
                : "border-line bg-surface-alt text-ink-secondary hover:border-accent-line"
            }`}
            key={category}
            onClick={() => onCategoryChange(category)}
            role="tab"
            type="button"
          >
            {category}
          </button>
        );
      })}
      <span className="ml-auto hidden text-[9px] text-muted xl:inline">
        {selectedCategory === "Cortes" ? "2 servicios" : "1 servicio"}
      </span>
    </div>
  );
}
