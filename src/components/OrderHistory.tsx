import { ShoppingBag, Clock, CheckCircle2, Truck, Package, ChevronRight, MapPin } from "lucide-react";
import { Order } from "../types";
import { cn } from "../lib/utils";
import { motion } from "motion/react";

interface OrderHistoryProps {
  orders: Order[];
}

export function OrderHistory({ orders }: OrderHistoryProps) {
  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gray-50 text-gray-300 shadow-inner">
          <ShoppingBag className="h-12 w-12" />
        </div>
        <h2 className="mb-2 text-2xl font-black text-gray-900">Nenhum pedido ainda</h2>
        <p className="max-w-xs text-gray-500">
          Você ainda não realizou nenhum pedido. Quando fizer, eles aparecerão aqui!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black text-amber-900">Meus Pedidos</h2>
      <div className="grid gap-6">
        {orders.map((order) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group relative overflow-hidden rounded-3xl border bg-white shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between border-b bg-gray-50/50 px-6 py-4 gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-amber-500 shadow-sm">
                  <Package className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pedido</span>
                  <span className="font-black text-gray-900">#{order.id.slice(-4)}</span>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Data</span>
                  <span className="text-sm font-bold text-gray-900">
                    {new Date(order.createdAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total</span>
                  <span className="text-lg font-black text-amber-600">
                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.total)}
                  </span>
                </div>
                <div className={cn(
                  "flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider shadow-sm",
                  order.status === 'pending' ? "bg-amber-100 text-amber-700" :
                  order.status === 'preparing' ? "bg-blue-100 text-blue-700" :
                  order.status === 'delivering' ? "bg-purple-100 text-purple-700" :
                  order.status === 'completed' ? "bg-emerald-100 text-emerald-700" :
                  "bg-red-100 text-red-700"
                )}>
                  {order.status === 'pending' ? <Clock className="h-3 w-3" /> :
                   order.status === 'completed' ? <CheckCircle2 className="h-3 w-3" /> :
                   <Truck className="h-3 w-3" />}
                  {order.status === 'pending' ? 'Pendente' :
                   order.status === 'preparing' ? 'Preparando' :
                   order.status === 'delivering' ? 'Entregando' :
                   order.status === 'completed' ? 'Concluído' : 'Cancelado'}
                </div>
              </div>
            </div>

            <div className="p-6">
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Itens</h3>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-3">
                          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gray-100 text-[10px] font-bold text-gray-600">
                            {item.quantity}x
                          </span>
                          <span className="text-gray-700">{item.name}</span>
                        </div>
                        <span className="font-bold text-gray-900">
                          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Entrega</h3>
                  <div className="flex items-start gap-3 rounded-2xl bg-gray-50 p-4">
                    <MapPin className="h-5 w-5 shrink-0 text-amber-500" />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Endereço</span>
                      <span className="text-sm text-gray-700 leading-relaxed">{order.address}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-2xl bg-amber-50 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-amber-500 shadow-sm">
                        <Clock className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-bold text-amber-900">Status do Pedido</span>
                    </div>
                    <ChevronRight className="h-5 w-5 text-amber-500" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
