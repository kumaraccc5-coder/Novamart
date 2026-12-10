import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MarketplaceProvider } from './context/MarketplaceContext';
import ToastContainer from './components/ui/ToastContainer';

import HomePage from './pages/HomePage';
import ProductListingPage from './pages/ProductListingPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import CustomerDashboardPage from './pages/CustomerDashboardPage';
import SellerDashboardPage from './pages/SellerDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AuthPage from './pages/AuthPages';
import ComparePage from './pages/ComparePage';
import SellerStorePage from './pages/SellerStorePage';
import TrackOrderPage from './pages/TrackOrderPage';
import { SupportPage, AboutPage, ContactPage, LegalPage } from './pages/InfoPages';

export default function App() {
  return (
    <MarketplaceProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductListingPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/account" element={<CustomerDashboardPage />} />
          <Route path="/seller-dashboard" element={<SellerDashboardPage />} />
          <Route path="/admin-dashboard" element={<AdminDashboardPage />} />
          <Route path="/seller/:sellerId" element={<SellerStorePage />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<LegalPage type="privacy" />} />
          <Route path="/terms" element={<LegalPage type="terms" />} />

          {/* Auth Routes */}
          <Route path="/auth/login" element={<AuthPage mode="login" />} />
          <Route path="/auth/register" element={<AuthPage mode="register" />} />
          <Route path="/auth/seller-login" element={<AuthPage mode="seller-login" />} />
          <Route path="/auth/seller-register" element={<AuthPage mode="seller-register" />} />
          <Route path="/auth/forgot-password" element={<AuthPage mode="forgot" />} />
          <Route path="/auth/otp" element={<AuthPage mode="otp" />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastContainer />
      </BrowserRouter>
    </MarketplaceProvider>
  );
}
