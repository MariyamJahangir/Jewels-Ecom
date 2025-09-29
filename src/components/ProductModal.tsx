import React, { useState } from 'react';
import { X, ShoppingCart, Heart, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types/Product';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  isInWishlist: boolean;
}

const ProductModal: React.FC<ProductModalProps> = ({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isInWishlist
}) => {
  const [quantity, setQuantity] = useState(1);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen || !product) return null;

  const formatPrice = (price: number) => `₹${price.toLocaleString()}`;
  const discountPercentage = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-gray-900 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in transform border border-gray-700">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <h2 className="text-xl font-semibold text-white">Product Details</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-90 text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 p-6">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative">
              <img
                src={product.images[currentImageIndex] || product.image}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg transition-all duration-500 hover:scale-105"
              />
              
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-900/80 hover:bg-gray-900 p-2 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg text-white"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-900/80 hover:bg-gray-900 p-2 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg text-white"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              {discountPercentage > 0 && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium animate-pulse">
                  {discountPercentage}% OFF
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto">
                {product.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className={`w-16 h-16 object-cover rounded cursor-pointer border-2 transition-all duration-300 hover:scale-110 ${
                      index === currentImageIndex ? 'border-amber-500 shadow-lg' : 'border-gray-600 hover:border-amber-400'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-white mb-2 animate-slide-up">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-2 mb-4 animate-slide-up" style={{animationDelay: '0.1s'}}>
                <div className="flex text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-current hover:scale-125 transition-transform duration-300" />
                  ))}
                </div>
                <span className="text-sm text-gray-400">(4.8) 124 Reviews</span>
              </div>

              <div className="flex items-center space-x-3 mb-4 animate-slide-up" style={{animationDelay: '0.2s'}}>
                <span className="text-3xl font-bold text-amber-400 animate-pulse">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>

              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                product.inStock 
                  ? 'bg-green-900 text-green-400' 
                  : 'bg-red-900 text-red-400'
              }`}>
                {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-white mb-2">Description</h3>
              <p className="text-gray-300 leading-relaxed">{product.description}</p>
            </div>

            <div>
              <h3 className="font-medium text-white mb-2">Material</h3>
              <p className="text-gray-300">{product.material}</p>
            </div>

            <div>
              <h3 className="font-medium text-white mb-2">Category</h3>
              <span className="inline-block bg-amber-900 text-amber-400 px-3 py-1 rounded-full text-sm capitalize font-medium">
                {product.category}
              </span>
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="font-medium text-white mb-2">Quantity</h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border border-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 text-white"
                >
                  -
                </button>
                <span className="text-lg font-medium w-8 text-center animate-pulse text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border border-gray-600 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-all duration-300 transform hover:scale-110 text-white"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <div className="flex space-x-3">
                <button
                  onClick={() => onAddToCart(product, quantity)}
                  disabled={!product.inStock}
                  className="flex-1 bg-gray-700 text-amber-400 py-3 px-6 rounded-lg font-medium hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center space-x-2 border border-gray-600 transform hover:scale-105 hover:shadow-lg"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
                
                <button 
                  onClick={() => onToggleWishlist(product)}
                  className="p-3 border border-amber-500 rounded-lg hover:bg-gray-800 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
                >
                  <Heart className={`w-5 h-5 transition-colors duration-300 ${
                    isInWishlist ? 'text-red-400 fill-current' : 'text-gray-400 hover:text-red-400'
                  }`} />
                </button>
              </div>
              
              <button
                onClick={() => onBuyNow(product, quantity)}
                disabled={!product.inStock}
                className="w-full bg-amber-500 text-black py-3 px-6 rounded-lg font-medium hover:bg-amber-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 hover:shadow-xl animate-pulse"
              >
                Buy Now via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;