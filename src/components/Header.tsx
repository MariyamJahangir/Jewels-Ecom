import React from 'react';
import { ShoppingCart, Heart, Search, Menu } from 'lucide-react';

interface HeaderProps {
  cartItemsCount: number;
  wishlistCount: number;
  onCartOpen: () => void;
  onWishlistOpen: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const Header: React.FC<HeaderProps> = ({ 
  cartItemsCount, 
  wishlistCount,
  onCartOpen, 
  onWishlistOpen,
  searchTerm, 
  onSearchChange 
}) => {
  return (
    <header className="bg-gray-900 shadow-sm sticky top-0 z-50 border-b border-amber-600 backdrop-blur-md bg-opacity-95 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-amber-400 hover:text-amber-300 transition-colors duration-300 cursor-pointer transform hover:scale-105">
              ✨ Bella Jewels
            </h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:block flex-1 max-w-md mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search jewelry..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none bg-gray-800 text-white placeholder-gray-400 transition-all duration-300 hover:shadow-md focus:shadow-lg"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {/* Mobile Search */}
            <button className="md:hidden p-2 text-amber-400 hover:text-amber-300 transition-all duration-300 hover:bg-gray-800 rounded-full transform hover:scale-110">
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist */}
            <button 
              onClick={onWishlistOpen}
              className="relative p-2 text-amber-400 hover:text-red-400 transition-all duration-300 hover:bg-gray-800 rounded-full transform hover:scale-110 hover:rotate-12"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button 
              onClick={onCartOpen}
              className="relative p-2 text-amber-400 hover:text-red-400 transition-all duration-300 hover:bg-gray-800 rounded-full transform hover:scale-110 hover:rotate-12"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-black text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Mobile Menu */}
            <button className="md:hidden p-2 text-amber-400 hover:text-amber-300 transition-all duration-300 hover:bg-gray-800 rounded-full transform hover:scale-110">
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search jewelry..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-600 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none bg-gray-800 text-white placeholder-gray-400 transition-all duration-300 hover:shadow-md focus:shadow-lg"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;