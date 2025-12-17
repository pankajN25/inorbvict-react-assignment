import React, { useState } from "react";
import { ShoppingCart, Search, Heart, User, Menu, X } from "lucide-react";

const Navbar = ({ cartCount, toggleCart, onSearch, onProfileClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const handleInputChange = (e) => {
    const text = e.target.value;
    setSearchValue(text);
    if (onSearch) {
      onSearch(text);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(searchValue);
  };

  // Helper to handle mobile clicks (navigate + close menu)
  const handleMobileNav = (action) => {
    if (action) action();
    setIsMobileMenuOpen(false); // Close menu after clicking
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 font-sans">
      {/* --- TOP ROW: Main Navbar --- */}
      <div className="container mx-auto px-4 h-20 flex justify-between items-center gap-8">
        
        {/* 1. BRAND LOGO */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-blue-400 rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-blue-200 shadow-lg">
            I
          </div>
          <div className="leading-tight hidden sm:block">
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Inorbvict</h1>
            <span className="text-xs text-gray-500 font-medium tracking-widest uppercase">Store</span>
          </div>
        </div>

        {/* 2. SEARCH BAR (Hidden on Mobile) */}
        <div className="hidden md:flex flex-1 max-w-2xl relative">
          <form onSubmit={handleSearchSubmit} className="w-full relative group">
            <input
              type="text"
              placeholder="Search for products, brands and more..."
              className="w-full bg-gray-100 border border-transparent group-hover:bg-white group-hover:border-blue-200 text-gray-700 py-3 pl-5 pr-12 rounded-full focus:outline-none focus:ring-4 focus:ring-blue-100 focus:bg-white transition-all duration-300"
              value={searchValue}
              onChange={handleInputChange}
            />
            <button 
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-blue-600 p-2 rounded-full text-white hover:bg-blue-700 transition-colors shadow-md"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* 3. ICONS & ACTIONS */}
        <div className="flex items-center gap-6">
          
          {/* Wishlist */}
          <button className="hidden md:flex flex-col items-center gap-1 text-gray-600 hover:text-red-500 transition group">
            <Heart className="w-6 h-6 group-hover:fill-red-500 transition-transform group-active:scale-95" />
            <span className="text-xs font-semibold">Wishlist</span>
          </button>

          {/* User Account (Desktop) */}
          <button 
            onClick={onProfileClick} 
            className="hidden md:flex flex-col items-center gap-1 text-gray-600 hover:text-blue-600 transition group"
          >
            <User className="w-6 h-6 group-hover:fill-blue-100" />
            <span className="text-xs font-semibold">Profile</span>
          </button>

          {/* Cart Icon */}
          <button 
            onClick={toggleCart} 
            className="relative p-2 text-gray-700 hover:bg-blue-50 rounded-full transition-colors group"
          >
            <ShoppingCart className="w-7 h-7" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm group-hover:scale-110 transition-transform">
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* --- MOBILE SEARCH BAR (Visible only on Mobile) --- */}
      <div className="md:hidden px-4 pb-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-gray-100 text-gray-700 py-3 pl-10 pr-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchValue}
            onChange={handleInputChange}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>
      </div>

      {/* --- MOBILE MENU DROPDOWN --- */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl z-40">
          <div className="flex flex-col p-4 gap-4 text-gray-700 font-medium">
            
            {/* FIX: Changed <a> to <button> and added onClick */}
            <button 
              onClick={() => handleMobileNav(onProfileClick)}
              className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-left"
            >
              <User className="w-5 h-5 text-blue-600" /> My Profile
            </button>

            <button className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-left">
              <Heart className="w-5 h-5 text-red-500" /> Wishlist
            </button>
            
            <button className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg text-left">
              <span className="w-5 h-5 flex items-center justify-center font-bold text-gray-400">?</span> Help Center
            </button>
            
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;