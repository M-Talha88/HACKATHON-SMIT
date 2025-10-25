import { Link } from 'react-router-dom';
import { ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Header = () => {
  const { getCartCount } = useCart();
  const cartCount = getCartCount();

  return (
    <header className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <Link to="/" className="flex items-center space-x-2 group">
            <Store className="h-7 w-7 sm:h-8 sm:w-8 text-amber-400 group-hover:text-amber-300 transition-colors duration-300" />
            <span className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-300 transition-colors duration-300">
              EliteStore
            </span>
          </Link>

          <div className="flex items-center space-x-4 sm:space-x-8">
            <Link
              to="/"
              className="text-gray-300 hover:text-amber-400 px-3 py-2 rounded-md text-sm sm:text-base font-medium transition-all duration-300 hover:bg-slate-700/50"
            >
              Home
            </Link>
            <Link
              to="/cart"
              className="relative flex items-center space-x-1 sm:space-x-2 text-gray-300 hover:text-amber-400 px-3 py-2 rounded-md text-sm sm:text-base font-medium transition-all duration-300 hover:bg-slate-700/50"
            >
              <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-900 text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              to="/checkout"
              className="bg-amber-500 text-slate-900 hover:bg-amber-400 px-4 py-2 rounded-md text-sm sm:text-base font-semibold transition-all duration-300 shadow-md hover:shadow-amber-500/50 hover:scale-105"
            >
              Checkout
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
