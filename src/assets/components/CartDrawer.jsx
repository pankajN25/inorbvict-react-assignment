import React from "react";
import { X, Trash2 } from "lucide-react";

const CartDrawer = ({ isOpen, onClose, cart, removeFromCart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        
        {/* Header */}
        <div className="p-5 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold">Your Cart ({cart.length})</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 h-[calc(100vh-200px)]">
          {cart.length === 0 ? (
            <div className="text-center text-gray-500 mt-20">Your cart is empty.</div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="flex gap-4 p-3 border rounded-lg hover:bg-gray-50">
                <img src={item.image} alt={item.title} className="w-16 h-16 object-contain bg-white p-1" />
                <div className="flex-1">
                  <h4 className="text-sm font-semibold line-clamp-1">{item.title}</h4>
                  <p className="text-blue-600 font-bold mt-1">${item.price}</p>
                </div>
                <button onClick={() => removeFromCart(index)} className="text-red-400 hover:text-red-600 self-center p-2">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-5 border-t bg-gray-50 absolute bottom-0 w-full">
          <div className="flex justify-between items-center mb-4 text-lg font-bold">
            <span>Total:</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            Checkout Now
          </button>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;