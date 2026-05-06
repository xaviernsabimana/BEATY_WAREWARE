import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FiUsers, FiPackage, FiUsers as FiCustomers, FiShoppingCart, FiBarChart2, FiLogOut } from 'react-icons/fi';

function Dashboard({ onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post('/auth/logout');
      toast.success('Logged out successfully');
      onLogout();
      navigate('/login');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const menuItems = [
    { path: '/users', name: 'Users', icon: FiUsers, color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-500' },
    { path: '/products', name: 'Products', icon: FiPackage, color: 'from-pink-500 to-pink-600', bgColor: 'bg-pink-500' },
    { path: '/customers', name: 'Customers', icon: FiCustomers, color: 'from-green-500 to-green-600', bgColor: 'bg-green-500' },
    { path: '/orders', name: 'Orders', icon: FiShoppingCart, color: 'from-orange-500 to-orange-600', bgColor: 'bg-orange-500' },
    { path: '/daily-report', name: 'Daily Report', icon: FiBarChart2, color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
                  Beauty Warehouse
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-2 rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-200 transform hover:scale-105 shadow-md"
              >
                <FiLogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-2 animate-fade-in">
            Welcome Back!
          </h2>
          <p className="text-gray-600">Manage your beauty warehouse efficiently</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {menuItems.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              className={`bg-gradient-to-r ${item.color} rounded-xl shadow-lg p-6 text-white hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-slide-up`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <item.icon className="text-4xl mb-3" />
              <div className="font-bold text-lg">{item.name}</div>
              <div className="text-sm opacity-90 mt-2">Click to manage →</div>
            </Link>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Users</p>
                <p className="text-2xl font-bold text-gray-800">5</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-full">
                <FiUsers className="text-blue-600 text-xl" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Products</p>
                <p className="text-2xl font-bold text-gray-800">5</p>
              </div>
              <div className="bg-pink-100 p-3 rounded-full">
                <FiPackage className="text-pink-600 text-xl" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Customers</p>
                <p className="text-2xl font-bold text-gray-800">3</p>
              </div>
              <div className="bg-green-100 p-3 rounded-full">
                <FiCustomers className="text-green-600 text-xl" />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm">Total Orders</p>
                <p className="text-2xl font-bold text-gray-800">3</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-full">
                <FiShoppingCart className="text-purple-600 text-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;