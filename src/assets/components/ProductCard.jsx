import React from "react";

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="group bg-white rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden">
      {/* Image Area */}
      <div className="h-56 p-6 flex items-center justify-center bg-gray-50 relative">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-300"
        />
        {/* Quick Badge */}
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-bold px-2 py-1 rounded text-gray-600 uppercase">
          {product.category}
        </span>
      </div>

      {/* Content Area */}
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-gray-800 mb-1 leading-tight line-clamp-2" title={product.title}>
          {product.title}
        </h3>
        
        {/* Rating Mockup */}
        <div className="flex items-center gap-1 mb-4">
          <span className="text-yellow-400">★★★★☆</span>
          <span className="text-xs text-gray-400">({product.rating?.count || 120})</span>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-400 block">Price</span>
            <span className="text-xl font-bold text-gray-900">${product.price}</span>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="bg-gray-900 hover:bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-gray-200 active:scale-95"
          >
            Add +
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;