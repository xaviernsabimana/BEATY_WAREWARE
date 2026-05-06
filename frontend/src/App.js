import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import { Toaster } from 'react-hot-toast';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Users from './components/Users';
import Products from './components/Products';
import Customers from './components/Customers';
import Orders from './components/Orders';
import DailyReport from './components/DailyReport';

axios.defaults.baseURL = 'http://localhost:5000/api';
axios.defaults.withCredentials = true;

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const response = await axios.get('/auth/check-session');
        if (!cancelled) setIsAuthenticated(Boolean(response.data.authenticated));
      } catch (error) {
        if (!cancelled) setIsAuthenticated(false);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
        <div className="text-2xl text-purple-600">Loading...</div>
      </div>
    );
  }

  return (
    <Router
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={
          !isAuthenticated ? <Login onLogin={() => setIsAuthenticated(true)} /> : <Navigate to="/" />
        } />
        <Route path="/" element={
          isAuthenticated ? <Dashboard onLogout={() => setIsAuthenticated(false)} /> : <Navigate to="/login" />
        } />
        <Route path="/users" element={
          isAuthenticated ? <Users /> : <Navigate to="/login" />
        } />
        <Route path="/products" element={
          isAuthenticated ? <Products /> : <Navigate to="/login" />
        } />
        <Route path="/customers" element={
          isAuthenticated ? <Customers /> : <Navigate to="/login" />
        } />
        <Route path="/orders" element={
          isAuthenticated ? <Orders /> : <Navigate to="/login" />
        } />
        <Route path="/daily-report" element={
          isAuthenticated ? <DailyReport /> : <Navigate to="/login" />
        } />
      </Routes>
    </Router>
  );
}

export default App;