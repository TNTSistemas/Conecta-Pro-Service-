import { Plus, Trash2, Edit2, Check, X, Package, ShoppingBag, Users, TrendingUp, ChevronRight } from "lucide-react";
import { Product, Order } from "../types";
import React, { useState } from "react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface AdminPanelProps {
  products: Product[];
  orders: Order[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (id: string, product: Partial<Product>) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
}

export function AdminPanel({ products, orders, onAddProduct, onUpdateProduct, onDeleteProduct, onUpdateOrderStatus }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'stats'>('orders');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const [formData, setFormData] = useState<Omit<Product, 'id'>>({
    name: '',
    description: '',
    price: 0,
    category: 'hamburgers',
    image: '',
    available: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdateProduct(editingProduct.id, formData);
      setEditingProduct(null);
    } else {
      onAddProduct(formData);
      setIsAddingProduct(false);
    }
    setFormData({ name: '', description: '', price: 0, category: 'hamburgers', image: '', available: true });
  };

  const stats = [
    { name: 'Total de Vendas', value: 'R$ 1.250,00', icon: TrendingUp, color: 'bg-emerald-500' },
    { name: 'Pedidos Hoje', value: '12', icon: ShoppingBag, color: 'bg-amber-500' },
    { name: 'Produtos Ativos', value: products.length.toString(), icon: Package, color: 'bg-blue-500' },
    { name: 'Clientes Novos', value: '5', icon: Users, color: 'bg-purple-500' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border bg-white p-6 shadow-sm transition-all hover:shadow-md"
          >
            <div className={cn("mb-4 flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg", stat.color)}>
              <stat.icon className="h-6 w-6" />
            </div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">{stat.name}</p>
            <h3 className="mt-1 text-2xl font-black text-gray-900">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2 rounded-2xl bg-gray-100 p-1.5 shadow-inner w-fit">
        <button
          onClick={() => setActiveTab('orders')}
          className={cn(
            "rounded-xl px-6 py-2.5 text-sm font-bold transition-all",
            activeTab === 'orders' ? "bg-white text-amber-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
          )}
        >
          Pedidos
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={cn(
            "rounded-xl px-6 py-2.5 text-sm font-bold transition-all",
            activeTab === 'products' ? "bg-white text-amber-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
          )}
        >
          Produtos
        </button>
      </div>

      <AnimatePresence mode="wait">
        {(isAddingProduct || editingProduct) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg rounded-[40px] bg-white p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-black text-gray-900">
                  {editingProduct ? 'Editar Produto' : 'Novo Produto'}
                </h2>
                <button
                  onClick={() => {
                    setIsAddingProduct(false);
                    setEditingProduct(null);
                  }}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Nome</label>
                    <input
                      required
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Preço</label>
                    <input
                      required
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Descrição</label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    rows={3}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Categoria</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    >
                      <option value="hamburgers">Hambúrgueres</option>
                      <option value="pizzas">Pizzas</option>
                      <option value="drinks">Bebidas</option>
                      <option value="desserts">Sobremesas</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Imagem (URL)</label>
                    <input
                      required
                      type="url"
                      value={formData.image}
                      onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                      className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-amber-500 py-4 font-black text-white shadow-lg shadow-amber-500/30 transition-all hover:bg-amber-600 hover:shadow-xl active:scale-95"
                >
                  {editingProduct ? 'Salvar Alterações' : 'Criar Produto'}
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}

        {activeTab === 'orders' && (
          <motion.div
            key="orders"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="rounded-3xl border bg-white shadow-sm overflow-hidden"
          >
            <div className="border-b bg-gray-50/50 px-6 py-4">
              <h3 className="font-black text-gray-900">Gerenciar Pedidos</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b bg-gray-50/30 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <th className="px-6 py-4">Pedido</th>
                    <th className="px-6 py-4">Cliente</th>
                    <th className="px-6 py-4">Total</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {orders.map((order) => (
                    <tr key={order.id} className="transition-colors hover:bg-gray-50/50">
                      <td className="px-6 py-4 font-bold text-amber-600">#{order.id.slice(-4)}</td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-gray-900">{order.userName}</span>
                          <span className="text-xs text-gray-500">{order.userEmail}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-black">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(order.total)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider",
                          order.status === 'pending' ? "bg-amber-100 text-amber-700" :
                          order.status === 'preparing' ? "bg-blue-100 text-blue-700" :
                          order.status === 'delivering' ? "bg-purple-100 text-purple-700" :
                          order.status === 'completed' ? "bg-emerald-100 text-emerald-700" :
                          "bg-red-100 text-red-700"
                        )}>
                          {order.status === 'pending' ? 'Pendente' :
                           order.status === 'preparing' ? 'Preparando' :
                           order.status === 'delivering' ? 'Entregando' :
                           order.status === 'completed' ? 'Concluído' : 'Cancelado'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <select
                            value={order.status}
                            onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                            className="rounded-lg border border-gray-200 bg-white px-2 py-1 text-xs font-bold transition-all focus:border-amber-500 focus:ring-2 focus:ring-amber-500/10"
                          >
                            <option value="pending">Pendente</option>
                            <option value="preparing">Preparando</option>
                            <option value="delivering">Entregando</option>
                            <option value="completed">Concluído</option>
                            <option value="cancelled">Cancelado</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'products' && (
          <motion.div
            key="products"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-gray-900">Gerenciar Cardápio</h3>
              <button
                onClick={() => {
                  setFormData({ name: '', description: '', price: 0, category: 'hamburgers', image: '', available: true });
                  setIsAddingProduct(true);
                }}
                className="flex items-center gap-2 rounded-2xl bg-amber-500 px-6 py-3 font-black text-white shadow-lg shadow-amber-500/30 transition-all hover:bg-amber-600 hover:shadow-xl active:scale-95"
              >
                <Plus className="h-5 w-5" />
                Novo Produto
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <div key={product.id} className="group relative flex flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition-all hover:shadow-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="aspect-video w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h4 className="font-bold text-gray-900">{product.name}</h4>
                      <span className="text-sm font-black text-amber-600">
                        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.price)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2 mb-6">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setEditingProduct(product);
                            setFormData({
                              name: product.name,
                              description: product.description,
                              price: product.price,
                              category: product.category,
                              image: product.image,
                              available: product.available
                            });
                          }}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-all hover:bg-amber-50 hover:text-amber-500"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => onDeleteProduct(product.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-all hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Disponível</span>
                        <button
                          onClick={() => onUpdateProduct(product.id, { available: !product.available })}
                          className={cn(
                            "relative h-6 w-11 rounded-full transition-colors",
                            product.available ? "bg-emerald-500" : "bg-gray-200"
                          )}
                        >
                          <div className={cn(
                            "absolute top-1 left-1 h-4 w-4 rounded-full bg-white transition-transform",
                            product.available ? "translate-x-5" : "translate-x-0"
                          )} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
