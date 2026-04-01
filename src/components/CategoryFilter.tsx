import { CATEGORIES } from "../constants";
import { cn } from "../lib/utils";
import * as Icons from "lucide-react";
import { motion } from "motion/react";

interface CategoryFilterProps {
  selectedCategory: string;
  onSelect: (categoryId: string) => void;
}

export function CategoryFilter({ selectedCategory, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide">
      {CATEGORIES.map((category) => {
        const Icon = (Icons as any)[category.icon] || Icons.LayoutGrid;
        const isActive = selectedCategory === category.id;

        return (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(category.id)}
            className={cn(
              "flex min-w-[100px] flex-col items-center gap-2 rounded-2xl p-4 transition-all duration-300",
              isActive
                ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30"
                : "bg-white text-gray-500 border border-gray-100 hover:bg-amber-50 hover:text-amber-500"
            )}
          >
            <div className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors",
              isActive ? "bg-white/20" : "bg-gray-50"
            )}>
              <Icon className="h-5 w-5" />
            </div>
            <span className="text-xs font-bold whitespace-nowrap">{category.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
