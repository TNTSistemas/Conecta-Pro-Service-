import { Plus, Minus, ShoppingCart } from "lucide-react";
import { Product } from "../types";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

export interface ProductCardProps {
  product: Product;
  quantity: number;
  onAdd: (product: Product) => void;
  onRemove: (productId: string) => void;
}

export function ProductCard({ product, quantity, onAdd, onRemove }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <div className="absolute bottom-3 right-3 flex items-center gap-2 opacity-0 transition-all translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
          <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow-lg">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="font-bold text-gray-900 line-clamp-1">{product.name}</h3>
          {!product.available && (
            <span className="shrink-0 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-600">
              Esgotado
            </span>
          )}
        </div>
        <p className="mb-6 text-sm text-gray-500 line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-lg font-black text-amber-600">
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
          </span>

          {quantity > 0 ? (
            <div className="flex items-center gap-3 rounded-full bg-amber-100 p-1 shadow-inner">
              <button
                onClick={() => onRemove(product.id)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-amber-600 shadow-sm transition-all hover:bg-amber-500 hover:text-white active:scale-90"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-4 text-center text-sm font-bold text-amber-900">{quantity}</span>
              <button
                onClick={() => onAdd(product)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white shadow-sm transition-all hover:bg-amber-600 active:scale-90"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onAdd(product)}
              disabled={!product.available}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full transition-all active:scale-90",
                product.available
                  ? "bg-amber-500 text-white shadow-md hover:bg-amber-600 hover:shadow-lg"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              )}
            >
              <Plus className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
