import React from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types/Product';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: () => void;
  totalPrice: number;
}

const Cart: React.FC<CartProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  totalPrice
}) => {
  if (!isOpen) return null;

  const formatPrice = (price: number) => `₹${price.toLocaleString()}`;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 animate-fade-in">
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-gray-900 shadow-xl transform animate-slide-in-right border-l border-gray-700">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-700">
            <h2 className="text-lg font-semibold flex items-center space-x-2 text-white">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <span>Shopping Cart</span>
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-90 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
                <ShoppingBag className="w-16 h-16 text-gray-600 mb-4 animate-bounce" />
                <h3 className="text-lg font-medium text-white mb-2">Your cart is empty</h3>
                <p className="text-gray-400">Add some beautiful jewelry to get started!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item, index) => (
                  <div key={item.id} className="flex space-x-4 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg hover:scale-110 transition-transform duration-300"
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-white line-clamp-2">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">{item.material}</p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 border border-gray-600 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium w-8 text-center animate-pulse text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 border border-gray-600 rounded-full flex items-center justify-center hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-sm font-medium text-amber-400 animate-pulse">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-xs text-red-400 hover:text-red-300 transition-all duration-300 transform hover:scale-110"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-700 p-6 space-y-4 animate-slide-up">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-white">Total:</span>
                <span className="text-xl font-bold text-amber-400 animate-pulse">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              
              <button
                onClick={onCheckout}
                className="w-full bg-amber-500 text-black py-3 px-6 rounded-lg font-medium hover:bg-amber-400 transition-all duration-300 transform hover:scale-105 hover:shadow-xl animate-pulse"
              >
                Checkout via WhatsApp
              </button>
              
              <p className="text-xs text-gray-400 text-center">
                You'll be redirected to WhatsApp to complete your purchase
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;