import React, { useState, useEffect, useMemo } from "react";
import Navbar from "./assets/components/Navbar";
import CartDrawer from "./assets/components/CartDrawer";
import FilterSidebar from "./assets/components/FilterSideBar";
import { Loader2 } from "lucide-react";
import ProductCard from "./assets/components/ProductCard";
import UserProfile from "./assets/components/UserProfile";


function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState(1000);

  

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // for profile page purpose useState 
  const [currentView, setCurrentView] = useState("shop");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  
 const filteredProducts = useMemo(() => {
  return products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesPrice = product.price <= priceRange;

    // NEW: Check if title matches search query
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesPrice && matchesSearch;
  });
}, [products, selectedCategory, priceRange, searchQuery]); 
 
  const categories = ["all", ...new Set(products.map(p => p.category))];

  // Actions
  const addToCart = (product) => {
    setCart([...cart, product]);
    setIsCartOpen(true); // Auto open cart for better UX
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setPriceRange(1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
    <Navbar 
        cartCount={cart.length} 
        toggleCart={() => setIsCartOpen(true)} 
        onSearch={(text) => setSearchQuery(text)} 
        onProfileClick={() => setCurrentView("profile")} 
        onLogoClick={() => setCurrentView("shop")}
      />
      
      <CartDrawer
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        removeFromCart={removeFromCart}
      />

      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <FilterSidebar 
          categories={categories}
          selectedCategory={selectedCategory}
          setCategory={setSelectedCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          resetFilters={resetFilters}
        />
        

        {/* Main Grid */}
        <main className="flex-1">
          {loading ? (
            <div className="flex h-64 items-center justify-center text-blue-600">
              <Loader2 className="w-10 h-10 animate-spin" />
            </div>
          ) : (
            <>
              <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">
                  {selectedCategory === 'all' ? 'All Products' : <span className="capitalize">{selectedCategory}</span>}
                </h1>
                <span className="text-sm text-gray-500 font-medium">
                  Showing {filteredProducts.length} items
                </span>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} addToCart={addToCart} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed">
                  <p className="text-gray-500">No products found matching your criteria.</p>
                  <button onClick={resetFilters} className="text-blue-600 font-bold mt-2 hover:underline">Clear Filters</button>
                </div>
              )}
            </>
          )}
        </main>
        
      </div>
      {/* <UserProfile/> */}
    </div>
  );
}

export default App;