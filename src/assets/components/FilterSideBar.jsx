import React from "react";

const FilterSidebar = ({ categories, selectedCategory, setCategory, priceRange, setPriceRange, resetFilters }) => {
  return (
    <aside className="w-full md:w-72 flex-shrink-0 px-2">
      <div className="bg-white p-5 rounded-xl border border-gray-100 sticky top-24">
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
          <span>⚡ Filters</span>
        </h2>

        {/* Category Filter */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 block">Category</label>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="category"
                  value={cat}
                  checked={selectedCategory === cat}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className={`capitalize text-sm ${selectedCategory === cat ? 'font-bold text-blue-600' : 'text-gray-600 group-hover:text-gray-900'}`}>
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Filter */}
        <div className="mb-6">
          <label className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3 block">
            Max Price: ${priceRange}
          </label>
          <input
            type="range"
            min="0"
            max="1000"
            step="10"
            value={priceRange}
            onChange={(e) => setPriceRange(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Reset Button */}
        <button
          onClick={resetFilters}
          className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-lg transition-colors"
        >
          Reset All
        </button>
      </div>
    </aside>
  );
};

export default FilterSidebar;