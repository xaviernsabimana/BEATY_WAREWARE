import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formData, setFormData] = useState({
    cust_fname: '',
    cust_lname: '',
    location: '',
    telephone: '',
    productCode: '',
    order_number: ''
  });

  useEffect(() => {
    fetchCustomers();
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await axios.get('/customers');
      setCustomers(response.data);
    } catch (error) {
      toast.error('Failed to fetch customers');
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await axios.get('/products');
      setProducts(response.data);
    } catch (error) {
      toast.error('Failed to fetch products');
    }
  };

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
      if (editingCustomer) {
        await axios.put(`/customers/${editingCustomer.cust_id}`, formData);
        toast.success('Customer updated successfully');
      } else {
        await axios.post('/customers', formData);
        toast.success('Customer created successfully');
      }
      fetchCustomers();
      resetForm();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData({
      cust_fname: customer.cust_fname,
      cust_lname: customer.cust_lname,
      location: customer.location || '',
      telephone: customer.telephone || '',
      productCode: customer.productCode || '',
      order_number: customer.order_number || ''
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`/customers/${id}`);
        toast.success('Customer deleted successfully');
        fetchCustomers();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const resetForm = () => {
    setEditingCustomer(null);
    setFormData({
      cust_fname: '',
      cust_lname: '',
      location: '',
      telephone: '',
      productCode: '',
      order_number: ''
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Customer Management</h2>
          
          <form onSubmit={handleSubmit} className="mb-8 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="First Name"
                value={formData.cust_fname}
                onChange={(e) => setFormData({ ...formData, cust_fname: e.target.value })}
                className="px-3 py-2 border rounded-lg"
                required
              />
              <input
                type="text"
                placeholder="Last Name"
                value={formData.cust_lname}
                onChange={(e) => setFormData({ ...formData, cust_lname: e.target.value })}
                className="px-3 py-2 border rounded-lg"
                required
              />
              <input
                type="text"
                placeholder="Location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="px-3 py-2 border rounded-lg"
              />
              <input
                type="tel"
                placeholder="Telephone"
                value={formData.telephone}
                onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                className="px-3 py-2 border rounded-lg"
              />
              <select
                value={formData.productCode}
                onChange={(e) => setFormData({ ...formData, productCode: e.target.value })}
                className="px-3 py-2 border rounded-lg"
              >
                <option value="">Select Product</option>
                {products.map((product) => (
                  <option key={product.productCode} value={product.productCode}>
                    {product.productName}
                  </option>
                ))}
              </select>
              <select
                value={formData.order_number}
                onChange={(e) => setFormData({ ...formData, order_number: e.target.value })}
                className="px-3 py-2 border rounded-lg"
              >
                <option value="">Select Order</option>
                {orders.map((order) => (
                  <option key={order.order_number} value={order.order_number}>
                    Order #{order.order_number} - {new Date(order.order_date).toLocaleDateString()}
                  </option>
                ))}
              </select>
              <div className="space-x-2">
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
                  {editingCustomer ? 'Update' : 'Create'}
                </button>
                {editingCustomer && (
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
                  <th className="px-4 py-2 text-left">ID</th>
                  <th className="px-4 py-2 text-left">First Name</th>
                  <th className="px-4 py-2 text-left">Last Name</th>
                  <th className="px-4 py-2 text-left">Location</th>
                  <th className="px-4 py-2 text-left">Telephone</th>
                  <th className="px-4 py-2 text-left">Product</th>
                  <th className="px-4 py-2 text-left">Order #</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.cust_id} className="border-b">
                    <td className="px-4 py-2">{customer.cust_id}</td>
                    <td className="px-4 py-2">{customer.cust_fname}</td>
                    <td className="px-4 py-2">{customer.cust_lname}</td>
                    <td className="px-4 py-2">{customer.location}</td>
                    <td className="px-4 py-2">{customer.telephone}</td>
                    <td className="px-4 py-2">{customer.productName || '-'}</td>
                    <td className="px-4 py-2">{customer.order_number || '-'}</td>
                    <td className="px-4 py-2 space-x-2">
                      <button onClick={() => handleEdit(customer)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                      <button onClick={() => handleDelete(customer.cust_id)} className="bg-red-500 text-white px-3 py-1 rounded">Delete</button>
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

export default Customers;