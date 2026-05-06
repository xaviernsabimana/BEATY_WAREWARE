import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null);
  const [formData, setFormData] = useState({ order_date: '' });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/orders');
      setOrders(response.data);
    } catch (error) {
      toast.error('Failed to fetch orders');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingOrder) {
        await axios.put(`/orders/${editingOrder.order_number}`, formData);
        toast.success('Order updated successfully');
      } else {
        await axios.post('/orders', formData);
        toast.success('Order created successfully');
      }
      fetchOrders();
      resetForm();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleEdit = (order) => {
    setEditingOrder(order);
    setFormData({ order_date: order.order_date.split('T')[0] });
  };

  const handleDelete = async (number) => {
    if (window.confirm('Are you sure? This will also affect customers linked to this order.')) {
      try {
        await axios.delete(`/orders/${number}`);
        toast.success('Order deleted successfully');
        fetchOrders();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const resetForm = () => {
    setEditingOrder(null);
    setFormData({ order_date: '' });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Order Management</h2>
          
          <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="date"
                value={formData.order_date}
                onChange={(e) => setFormData({ ...formData, order_date: e.target.value })}
                className="px-3 py-2 border rounded-lg"
                required
              />
              <div className="space-x-2">
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                  {editingOrder ? 'Update' : 'Create'}
                </button>
                {editingOrder && (
                  <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-4 py-2 rounded-lg">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          </form>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-2 text-left">Order #</th>
                  <th className="px-4 py-2 text-left">Order Date</th>
                  <th className="px-4 py-2 text-left">Customers</th>
                  <th className="px-4 py-2 text-left">Products</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.order_number} className="border-b">
                    <td className="px-4 py-2">{order.order_number}</td>
                    <td className="px-4 py-2">{new Date(order.order_date).toLocaleDateString()}</td>
                    <td className="px-4 py-2">{order.customers || '-'}</td>
                    <td className="px-4 py-2">{order.products || '-'}</td>
                    <td className="px-4 py-2 space-x-2">
                      <button onClick={() => handleEdit(order)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                      <button onClick={() => handleDelete(order.order_number)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orders;