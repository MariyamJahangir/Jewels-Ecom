import { useState, useMemo } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import ProductGrid from './components/ProductGrid';
import ProductModal from './components/ProductModal';
import Cart from './components/Cart';
import WishlistModal from './components/WishlistModal';
import { products, categories } from './data/products';
import { Product } from './types/Product';
import { useCart } from './hooks/useCart';
import { useWishlist } from './hooks/useWishlist';
import { sendToWhatsApp } from './utils/whatsapp';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems
  } = useCart();

  const {
    wishlistItems,
    toggleWishlist,
    isInWishlist,
    getWishlistCount
  } = useWishlist();

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = searchTerm === '' || 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  const featuredProducts = useMemo(() => {
    return products.filter(product => product.featured);
  }, []);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    addToCart(product, quantity);
  };

  const handleBuyNow = (product: Product, quantity: number = 1) => {
    const orderItems = [{ product, quantity }];
    sendToWhatsApp(orderItems);
    setIsProductModalOpen(false);
  };

  const handleCartCheckout = () => {
    if (cartItems.length > 0) {
      sendToWhatsApp(cartItems);
      clearCart();
      setIsCartOpen(false);
    }
  };

  const closeProductModal = () => {
    setIsProductModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header
        cartItemsCount={getTotalItems()}
        wishlistCount={getWishlistCount()}
        onCartOpen={() => setIsCartOpen(true)}
        onWishlistOpen={() => setIsWishlistOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <Hero />

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* Featured Products Section */}
      {searchTerm === '' && selectedCategory === 'all' && (
        <section className="bg-gray-800 py-16 border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-amber-400 mb-4">Featured Collection</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Discover our most popular and exquisite jewelry pieces, carefully selected for their beauty and craftsmanship.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <div key={product.id} className="relative">
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white px-3 py-1 rounded-full text-xs font-medium z-10">
                    Featured
                  </div>
                  <div className="transform hover:scale-105 transition-transform duration-200">
                    {/* Product card content would go here */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Products Grid */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-white">
              {searchTerm ? `Search Results for "${searchTerm}"` : 
               selectedCategory === 'all' ? 'All Products' : 
               categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-amber-400">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </p>
          </div>
        </div>
        
        <ProductGrid
          products={filteredProducts}
          onAddToCart={handleAddToCart}
          onProductClick={handleProductClick}
        onToggleWishlist={toggleWishlist}
        isInWishlist={isInWishlist}
        />
      </section>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={closeProductModal}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
     onToggleWishlist={toggleWishlist}
     isInWishlist={selectedProduct ? isInWishlist(selectedProduct.id) : false}
      />

      {/* Wishlist Modal */}
      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveFromWishlist={(productId) => {
          const product = products.find(p => p.id === productId);
          if (product) toggleWishlist(product);
        }}
        onAddToCart={handleAddToCart}
        onProductClick={handleProductClick}
      />

      {/* Cart */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCartCheckout}
        totalPrice={getTotalPrice()}
      />
    </div>
  );
}

export default App;