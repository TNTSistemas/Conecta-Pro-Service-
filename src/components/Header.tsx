import { ShoppingCart, User, Menu, X, LogOut, LayoutDashboard, History } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface HeaderProps {
  cartCount: number;
  user: any; // Replace with proper user type
  onLogin: (provider: 'google' | 'github') => void;
  onLogout: () => void;
}

export function Header({ cartCount, user, onLogin, onLogout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginMenuOpen, setIsLoginMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Início', path: '/', icon: Menu },
    { name: 'Meus Pedidos', path: '/orders', icon: History },
  ];

  if (user?.role === 'admin') {
    navItems.push({ name: 'Painel Admin', path: '/admin', icon: LayoutDashboard });
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-4">
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500 text-white font-bold text-xl shadow-lg">
              Q
            </div>
            <span className="hidden text-xl font-bold tracking-tight text-amber-900 sm:block">
              QueroUm <span className="text-amber-500">Gold</span>
            </span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-amber-500",
                location.pathname === item.path ? "text-amber-500" : "text-gray-600"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative p-2 text-gray-600 hover:text-amber-500 transition-colors">
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-white shadow-sm">
                {cartCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-3">
              <img
                src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`}
                alt={user.displayName}
                className="h-8 w-8 rounded-full border-2 border-amber-500/20"
              />
              <button
                onClick={onLogout}
                className="hidden sm:flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-500 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sair
              </button>
            </div>
          ) : (
            <div className="relative">
              <button
                onClick={() => setIsLoginMenuOpen(!isLoginMenuOpen)}
                className="flex items-center gap-2 rounded-full bg-amber-500 px-4 py-2 text-sm font-bold text-white shadow-md hover:bg-amber-600 transition-all active:scale-95"
              >
                <User className="h-4 w-4" />
                Entrar
              </button>

              <AnimatePresence>
                {isLoginMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border bg-white shadow-xl"
                  >
                    <button
                      onClick={() => {
                        onLogin('google');
                        setIsLoginMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-500">G</div>
                      Google
                    </button>
                    <button
                      onClick={() => {
                        onLogin('github');
                        setIsLoginMenuOpen(false);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-white">GH</div>
                      GitHub
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b shadow-lg animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-4 gap-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg text-sm font-medium transition-colors",
                  location.pathname === item.path ? "bg-amber-50/50 text-amber-500" : "text-gray-600 hover:bg-gray-50"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
            {user ? (
              <button
                onClick={() => {
                  onLogout();
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-3 p-3 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                Sair
              </button>
            ) : (
              <div className="flex flex-col gap-2 p-2">
                <p className="px-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Entrar com</p>
                <button
                  onClick={() => {
                    onLogin('google');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-3 p-3 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-100 text-red-500 text-[10px]">G</div>
                  Google
                </button>
                <button
                  onClick={() => {
                    onLogin('github');
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-3 p-3 rounded-xl text-sm font-bold text-gray-700 hover:bg-gray-50"
                >
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-white text-[10px]">GH</div>
                  GitHub
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
