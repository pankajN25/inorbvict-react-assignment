import React, { useState } from "react";
import { User, Package, MapPin, CreditCard, LogOut, Camera, Edit2 } from "lucide-react";

const UserProfile = () => {
  const [activeTab, setActiveTab] = useState("orders");

  // Dummy Data for UI
  const user = {
    name: "Pankaj Sharma",
    email: "pankaj@example.com",
    phone: "+91 98765 43210",
    avatar: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop",
    stats: {
      totalOrders: 24,
      pending: 2,
      wishlist: 15
    }
  };

  const orders = [
    { id: "#ORD-9921", date: "Dec 15, 2023", status: "Delivered", total: "$120.50", items: 3 },
    { id: "#ORD-9920", date: "Dec 10, 2023", status: "Shipped", total: "$55.00", items: 1 },
    { id: "#ORD-9918", date: "Nov 28, 2023", status: "Processing", total: "$210.00", items: 5 },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* --- LEFT SIDEBAR (Navigation) --- */}
        <aside className="w-full md:w-1/4">
          {/* User Small Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center mb-6">
            <div className="relative mb-4 group cursor-pointer">
              <img 
                src={user.avatar} 
                alt="Profile" 
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-md"
              />
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="text-white w-6 h-6" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-gray-800">{user.name}</h2>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>

          {/* Navigation Menu */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <nav className="flex flex-col">
              <button 
                onClick={() => setActiveTab("orders")}
                className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'orders' ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <Package className="w-5 h-5" /> My Orders
              </button>
              <button 
                onClick={() => setActiveTab("profile")}
                className={`flex items-center gap-3 px-6 py-4 text-sm font-medium transition-colors ${activeTab === 'profile' ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <User className="w-5 h-5" /> Account Settings
              </button>
              <button className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                <MapPin className="w-5 h-5" /> Saved Addresses
              </button>
              <button className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                <CreditCard className="w-5 h-5" /> Payment Methods
              </button>
              <button className="flex items-center gap-3 px-6 py-4 text-sm font-medium text-red-500 hover:bg-red-50 transition-colors mt-2 border-t">
                <LogOut className="w-5 h-5" /> Log Out
              </button>
            </nav>
          </div>
        </aside>

        {/* --- RIGHT CONTENT AREA --- */}
        <main className="flex-1">
          
          {/* Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">
                {user.stats.totalOrders}
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase">Total Orders</p>
                <p className="font-bold text-gray-800">Lifetime</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center font-bold text-xl">
                {user.stats.pending}
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase">Pending</p>
                <p className="font-bold text-gray-800">In Transit</p>
              </div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-lg flex items-center justify-center font-bold text-xl">
                {user.stats.wishlist}
              </div>
              <div>
                <p className="text-gray-500 text-xs font-semibold uppercase">Wishlist</p>
                <p className="font-bold text-gray-800">Saved Items</p>
              </div>
            </div>
          </div>

          {/* TAB CONTENT: ORDERS */}
          {activeTab === "orders" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-6">Recent Order History</h3>
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="flex flex-col sm:flex-row justify-between items-center p-4 border rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                        <Package className="text-gray-500 w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-800">{order.id}</h4>
                        <p className="text-sm text-gray-500">{order.date} • {order.items} items</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6 w-full sm:w-auto mt-4 sm:mt-0 justify-between">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                        order.status === 'Processing' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {order.status}
                      </span>
                      <span className="font-bold text-gray-800">{order.total}</span>
                      <button className="text-blue-600 text-sm font-semibold hover:underline">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB CONTENT: PROFILE SETTINGS */}
          {activeTab === "profile" && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-gray-800">Personal Information</h3>
                <button className="text-blue-600 flex items-center gap-1 text-sm font-semibold">
                  <Edit2 className="w-4 h-4" /> Edit
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input type="text" value={user.name} className="w-full p-3 bg-gray-50 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input type="email" value={user.email} className="w-full p-3 bg-gray-50 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input type="text" value={user.phone} className="w-full p-3 bg-gray-50 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none" readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                  <input type="date" className="w-full p-3 bg-gray-50 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>

              <div className="mt-8">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors">
                  Save Changes
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
};

export default UserProfile;