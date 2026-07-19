/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Toast from './components/Toast';

// Views
import HomeView from './views/HomeView';
import ShopView from './views/ShopView';
import ProductDetailView from './views/ProductDetailView';
import CartView from './views/CartView';
import CheckoutView from './views/CheckoutView';
import OrderConfirmView from './views/OrderConfirmView';
import DashboardView from './views/DashboardView';
import AdminPanel from './views/AdminPanel';
import BookingView from './views/BookingView';
import {
  AboutView,
  ContactView,
  FaqView,
  BlogView,
  PrivacyView,
  TermsView,
  NotFoundView
} from './views/InformativeViews';

// Types
import { Product, Category, Blog, User, Order, Cart, CartItem } from './types';

export default function App() {
  // Navigation State
  const [page, setPage] = useState<string>('home');
  const [pageExtra, setPageExtra] = useState<any>(null);

  // Core Data States
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);

  // User & Auth States
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);

  // Admin Logs States
  const [contactInquiries, setContactInquiries] = useState<any[]>([]);
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>([]);

  // Cart State
  const [cart, setCart] = useState<Cart>({
    items: [],
    couponCode: undefined,
    discountAmount: 0,
    subtotal: 0,
    shipping: 0,
    tax: 0,
    grandTotal: 0
  });

  // Global Search State
  const [searchQuery, setSearchQuery] = useState('');

  // Toast State
  const [toasts, setToasts] = useState<{ id: string; type: 'success' | 'error' | 'info'; text: string }[]>([]);

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, type, text }]);
  };

  const closeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Helper to generate auth headers
  const getHeaders = () => {
    const token = localStorage.getItem('brewhaven_token');
    return {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };
  };

  // Navigate utility with top-scroll resetting
  const navigateTo = (targetPage: string, extra: any = null) => {
    setPage(targetPage);
    setPageExtra(extra);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ----------------------------------------------------
  // API LOADERS
  // ----------------------------------------------------
  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        setProducts(data);
      }
    } catch (e) {
      console.error('Error loading products', e);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/categories');
      if (res.ok) {
        const data = await res.json();
        setCategories(data);
      }
    } catch (e) {
      console.error('Error loading categories', e);
    }
  };

  const fetchBlogs = async () => {
    try {
      const res = await fetch('/api/blogs');
      if (res.ok) {
        const data = await res.json();
        setBlogs(data);
      }
    } catch (e) {
      console.error('Error loading blogs', e);
    }
  };

  const checkUserSession = async () => {
    const token = localStorage.getItem('brewhaven_token');
    if (!token) return;

    try {
      const res = await fetch('/api/auth/me', { headers: getHeaders() });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        
        // Fetch User's Orders
        fetchOrders();
      } else {
        // Session stale
        localStorage.removeItem('brewhaven_token');
        setCurrentUser(null);
      }
    } catch (e) {
      console.error('Session validation error', e);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders', { headers: getHeaders() });
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
      }
    } catch (e) {
      console.error('Error loading orders', e);
    }
  };

  // Loaded if Admin only
  const fetchAdminLogs = async () => {
    if (!currentUser || currentUser.role !== 'admin') return;
    try {
      const cRes = await fetch('/api/contact', { headers: getHeaders() });
      const nRes = await fetch('/api/newsletter', { headers: getHeaders() });
      
      if (cRes.ok) {
        const cData = await cRes.json();
        setContactInquiries(cData);
      }
      if (nRes.ok) {
        const nData = await nRes.json();
        setNewsletterEmails(nData.map((n: any) => n.email));
      }
    } catch (e) {
      console.error('Admin fetching logs failed', e);
    }
  };

  // Load reviews for specific active single product detail
  const fetchActiveProductReviews = async (productId: string) => {
    try {
      const res = await fetch(`/api/reviews/${productId}`);
      if (res.ok) {
        const data = await res.json();
        setReviews(data);
      }
    } catch {
      setReviews([]);
    }
  };

  // Trigger setup on boot
  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchBlogs();
    checkUserSession();
    
    // Load local storage cart if available
    const savedCart = localStorage.getItem('brewhaven_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch {
        // bad format
      }
    }

    // Load wishlist
    const savedWish = localStorage.getItem('brewhaven_wishlist');
    if (savedWish) {
      try {
        setWishlistedIds(JSON.parse(savedWish));
      } catch {
        // bad format
      }
    }
  }, []);

  // Fetch admin logs if user role flips to admin
  useEffect(() => {
    if (currentUser && currentUser.role === 'admin') {
      fetchAdminLogs();
    }
  }, [currentUser]);

  // Sync Wishlist array from wishlistedIds
  useEffect(() => {
    const filtered = products.filter(p => wishlistedIds.includes(p.id));
    setWishlist(filtered);
    localStorage.setItem('brewhaven_wishlist', JSON.stringify(wishlistedIds));
  }, [wishlistedIds, products]);

  // Sync Cart local storage
  useEffect(() => {
    localStorage.setItem('brewhaven_cart', JSON.stringify(cart));
  }, [cart]);

  // Fetch product-specific reviews if we land on product detail view
  useEffect(() => {
    if (page === 'product-detail' && pageExtra?.slug) {
      const activeProd = products.find(p => p.slug === pageExtra.slug);
      if (activeProd) {
        fetchActiveProductReviews(activeProd.id);
      }
    }
  }, [page, pageExtra, products]);

  // ----------------------------------------------------
  // AUTHENTICATION ACTUATORS
  // ----------------------------------------------------
  const handleLogin = async (email: string, pass: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass })
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('brewhaven_token', data.token);
        setCurrentUser(data.user);
        showToast(`Welcome back, ${data.user.name}!`, 'success');
        navigateTo('dashboard');
        return { success: true, message: '' };
      } else {
        const err = await res.json();
        return { success: false, message: err.error || 'Login failed.' };
      }
    } catch {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const handleRegister = async (regPayload: any) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(regPayload)
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('brewhaven_token', data.token);
        setCurrentUser(data.user);
        showToast(`Account registered! Welcome to Brew Haven, ${data.user.name}.`, 'success');
        navigateTo('dashboard');
        return { success: true, message: '' };
      } else {
        const err = await res.json();
        return { success: false, message: err.error || 'Registration failed.' };
      }
    } catch {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: getHeaders()
      });
    } catch {
      // safe bypass
    }
    localStorage.removeItem('brewhaven_token');
    setCurrentUser(null);
    setOrders([]);
    showToast('Successfully signed out of roastery session.', 'info');
    navigateTo('home');
  };

  const handleUpdateProfile = async (profilePayload: any) => {
    try {
      const res = await fetch('/api/auth/profile', {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(profilePayload)
      });
      if (res.ok) {
        const data = await res.json();
        setCurrentUser(data.user);
        showToast('Account details updated successfully!', 'success');
        return true;
      }
      return false;
    } catch {
      showToast('Network error updating profile.', 'error');
      return false;
    }
  };

  // ----------------------------------------------------
  // BASKET / CART ENGINE RECALCULATIONS
  // ----------------------------------------------------
  const recalculateAndSetCart = async (items: CartItem[], couponCode?: string) => {
    let subtotal = items.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price;
      return sum + price * item.quantity;
    }, 0);

    let discountAmount = 0;
    let validCouponCode = couponCode;

    if (couponCode && subtotal > 0) {
      try {
        const res = await fetch('/api/coupons/validate', {
          method: 'POST',
          headers: getHeaders(),
          body: JSON.stringify({ code: couponCode, subtotal })
        });
        if (res.ok) {
          const coupon = await res.json();
          if (coupon.discountType === 'percentage') {
            discountAmount = subtotal * (coupon.value / 100);
          } else if (coupon.discountType === 'fixed') {
            discountAmount = coupon.value;
          }
          if (discountAmount > subtotal) discountAmount = subtotal;
        } else {
          validCouponCode = undefined;
          showToast('Coupon invalid for new cart total.', 'error');
        }
      } catch {
        validCouponCode = undefined;
      }
    }

    const discountedSubtotal = subtotal - discountAmount;
    const shipping = subtotal === 0 ? 0 : (discountedSubtotal >= 40 ? 0 : 5.00);
    const tax = discountedSubtotal * 0.085;
    const grandTotal = discountedSubtotal + shipping + tax;

    setCart({
      items,
      couponCode: validCouponCode,
      discountAmount,
      subtotal,
      shipping,
      tax,
      grandTotal
    });
  };

  const handleAddToCart = (product: Product, quantity: number, weight: string) => {
    const existingIdx = cart.items.findIndex(
      (item) => item.productId === product.id && item.selectedWeight === weight
    );

    let updatedItems = [...cart.items];
    if (existingIdx > -1) {
      const newQty = updatedItems[existingIdx].quantity + quantity;
      if (newQty > product.stockCount) {
        showToast(`Cannot add. Stock limit is ${product.stockCount} units.`, 'error');
        return;
      }
      updatedItems[existingIdx].quantity = newQty;
    } else {
      if (quantity > product.stockCount) {
        showToast(`Cannot add. Only ${product.stockCount} units available.`, 'error');
        return;
      }
      updatedItems.push({
        id: 'cart-item-' + Math.random().toString(36).substr(2, 9),
        productId: product.id,
        product,
        quantity,
        selectedWeight: weight
      });
    }

    recalculateAndSetCart(updatedItems, cart.couponCode);
    showToast(`Added ${quantity} × ${product.name} (${weight}) to cart!`, 'success');
  };

  const handleUpdateCartQty = (productId: string, quantity: number, weight: string) => {
    let updatedItems = [...cart.items];
    const idx = updatedItems.findIndex(
      (item) => item.productId === productId && item.selectedWeight === weight
    );

    if (idx === -1) return;

    if (quantity <= 0) {
      updatedItems.splice(idx, 1);
      showToast('Removed item from shopping cart.', 'info');
    } else {
      const maxLimit = updatedItems[idx].product.stockCount;
      if (quantity > maxLimit) {
        showToast(`Cannot adjust. Limit is ${maxLimit} units of stock.`, 'error');
        return;
      }
      updatedItems[idx].quantity = quantity;
    }

    recalculateAndSetCart(updatedItems, cart.couponCode);
  };

  const handleRemoveCartItem = (productId: string, weight: string) => {
    const updatedItems = cart.items.filter(
      (item) => !(item.productId === productId && item.selectedWeight === weight)
    );
    recalculateAndSetCart(updatedItems, cart.couponCode);
    showToast('Removed item from shopping cart.', 'info');
  };

  const handleApplyCoupon = async (code: string) => {
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ code, subtotal: cart.subtotal })
      });
      if (res.ok) {
        const coupon = await res.json();
        recalculateAndSetCart(cart.items, coupon.code);
        showToast(`Coupon "${coupon.code}" applied!`, 'success');
        return { success: true, message: 'Discount applied successfully!' };
      } else {
        const err = await res.json();
        return { success: false, message: err.error || 'Invalid coupon.' };
      }
    } catch {
      return { success: false, message: 'Server coupon error.' };
    }
  };

  const handleClearCoupon = () => {
    recalculateAndSetCart(cart.items, undefined);
  };

  const handleBuyNow = (product: Product, quantity: number, weight: string) => {
    handleAddToCart(product, quantity, weight);
    navigateTo('cart');
  };

  // ----------------------------------------------------
  // WISHLIST TRIGGERS
  // ----------------------------------------------------
  const handleToggleWishlist = (productId: string) => {
    if (wishlistedIds.includes(productId)) {
      setWishlistedIds(prev => prev.filter(id => id !== productId));
      showToast('Removed from saved wishlist.', 'info');
    } else {
      setWishlistedIds(prev => [...prev, productId]);
      showToast('Saved to your wishlist!', 'success');
    }
  };

  // ----------------------------------------------------
  // REVIEWS ENGINE
  // ----------------------------------------------------
  const handleAddReview = async (productId: string, rating: number, comment: string, name: string) => {
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, rating, comment, userName: name })
      });
      if (res.ok) {
        // Refetch reviews and products (so averages sync)
        fetchProducts();
        fetchActiveProductReviews(productId);
        showToast('Thank you! Your review has been published.', 'success');
        return true;
      }
      return false;
    } catch {
      showToast('Error publishing coffee review.', 'error');
      return false;
    }
  };

  // ----------------------------------------------------
  // ORDER COMPLETION
  // ----------------------------------------------------
  const handlePlaceOrder = async (orderDetails: any) => {
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(orderDetails)
      });
      if (res.ok) {
        const order = await res.json();
        
        // Wipe local basket state
        setCart({
          items: [],
          couponCode: undefined,
          discountAmount: 0,
          subtotal: 0,
          shipping: 0,
          tax: 0,
          grandTotal: 0
        });

        fetchProducts(); // sync decreased stocks
        if (currentUser) {
          fetchOrders();
        }

        showToast('Order received! Prep and roasting has begun.', 'success');
        return order;
      } else {
        const err = await res.json();
        showToast(err.error || 'Failed to place order.', 'error');
        return null;
      }
    } catch {
      showToast('Network issue placing order.', 'error');
      return null;
    }
  };

  // ----------------------------------------------------
  // FOOTER NEWSLETTER & CONTACT HANDLERS
  // ----------------------------------------------------
  const handleNewsletterSubmit = async (email: string) => {
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (res.ok) {
        const data = await res.json();
        showToast(data.message || 'Newsletter joined!', 'success');
        fetchAdminLogs(); // sync logs if admin
        return { success: true, message: data.message || 'Subscribed successfully!' };
      }
      return { success: false, message: 'Could not subscribe.' };
    } catch {
      showToast('Error joining roastery newsletter list.', 'error');
      return { success: false, message: 'Server connection issue.' };
    }
  };

  const handleContactSubmit = async (formData: any) => {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        const data = await res.json();
        showToast(data.message, 'success');
        fetchAdminLogs(); // sync inquiries if admin
        return { success: true, message: data.message };
      } else {
        const err = await res.json();
        return { success: false, message: err.error || 'Contact failed.' };
      }
    } catch {
      return { success: false, message: 'Server connection failed.' };
    }
  };

  // ----------------------------------------------------
  // BACKEND ADMIN CONTROL PANEL OPERATIONS
  // ----------------------------------------------------
  const handleAdminAddProduct = async (prodData: any) => {
    const slug = prodData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const payload = {
      ...prodData,
      slug,
      stockStatus: prodData.stockCount > 10 ? 'In Stock' : prodData.stockCount > 0 ? 'Low Stock' : 'Out of Stock'
    };

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        fetchProducts(); // refresh products
        showToast('Specialty coffee cataloged successfully!', 'success');
        return true;
      }
      return false;
    } catch {
      showToast('Error cataloging new coffee item.', 'error');
      return false;
    }
  };

  const handleAdminUpdateProductStockPrice = async (productId: string, stock: number, price: number) => {
    const stockStatus = stock > 10 ? 'In Stock' : stock > 0 ? 'Low Stock' : 'Out of Stock';
    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ stockCount: stock, price, stockStatus })
      });
      if (res.ok) {
        fetchProducts();
        showToast('Product stock coordinates updated.', 'success');
        return true;
      }
      return false;
    } catch {
      showToast('Error updating stock/price.', 'error');
      return false;
    }
  };

  const handleAdminUpdateOrderStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        fetchOrders();
        showToast(`Order status updated to "${status}".`, 'success');
        return true;
      }
      return false;
    } catch {
      showToast('Error advancing order shipment status.', 'error');
      return false;
    }
  };

  const handleAdminClearContactInquiry = async (id: string) => {
    // Simple filter to mock resolution
    setContactInquiries(prev => prev.filter(c => c.id !== id));
    showToast('Inquiry resolved and closed from log.', 'success');
    return true;
  };

  // Global search proxy
  const handleSearchTrigger = (query: string) => {
    setSearchQuery(query);
    navigateTo('shop');
  };

  // ----------------------------------------------------
  // ROUTE RENDERING DISPATCHER
  // ----------------------------------------------------
  const renderPageView = () => {
    switch (page) {
      case 'home':
        return (
          <HomeView
            categories={categories}
            products={products}
            blogs={blogs}
            setPage={navigateTo}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistedIds={wishlistedIds}
          />
        );
      
      case 'shop':
        return (
          <ShopView
            products={products}
            categories={categories}
            searchParams={searchQuery ? { search: searchQuery } : undefined}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistedIds={wishlistedIds}
            onQuickView={(p) => navigateTo('product-detail', { slug: p.slug })}
          />
        );

      case 'product-detail':
        const slug = pageExtra?.slug;
        const targetProd = products.find(p => p.slug === slug);
        if (!targetProd) return <NotFoundView setPage={navigateTo} />;
        
        const related = products.filter(p => p.categoryId === targetProd.categoryId && p.id !== targetProd.id);
        return (
          <ProductDetailView
            product={targetProd}
            relatedProducts={related}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlistedIds.includes(targetProd.id)}
            onBuyNow={handleBuyNow}
            reviews={reviews}
            onAddReview={handleAddReview}
            setPage={navigateTo}
          />
        );

      case 'cart':
        return (
          <CartView
            cart={cart}
            onUpdateQty={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onApplyCoupon={handleApplyCoupon}
            onClearCoupon={handleClearCoupon}
            setPage={navigateTo}
          />
        );

      case 'checkout':
        return (
          <CheckoutView
            cart={cart}
            currentUser={currentUser}
            onPlaceOrder={handlePlaceOrder}
            setPage={navigateTo}
          />
        );

      case 'order-confirm':
        const placedOrder = pageExtra?.order;
        if (!placedOrder) return <NotFoundView setPage={navigateTo} />;
        return <OrderConfirmView order={placedOrder} setPage={navigateTo} />;

      case 'dashboard':
        return (
          <DashboardView
            currentUser={currentUser}
            orders={orders}
            wishlist={wishlist}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onUpdateProfile={handleUpdateProfile}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistedIds={wishlistedIds}
            setPage={navigateTo}
          />
        );

      case 'admin':
        if (!currentUser || currentUser.role !== 'admin') {
          return <NotFoundView setPage={navigateTo} />;
        }
        return (
          <AdminPanel
            products={products}
            categories={categories}
            orders={orders}
            contactInquiries={contactInquiries}
            newsletterEmails={newsletterEmails}
            onAddProduct={handleAdminAddProduct}
            onUpdateProductStockPrice={handleAdminUpdateProductStockPrice}
            onUpdateOrderStatus={handleAdminUpdateOrderStatus}
            onClearContactInquiry={handleAdminClearContactInquiry}
            setPage={navigateTo}
          />
        );

      case 'booking':
        return (
          <BookingView
            currentUser={currentUser}
            setPage={navigateTo}
            showToast={showToast}
          />
        );

      case 'about':
        return <AboutView />;

      case 'contact':
        return <ContactView onSubmitContact={handleContactSubmit} />;

      case 'faq':
        return <FaqView />;

      case 'blog':
        return <BlogView blogs={blogs} activeSlug={pageExtra?.slug} setPage={navigateTo} />;

      case 'privacy':
        return <PrivacyView />;

      case 'terms':
        return <TermsView />;

      default:
        return <NotFoundView setPage={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-coffee-cream flex flex-col justify-between selection:bg-coffee-gold selection:text-coffee-dark font-sans text-coffee-charcoal">
      
      {/* Upper Navigation Rail */}
      <Header
        currentPage={page}
        setPage={navigateTo}
        cartCount={cart.items.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlistedIds.length}
        currentUser={currentUser}
        onLogout={handleLogout}
        products={products}
      />

      {/* Primary Dynamic Stage */}
      <main className="flex-grow">
        {renderPageView()}
      </main>

      {/* Footer Block */}
      <Footer
        setPage={navigateTo}
        onSubscribe={handleNewsletterSubmit}
      />

      {/* Floating sliding notification alerts */}
      <Toast
        toasts={toasts}
        onClose={closeToast}
      />

    </div>
  );
}
