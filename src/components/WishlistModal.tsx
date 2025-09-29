import React from 'react';
import { X, ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types/Product';

interface WishlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

const WishlistModal: React.FC<WishlistModalProps> = ({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveFromWishlist,
  onAddToCart,
  onProductClick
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
              <Heart className="w-5 h-5 text-red-400" />
              <span>Wishlist</span>
            </h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-90 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {wishlistItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center animate-fade-in">
                <Heart className="w-16 h-16 text-gray-600 mb-4 animate-bounce" />
                <h3 className="text-lg font-medium text-white mb-2">Your wishlist is empty</h3>
                <p className="text-gray-400">Save your favorite jewelry pieces here!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {wishlistItems.map((item, index) => (
                  <div key={item.id} className="flex space-x-4 animate-slide-up" style={{animationDelay: `${index * 0.1}s`}}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg hover:scale-110 transition-transform duration-300 cursor-pointer"
                      onClick={() => onProductClick(item)}
                    />
                    
                    <div className="flex-1 min-w-0">
                      <h3 
                        className="text-sm font-medium text-white line-clamp-2 cursor-pointer hover:text-amber-400 transition-colors duration-300"
                        onClick={() => onProductClick(item)}
                      >
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-400 mt-1">{item.material}</p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-sm font-medium text-amber-400">
                          {formatPrice(item.price)}
                          {item.originalPrice && (
                            <span className="text-xs text-gray-500 line-through ml-2">
                              {formatPrice(item.originalPrice)}
                            </span>
                          )}
                        </p>
                        
                        <div className="flex space-x-2">
                          <button
                            onClick={() => onAddToCart(item)}
                            className="p-2 bg-amber-500 text-black rounded-full hover:bg-amber-400 transition-all duration-300 transform hover:scale-110"
                            title="Add to Cart"
                          >
                            <ShoppingCart className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => onRemoveFromWishlist(item.id)}
                            className="p-2 bg-red-500 text-white rounded-full hover:bg-red-400 transition-all duration-300 transform hover:scale-110"
                            title="Remove from Wishlist"
                          >
                            <X className="w-3 h-3" />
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
          {wishlistItems.length > 0 && (
            <div className="border-t border-gray-700 p-6 animate-slide-up">
              <p className="text-center text-gray-400 text-sm">
                {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} in your wishlist
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WishlistModal;