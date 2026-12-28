import BakeryDiningOutlined from "@mui/icons-material/BakeryDiningOutlined";
import CategoryOutlined from "@mui/icons-material/CategoryOutlined";
import GridViewOutlined from "@mui/icons-material/GridViewOutlined";
import KitchenOutlined from "@mui/icons-material/KitchenOutlined";
import LocalCafeOutlined from "@mui/icons-material/LocalCafeOutlined";
import ShoppingBasketOutlined from "@mui/icons-material/ShoppingBasketOutlined";
import WaterDropOutlined from "@mui/icons-material/WaterDropOutlined";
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

export function CategoryTabs({ categories, selectedId, onSelect }: Props) {
  const tabs = [
    { id: null, name: "All Products", Icon: GridViewOutlined },
    ...categories.map((c) => ({ id: c.id, name: c.name, Icon: ICONS[c.name.toLowerCase()] ?? CategoryOutlined })),
  ];

  return (
    <div className="flex shrink-0 gap-4 overflow-x-auto pb-1">
      {tabs.map(({ id, name, Icon }) => (
        <button
          key={id ?? "all"}
          type="button"
          aria-pressed={id === selectedId}
          onClick={() => onSelect(id)}
          className={`flex shrink-0 items-center gap-2 rounded-full border px-6 py-3 font-medium ${
            id === selectedId ? "border-primary bg-primary text-white shadow-md" : "border-gray-200 text-ink hover:bg-surface"
          }`}
        >
          <Icon fontSize="small" />
          {name}
        </button>
      ))}
    </div>
  );
}