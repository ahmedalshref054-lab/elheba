import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import QuoteModal from './components/QuoteModal.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import CategoryPage from './pages/CategoryPage.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [prefillProduct, setPrefillProduct] = useState('');

  const openQuote = (productName = '') => {
    setPrefillProduct(productName);
    setQuoteOpen(true);
  };
  const closeQuote = () => setQuoteOpen(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="*"
          element={
            <>
              <Header onOpenQuote={() => openQuote()} />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home onOpenQuote={() => openQuote()} />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact onOpenQuote={openQuote} />} />
                  <Route path="/category/:slug" element={<CategoryPage />} />
                  <Route path="/product/:id" element={<ProductDetails onOpenQuote={openQuote} />} />
                </Routes>
              </main>
              <Footer />
              <WhatsAppButton />
              <QuoteModal open={quoteOpen} onClose={closeQuote} prefillProduct={prefillProduct} />
            </>
          }
        />
      </Routes>
    </div>
  );
}
