import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProductsPage from './pages/ProductsPage';
import AdminDashboard from './pages/AdminDashboard';
import ProductFormPage from './pages/ProductFormPage';
import AdminChatPage from './pages/AdminChatPage';
import CartPage from './pages/CartPage';
import Layout from './components/Layout';
import { CartProvider } from './contexts/CartContext';

function ProtectedPage({ page, allowed = [] }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;

  const userRole = user.role;
  const hasPermission = allowed.length === 0 || 
        allowed.includes(userRole) || 
        (userRole === 'ROLE_ADMIN' && allowed.includes('ADMIN'));

  if (allowed.length && !hasPermission)
      return <Navigate to="/" replace />;

  return <Layout>{page}</Layout>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/" element={<ProtectedPage page={<ProductsPage />} />} />
            <Route path="/admin" element={<ProtectedPage page={<AdminDashboard />} allowed={['ADMIN']} />} />
            <Route path="/admin/products/new" element={<ProtectedPage page={<ProductFormPage />} allowed={['ADMIN']} />} />
            <Route path="/admin/products/edit/:id" element={<ProtectedPage page={<ProductFormPage />} allowed={['ADMIN']} />} />
            <Route path="/admin/messages" element={<ProtectedPage page={<AdminChatPage />} allowed={['ADMIN']} />} />
            <Route path="/cart" element={<ProtectedPage page={<CartPage />} />} />

            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
