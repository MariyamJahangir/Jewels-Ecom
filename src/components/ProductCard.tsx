import React from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { Product } from '../types/Product';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onAddToCart, 
  onProductClick,
  onToggleWishlist,
  isInWishlist
}) => {
  const formatPrice = (price: number) => `₹${price.toLocaleString()}`;
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group cursor-pointer bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 border border-gray-700 animate-fade-in-up overflow-hidden">
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-t-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 group-hover:brightness-110"
          onClick={() => onProductClick(product)}
        />
        
        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium animate-pulse transform hover:scale-110 transition-transform duration-300">
            {discountPercentage}% OFF
          </div>
        )}

        {/* Wishlist Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className="absolute top-3 right-3 p-2 bg-gray-900/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-900 hover:scale-125 transform hover:rotate-12"
        >
          <Heart className={`w-4 h-4 transition-colors duration-300 ${
            isInWishlist ? 'text-red-400 fill-current' : 'text-gray-300 hover:text-red-400'
          }`} />
        </button>

        {/* Quick Add to Cart */}
        <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-full bg-amber-500 text-black py-2 px-4 rounded-lg hover:bg-amber-400 transition-all duration-300 flex items-center justify-center space-x-2 transform hover:scale-105 hover:shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="font-medium">Quick Add</span>
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4" onClick={() => onProductClick(product)}>
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-medium text-white line-clamp-2 flex-1 mr-2 group-hover:text-amber-400 transition-colors duration-300">
            {product.name}
          </h3>
          {!product.inStock && (
            <span className="text-xs text-red-400 font-medium whitespace-nowrap animate-pulse">
              Out of Stock
            </span>
          )}
        </div>

        <p className="text-sm text-gray-400 mb-3 line-clamp-1 group-hover:text-gray-300 transition-colors duration-300">{product.material}</p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-amber-400 group-hover:text-amber-300 transition-colors duration-300">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          <div className="text-xs text-amber-400 capitalize font-medium group-hover:text-amber-300 transition-colors duration-300">
            {product.category}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;