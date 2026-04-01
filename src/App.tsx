import { Routes, Route, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { PageLayout } from "./components/PageLayout";
import { ProductCard } from "./components/ProductCard";
import { CategoryFilter } from "./components/CategoryFilter";
import { Cart } from "./components/Cart";
import { AdminPanel } from "./components/AdminPanel";
import { OrderHistory } from "./components/OrderHistory";
import { CATEGORIES, SAMPLE_PRODUCTS } from "./constants";
import { Product, CartItem, Order, UserProfile, Category } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { 
  auth, db, googleProvider, githubProvider, signInWithPopup, signOut, onAuthStateChanged, 
  collection, onSnapshot, query, where, orderBy, addDoc, doc, setDoc, getDoc, updateDoc, deleteDoc,
  handleFirestoreError, OperationType 
} from "./firebase";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>(CATEGORIES);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const navigate = useNavigate();

  // Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        try {
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            setUser(userDoc.data() as UserProfile);
          } else {
            // Create new user profile
            const newProfile: UserProfile = {
              uid: firebaseUser.uid,
              displayName: firebaseUser.displayName || 'Usuário',
              email: firebaseUser.email || '',
              photoURL: firebaseUser.photoURL || '',
              role: firebaseUser.email === 'claudiotinti@gmail.com' ? 'admin' : 'user'
            };
            await setDoc(userDocRef, newProfile);
            setUser(newProfile);
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, `users/${firebaseUser.uid}`);
        }
      } else {
        setUser(null);
      }
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // Products Listener
  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('name'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedProducts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setProducts(fetchedProducts);
      
      // Seed if empty (for demo purposes)
      if (fetchedProducts.length === 0 && isAuthReady && user?.role === 'admin') {
        SAMPLE_PRODUCTS.forEach(async (p) => {
          try {
            const { id, ...data } = p;
            await setDoc(doc(db, 'products', id), data);
          } catch (e) {
            console.error("Error seeding products", e);
          }
        });
      }
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'products');
    });
    return () => unsubscribe();
  }, [isAuthReady, user]);

  // Orders Listener
  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }

    let q;
    if (user.role === 'admin') {
      q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    } else {
      q = query(collection(db, 'orders'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
    }

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Order)));
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'orders');
    });
    return () => unsubscribe();
  }, [user]);

  const handleLogin = async (providerType: 'google' | 'github' = 'google') => {
    try {
      const provider = providerType === 'google' ? googleProvider : githubProvider;
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login error", error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Logout error", error);
    }
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item =>
          item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
        );
      }
      return prev.filter(item => item.id !== productId);
    });
  };

  const updateCartQuantity = (productId: string, delta: number) => {
    if (delta > 0) {
      const product = products.find(p => p.id === productId);
      if (product) addToCart(product);
    } else {
      removeFromCart(productId);
    }
  };

  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);

  const handleCheckout = async (address: string, paymentMethod: string) => {
    if (!user) {
      handleLogin();
      return;
    }

    const newOrderData = {
      userId: user.uid,
      userName: user.displayName,
      userEmail: user.email,
      items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0) + 5,
      status: 'pending',
      address,
      paymentMethod,
      createdAt: Date.now(),
    };

    try {
      await addDoc(collection(db, 'orders'), newOrderData);
      setCart([]);
      setIsCheckoutSuccess(true);
      setTimeout(() => {
        setIsCheckoutSuccess(false);
        navigate("/orders");
      }, 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'orders');
    }
  };

  const filteredProducts = selectedCategory === "all"
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Header
        cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />

      <main className="container mx-auto px-4 py-8">
        <AnimatePresence>
          {isCheckoutSuccess && (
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
                className="w-full max-w-sm rounded-[40px] bg-white p-8 text-center shadow-2xl"
              >
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-500 shadow-inner">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
                  >
                    <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                </div>
                <h2 className="mb-2 text-2xl font-black text-gray-900">Pedido Realizado!</h2>
                <p className="text-sm text-gray-500">
                  Seu pedido foi enviado para a cozinha. Você será redirecionado para acompanhar o status.
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <Routes>
          <Route path="/" element={
            <PageLayout>
              <div className="space-y-12">
                <section className="relative overflow-hidden rounded-[40px] bg-amber-500 p-8 text-white md:p-16">
                  <div className="relative z-10 max-w-2xl">
                    <motion.h1
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="mb-6 text-4xl font-black leading-tight md:text-6xl"
                    >
                      O melhor sabor, <br />
                      entregue na sua <span className="text-amber-900">porta.</span>
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 }}
                      className="mb-8 text-lg font-medium text-amber-100"
                    >
                      Peça agora os melhores hambúrgueres, pizzas e sobremesas da região com entrega rápida e segura.
                    </motion.p>
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="rounded-2xl bg-white px-8 py-4 font-black text-amber-600 shadow-xl shadow-amber-900/10 transition-all hover:scale-105 active:scale-95"
                    >
                      Ver Cardápio
                    </motion.button>
                  </div>
                  <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full bg-amber-400/30 blur-3xl" />
                  <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-amber-600/20 blur-3xl" />
                </section>

                <section className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-black text-amber-900">Categorias</h2>
                    <button className="text-sm font-bold text-amber-500 hover:underline">Ver todas</button>
                  </div>
                  <CategoryFilter
                    selectedCategory={selectedCategory}
                    onSelect={setSelectedCategory}
                  />
                </section>

                <section className="space-y-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-black text-amber-900">Destaques</h2>
                    <div className="flex gap-2">
                      <div className="h-2 w-8 rounded-full bg-amber-500" />
                      <div className="h-2 w-2 rounded-full bg-gray-200" />
                      <div className="h-2 w-2 rounded-full bg-gray-200" />
                    </div>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredProducts.map((product) => (
                      <div key={product.id}>
                        <ProductCard
                          product={product}
                          quantity={cart.find(item => item.id === product.id)?.quantity || 0}
                          onAdd={addToCart}
                          onRemove={removeFromCart}
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </PageLayout>
          } />

          <Route path="/cart" element={
            <PageLayout>
              <div className="space-y-8">
                <h1 className="text-3xl font-black text-amber-900">Meu Carrinho</h1>
                <Cart
                  items={cart}
                  onUpdateQuantity={updateCartQuantity}
                  onRemove={removeFromCart}
                  onCheckout={handleCheckout}
                  user={user}
                />
              </div>
            </PageLayout>
          } />

          <Route path="/orders" element={
            <PageLayout>
              <OrderHistory orders={orders} />
            </PageLayout>
          } />

          <Route path="/admin" element={
            <PageLayout>
              {user?.role === 'admin' ? (
                <AdminPanel
                  products={products}
                  orders={orders}
                  onAddProduct={async (p) => {
                    try {
                      await addDoc(collection(db, 'products'), { ...p, available: true });
                    } catch (e) {
                      handleFirestoreError(e, OperationType.CREATE, 'products');
                    }
                  }}
                  onUpdateProduct={async (id, p) => {
                    try {
                      await updateDoc(doc(db, 'products', id), p);
                    } catch (e) {
                      handleFirestoreError(e, OperationType.UPDATE, `products/${id}`);
                    }
                  }}
                  onDeleteProduct={async (id) => {
                    try {
                      await deleteDoc(doc(db, 'products', id));
                    } catch (e) {
                      handleFirestoreError(e, OperationType.DELETE, `products/${id}`);
                    }
                  }}
                  onUpdateOrderStatus={async (id, status) => {
                    try {
                      await updateDoc(doc(db, 'orders', id), { status });
                    } catch (e) {
                      handleFirestoreError(e, OperationType.UPDATE, `orders/${id}`);
                    }
                  }}
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <h2 className="text-2xl font-black text-red-600">Acesso Negado</h2>
                  <p className="text-gray-500">Você não tem permissão para acessar esta página.</p>
                </div>
              )}
            </PageLayout>
          } />
        </Routes>
      </main>

      <footer className="mt-20 border-t bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white font-bold shadow-lg">
                  Q
                </div>
                <span className="text-lg font-bold tracking-tight text-amber-900">
                  QueroUm <span className="text-amber-500">Gold</span>
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                O melhor delivery da cidade, focado em qualidade e rapidez para você aproveitar cada momento.
              </p>
            </div>
            <div>
              <h4 className="mb-4 font-bold text-gray-900">Links Rápidos</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><Link to="/" className="hover:text-amber-500">Início</Link></li>
                <li><Link to="/orders" className="hover:text-amber-500">Meus Pedidos</Link></li>
                <li><Link to="/cart" className="hover:text-amber-500">Carrinho</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-bold text-gray-900">Suporte</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li><a href="#" className="hover:text-amber-500">Ajuda</a></li>
                <li><a href="#" className="hover:text-amber-500">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-amber-500">Privacidade</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4 font-bold text-gray-900">Redes Sociais</h4>
              <div className="flex gap-4">
                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:text-white transition-all cursor-pointer">
                  <span className="font-bold">IG</span>
                </div>
                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:text-white transition-all cursor-pointer">
                  <span className="font-bold">FB</span>
                </div>
                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-amber-500 hover:text-white transition-all cursor-pointer">
                  <span className="font-bold">TW</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 text-center text-xs text-gray-400">
            © 2026 QueroUm Gold Delivery. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}
