import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrease = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrease = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div className="flex flex-col sm:flex-row">
        <div className="w-full sm:w-40 h-40 bg-gray-50 flex items-center justify-center p-4">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
          />
        </div>

        <div className="flex-1 p-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1 mb-4 sm:mb-0">
              <h3 className="text-lg font-semibold text-slate-900 mb-1 group-hover:text-amber-600 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-sm text-gray-600 capitalize mb-2">{item.category}</p>
              <p className="text-xl font-bold text-amber-600">
                ${item.price.toFixed(2)}
              </p>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start space-y-0 sm:space-y-3">
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={handleDecrease}
                  className="bg-white hover:bg-amber-500 text-slate-900 p-2 rounded-md transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-4 py-1 font-semibold text-slate-900 min-w-[3rem] text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={handleIncrease}
                  className="bg-white hover:bg-amber-500 text-slate-900 p-2 rounded-md transition-all duration-300 hover:scale-110 shadow-sm"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                onClick={handleRemove}
                className="bg-red-50 hover:bg-red-500 text-red-600 hover:text-white px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-2 hover:scale-105 shadow-sm"
              >
                <Trash2 className="h-4 w-4" />
                <span>Remove</span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 font-medium">Subtotal:</span>
              <span className="text-xl font-bold text-slate-900">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
