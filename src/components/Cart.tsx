import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, MapPin, CreditCard, ChevronRight } from "lucide-react";
import { CartItem } from "../types";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onCheckout: (address: string, paymentMethod: string) => void;
  user: any;
}

export function Cart({ items, onUpdateQuantity, onRemove, onCheckout, user }: CartProps) {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = 5.00;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-amber-50 text-amber-500 shadow-inner">
          <ShoppingBag className="h-12 w-12" />
        </div>
        <h2 className="mb-2 text-2xl font-black text-amber-900">Seu carrinho está vazio</h2>
        <p className="max-w-xs text-gray-500">
          Parece que você ainda não adicionou nada ao seu pedido. Que tal dar uma olhada no nosso cardápio?
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 flex items-center gap-3 text-xl font-black text-amber-900">
            <ShoppingBag className="h-6 w-6 text-amber-500" />
            Itens do Pedido
          </h2>
          <div className="space-y-6">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-4 rounded-2xl border border-gray-50 p-3 transition-colors hover:bg-gray-50/50"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl object-cover shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <p className="text-xs text-gray-500 line-clamp-1">{item.description}</p>
                    <span className="mt-1 text-sm font-black text-amber-600">
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price)}
                    </span>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <div className="flex items-center gap-3 rounded-full bg-gray-100 p-1 shadow-inner">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-amber-600 shadow-sm transition-all hover:bg-amber-500 hover:text-white active:scale-90"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-4 text-center text-xs font-bold text-amber-900">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-white shadow-sm transition-all hover:bg-amber-600 active:scale-90"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 flex items-center gap-3 text-xl font-black text-amber-900">
            <MapPin className="h-6 w-6 text-amber-500" />
            Endereço de Entrega
          </h2>
          <div className="relative">
            <input
              type="text"
              placeholder="Digite seu endereço completo..."
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm transition-all focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
            />
            <MapPin className="absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 flex items-center gap-3 text-xl font-black text-amber-900">
            <CreditCard className="h-6 w-6 text-amber-500" />
            Resumo
          </h2>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Taxa de entrega</span>
              <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(deliveryFee)}</span>
            </div>
            <div className="border-t pt-4 flex justify-between text-lg font-black text-amber-900">
              <span>Total</span>
              <span>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(total + deliveryFee)}</span>
            </div>
          </div>

          <div className="mt-8 space-y-4">
            <h3 className="text-sm font-bold text-gray-900">Forma de Pagamento</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex flex-col items-center gap-2 rounded-2xl border-2 border-amber-500 bg-amber-50 p-4 text-amber-600 transition-all">
                <CreditCard className="h-6 w-6" />
                <span className="text-xs font-bold">Cartão</span>
              </button>
              <button className="flex flex-col items-center gap-2 rounded-2xl border-2 border-transparent bg-gray-50 p-4 text-gray-500 transition-all hover:bg-gray-100">
                <div className="h-6 w-6 flex items-center justify-center font-black text-lg">P</div>
                <span className="text-xs font-bold">Pix</span>
              </button>
            </div>
          </div>

          <button
            onClick={() => onCheckout("Endereço Teste", "Cartão")}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-4 font-black text-white shadow-lg shadow-amber-500/30 transition-all hover:bg-amber-600 hover:shadow-xl active:scale-[0.98]"
          >
            Finalizar Pedido
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>

        <div className="rounded-3xl bg-amber-900 p-6 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold">Tempo estimado</h3>
            <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-bold">30-45 min</span>
          </div>
          <p className="text-xs text-amber-200 leading-relaxed">
            Seu pedido será preparado com todo carinho e entregue o mais rápido possível.
          </p>
          <div className="mt-6 flex items-center gap-3 text-sm font-bold text-amber-400">
            Ver políticas de entrega
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </div>
  );
}
