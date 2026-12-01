"use client";

import { LayoutGrid, List } from "lucide-react";

type SortOption = "default" | "low-high" | "high-low" | "rating";

type ViewMode = "grid" | "list";

type ProductsToolbarProps = {
  count: number;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  viewMode: ViewMode;
  onViewChange: (value: ViewMode) => void;
};

export default function ProductsToolbar({
  count,
  sortBy,
  onSortChange,
  viewMode,
  onViewChange,
}: ProductsToolbarProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-3">
        {/* View Mode */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onViewChange("grid")}
            aria-label="Grid view"
            aria-pressed={viewMode === "grid"}
            className={`rounded-md p-2 transition-colors ${
              viewMode === "grid"
                ? "bg-primary text-white"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <LayoutGrid size={20} />
          </button>

          <button
            type="button"
            onClick={() => onViewChange("list")}
            aria-label="List view"
            aria-pressed={viewMode === "list"}
            className={`rounded-md p-2 transition-colors ${
              viewMode === "list"
                ? "bg-primary text-white"
                : "text-gray-500 hover:bg-gray-100"
            }`}
          >
            <List size={20} />
          </button>
        </div>

        {/* Sorting */}
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-gray-600">
            Sort by:
          </label>

          <select
            id="sort"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="rounded-md border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="default">Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="rating">Rating: High to Low</option>
          </select>
        </div>
      </div>
      <p className="text-sm text-gray-500">Showing {count} products</p>
    </div>
  );
}
