
import { useEffect, useState } from "react";

import BakeryDiningOutlined from "@mui/icons-material/BakeryDiningOutlined";
import CategoryOutlined from "@mui/icons-material/CategoryOutlined";
import GridViewOutlined from "@mui/icons-material/GridViewOutlined";
import KitchenOutlined from "@mui/icons-material/KitchenOutlined";
import LocalCafeOutlined from "@mui/icons-material/LocalCafeOutlined";
import ShoppingBasketOutlined from "@mui/icons-material/ShoppingBasketOutlined";
import WaterDropOutlined from "@mui/icons-material/WaterDropOutlined";
import MoreHorizOutlined from "@mui/icons-material/MoreHorizOutlined";
import CloseOutlined from "@mui/icons-material/CloseOutlined";

import type { Category } from "../types";

const ICONS: Record<string, typeof CategoryOutlined> = {
  beverages: LocalCafeOutlined,
  grocery: ShoppingBasketOutlined,
  dairy: WaterDropOutlined,
  pantry: KitchenOutlined,
  bakery: BakeryDiningOutlined,
};

interface Props {
  categories: Category[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onRefresh: () => void;
}

export function CategoryTabs({
  categories,
  selectedId,
  onSelect,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  // Show All Products + first two categories
  const visibleCategories = categories.slice(0, 2);

  const handleSelect = (id: string | null) => {
    onSelect(id);
    setIsOpen(false);
  };

  // Close popup using Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const tabs = [
    {
      id: null,
      name: "All Products",
      Icon: GridViewOutlined,
    },
    ...visibleCategories.map((category) => ({
      id: category.id,
      name: category.name,
      Icon:
        ICONS[category.name.toLowerCase()] ??
        CategoryOutlined,
    })),
  ];

  const isCategorySelected = (id: string) =>
    selectedId === id;

  return (
    <>
      {/* Main Category Tabs */}
      <div className="flex shrink-0 items-center gap-3 overflow-x-auto pb-2">

        {tabs.map(({ id, name, Icon }) => (
          <button
            key={id ?? "all"}
            type="button"
            aria-pressed={id === selectedId}
            onClick={() => handleSelect(id)}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 font-medium transition-all duration-200 ${
              id === selectedId
                ? "border-primary bg-primary text-white shadow-md"
                : "border-gray-200 bg-white text-ink hover:bg-surface"
            }`}
          >
            <Icon fontSize="small" />
            {name}
          </button>
        ))}

        {/* All Categories Button */}
        {categories.length > 0 && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 font-medium transition-all duration-200 ${
              selectedId !== null
                ? "border-primary/30 bg-primary/5 text-primary hover:bg-primary/10"
                : "border-gray-200 bg-white text-ink hover:bg-surface"
            }`}
          >
            <MoreHorizOutlined fontSize="small" />
            All Categories
          </button>
        )}
      </div>

      {/* Light Glassmorphism Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/20 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          {/* Popup Container */}
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-popup-title"
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/80 bg-white/85 shadow-2xl shadow-gray-900/10 backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
              <div>
                <h2
                  id="category-popup-title"
                  className="text-lg font-semibold text-gray-900"
                >
                  All Categories
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Browse products by category
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close categories"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white/80 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
              >
                <CloseOutlined fontSize="small" />
              </button>
            </div>

            {/* Category Grid - ALL Categories */}
            <div className="max-h-[65vh] overflow-y-auto p-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">

                {/* All Products Option */}
                <button
                  type="button"
                  aria-pressed={selectedId === null}
                  onClick={() => handleSelect(null)}
                  className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border p-4 transition-all duration-200 ${
                    selectedId === null
                      ? "border-primary bg-primary/10 text-primary shadow-sm"
                      : "border-gray-200 bg-white/70 text-gray-700 hover:border-primary/40 hover:bg-primary/5"
                  }`}
                >
                  <GridViewOutlined fontSize="large" />

                  <span className="text-sm font-semibold text-center">
                    All Products
                  </span>
                </button>

                {/* Every Category */}
                {categories.map((category) => {
                  const Icon =
                    ICONS[category.name.toLowerCase()] ??
                    CategoryOutlined;

                  const selected = isCategorySelected(
                    category.id
                  );

                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        handleSelect(category.id)
                      }
                      className={`flex min-h-28 flex-col items-center justify-center gap-3 rounded-2xl border p-4 transition-all duration-200 ${
                        selected
                          ? "border-primary bg-primary/10 text-primary shadow-sm"
                          : "border-gray-200 bg-white/70 text-gray-700 hover:border-primary/40 hover:bg-primary/5"
                      }`}
                    >
                      <Icon fontSize="large" />

                      <span className="text-sm font-semibold text-center">
                        {category.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-100 bg-white/60 px-6 py-4">
              <p className="text-center text-xs font-medium text-gray-400">
                {categories.length} categories available
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
