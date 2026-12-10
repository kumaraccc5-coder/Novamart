import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CATEGORIES,
  LOCATIONS,
  INITIAL_PRODUCTS,
  INITIAL_SELLERS,
  INITIAL_ORDERS,
  INITIAL_CUSTOMERS,
  INITIAL_RETURNS,
  INITIAL_COUPONS,
  INITIAL_BANNERS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ADDRESSES,
  INITIAL_TICKETS,
} from '../data/marketplaceData';

const MarketplaceContext = createContext(null);

export function MarketplaceProvider({ children }) {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [sellers, setSellers] = useState(INITIAL_SELLERS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS);
  const [returns, setReturns] = useState(INITIAL_RETURNS);
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [banners, setBanners] = useState(INITIAL_BANNERS);
  const [categories, setCategories] = useState(CATEGORIES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [tickets, setTickets] = useState(INITIAL_TICKETS);

  const [selectedLocation, setSelectedLocation] = useState(LOCATIONS[0]);
  const [cart, setCart] = useState([
    { productId: 'nm-103', qty: 1, variant: 'Midnight Navy' },
    { productId: 'nm-109', qty: 1, variant: 'Crisp White / Navy' },
  ]);
  const [wishlist, setWishlist] = useState(['nm-101', 'nm-104', 'nm-106']);
  const [compareList, setCompareList] = useState(['nm-101', 'nm-102']);
  const [recentlyViewed, setRecentlyViewed] = useState(['nm-101', 'nm-102', 'nm-103', 'nm-104']);
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  const [currentUser, setCurrentUser] = useState({
    id: 'cust-1',
    name: 'Alex Rivera',
    email: 'alex.rivera@novamart.com',
    phone: '+1 (212) 555-0194',
    role: 'customer',
    avatar: 'AR',
    sellerId: 'seller-1',
  });

  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Cart Actions
  const addToCart = useCallback((productId, qty = 1, variant = null) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const chosenVariant = variant || prod.variants?.[0] || 'Standard';
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId && item.variant === chosenVariant);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.variant === chosenVariant
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }
      return [...prev, { productId, qty, variant: chosenVariant }];
    });
    showToast(`Added "${prod.name}" to cart`);
  }, [products, showToast]);

  const updateCartQty = useCallback((productId, variant, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((item) => !(item.productId === productId && item.variant === variant)));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.variant === variant ? { ...item, qty } : item
      )
    );
  }, []);

  const removeFromCart = useCallback((productId, variant) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.variant === variant)));
    showToast('Removed item from cart', 'info');
  }, [showToast]);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedCoupon(null);
  }, []);

  // Coupon Actions
  const applyCoupon = useCallback((codeInput) => {
    const code = codeInput.trim().toUpperCase();
    const coupon = coupons.find((c) => c.code === code && c.active);
    if (!coupon) {
      showToast('Invalid or expired coupon code', 'error');
      return { ok: false, message: 'Invalid or expired coupon code' };
    }
    setAppliedCoupon(coupon);
    showToast(`Coupon ${coupon.code} applied!`);
    return { ok: true, coupon };
  }, [coupons, showToast]);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    showToast('Coupon removed', 'info');
  }, [showToast]);

  // Wishlist & Compare & Recently Viewed
  const toggleWishlist = useCallback((productId) => {
    const prod = products.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast(`Removed ${prod?.name || 'item'} from wishlist`, 'info');
        return prev.filter((id) => id !== productId);
      }
      showToast(`Saved ${prod?.name || 'item'} to wishlist`);
      return [productId, ...prev];
    });
  }, [products, showToast]);

  const toggleCompare = useCallback((productId) => {
    const prod = products.find((p) => p.id === productId);
    setCompareList((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from comparison', 'info');
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        showToast('Compare up to 4 products at a time', 'error');
        return prev;
      }
      showToast(`Added ${prod?.name || 'item'} to compare`);
      return [...prev, productId];
    });
  }, [products, showToast]);

  const recordView = useCallback((productId) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  }, []);

  // Checkout / Place Order
  const placeOrder = useCallback(({ customerInfo, address, paymentMethod }) => {
    const detailedItems = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        return product
          ? {
              productId: product.id,
              name: product.name,
              price: product.price,
              qty: item.qty,
              image: product.image,
              variant: item.variant,
              sellerId: product.sellerId,
              sellerName: product.sellerName,
            }
          : null;
      })
      .filter(Boolean);

    if (detailedItems.length === 0) return null;

    const subtotal = detailedItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    let discount = 0;
    if (appliedCoupon && subtotal >= appliedCoupon.minOrder) {
      discount =
        appliedCoupon.type === 'percent'
          ? Math.round((subtotal * appliedCoupon.value) / 100)
          : appliedCoupon.value;
    }
    const shipping = subtotal >= 100 ? 0 : 12;
    const total = Math.max(0, subtotal - discount + shipping);

    const newOrder = {
      id: `ORD-${Math.floor(90500 + Math.random() * 9000)}`,
      date: new Date().toISOString().split('T')[0],
      customerId: currentUser?.id || 'guest',
      customerName: customerInfo.fullName,
      customerEmail: customerInfo.email,
      sellerId: detailedItems[0].sellerId,
      sellerName: detailedItems[0].sellerName,
      items: detailedItems,
      subtotal,
      discount,
      shipping,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === 'Cash on Delivery' ? 'Pending COD' : 'Paid',
      status: 'Processing',
      eta: `Arriving ${selectedLocation.deliveryEta}`,
      trackingSteps: [
        { label: 'Order Placed', time: 'Just now', done: true },
        { label: 'Seller Verification & Packing', time: 'In Progress', done: false },
        { label: 'Regional Express Transit', time: 'Pending', done: false },
        { label: 'Delivered', time: 'Pending', done: false },
      ],
      address: `${address.street}, ${address.city}, ${address.state} ${address.zip}`,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = detailedItems.find((i) => i.productId === p.id);
        return ordered ? { ...p, stock: Math.max(0, p.stock - ordered.qty), soldCount: p.soldCount + ordered.qty } : p;
      })
    );
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: `Order ${newOrder.id} Confirmed`,
        message: `Total $${total.toLocaleString()} • ${newOrder.eta}`,
        time: 'Just now',
        read: false,
        type: 'order',
      },
      ...prev,
    ]);
    clearCart();
    showToast(`Order ${newOrder.id} placed successfully!`);
    return newOrder;
  }, [cart, products, appliedCoupon, currentUser, selectedLocation, clearCart, showToast]);

  // Product Mutations (Seller & Admin)
  const addProduct = useCallback((newProdData) => {
    const originalPrice = Number(newProdData.originalPrice) || Number(newProdData.price);
    const price = Number(newProdData.price);
    const discount = originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    const product = {
      id: `nm-${Date.now().toString().slice(-4)}`,
      name: newProdData.name,
      brand: newProdData.brand || 'ApexTech',
      category: newProdData.category || 'Electronics',
      sellerId: newProdData.sellerId || 'seller-1',
      sellerName: newProdData.sellerName || 'ApexTech Official',
      price,
      originalPrice,
      discount,
      rating: 4.9,
      reviewCount: 1,
      soldCount: 0,
      stock: Number(newProdData.stock) || 25,
      sku: newProdData.sku || `NM-${Math.floor(1000 + Math.random() * 9000)}`,
      deliveryText: newProdData.shippingInfo || 'Free Express Delivery • 2 Days',
      image: newProdData.image || '/images/prod-smartphone.jpg',
      gallery: [newProdData.image || '/images/prod-smartphone.jpg'],
      badge: 'New Arrival',
      sections: ['newArrivals', 'trending'],
      variants: ['Standard Edition'],
      description: newProdData.description,
      highlights: ['Verified NOVAMART Seller Listing', 'Covered by 30-Day Buyer Protection'],
      specs: newProdData.specs || { Brand: newProdData.brand || 'NOVAMART Partner', Warranty: '1 Year Official' },
      reviews: [],
    };
    setProducts((prev) => [product, ...prev]);
    showToast(`Published "${product.name}" to marketplace!`);
    return product;
  }, [showToast]);

  const updateProductStock = useCallback((productId, newStock) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, stock: Math.max(0, Number(newStock)) } : p)));
    showToast('Inventory updated');
  }, [showToast]);

  const deleteProduct = useCallback((productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Product removed from catalog', 'info');
  }, [showToast]);

  const addProductReview = useCallback((productId, review) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextReviews = [{ id: `rev-${Date.now()}`, date: new Date().toISOString().split('T')[0], verified: true, ...review }, ...(p.reviews || [])];
        return {
          ...p,
          reviews: nextReviews,
          reviewCount: p.reviewCount + 1,
        };
      })
    );
    showToast('Thank you for your review!');
  }, [showToast]);

  // Seller & Order & Admin Actions
  const updateOrderStatus = useCallback((orderId, status) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        return {
          ...o,
          status,
          trackingSteps: o.trackingSteps.map((step, idx) => ({
            ...step,
            done:
              status === 'Delivered'
                ? true
                : status === 'Shipped'
                ? idx <= 2
                : status === 'Processing'
                ? idx <= 1
                : idx === 0,
          })),
        };
      })
    );
    showToast(`Order ${orderId} updated to ${status}`);
  }, [showToast]);

  const approveSeller = useCallback((sellerId) => {
    setSellers((prev) => prev.map((s) => (s.id === sellerId ? { ...s, status: 'approved', verified: true, responseTime: '< 2 hours' } : s)));
    showToast('Seller application approved!');
  }, [showToast]);

  const rejectSeller = useCallback((sellerId) => {
    setSellers((prev) => prev.map((s) => (s.id === sellerId ? { ...s, status: 'rejected', verified: false } : s)));
    showToast('Seller status updated', 'info');
  }, [showToast]);

  const updateSellerCommission = useCallback((sellerId, rate) => {
    setSellers((prev) => prev.map((s) => (s.id === sellerId ? { ...s, commissionRate: Number(rate) } : s)));
    showToast('Commission rate updated');
  }, [showToast]);

  const registerSeller = useCallback((formData) => {
    const newSeller = {
      id: `seller-${Date.now().toString().slice(-4)}`,
      name: formData.storeName,
      owner: formData.ownerName,
      email: formData.email,
      category: formData.category || 'Electronics',
      rating: 5.0,
      reviews: 0,
      followers: '1',
      joined: new Date().toISOString().split('T')[0],
      location: formData.city || 'New York, NY',
      verified: false,
      status: 'pending',
      commissionRate: 10,
      revenue: 0,
      totalOrders: 0,
      responseTime: 'Pending Review',
      description: formData.description || 'New verified NOVAMART partner storefront.',
    };
    setSellers((prev) => [newSeller, ...prev]);
    setCurrentUser({
      id: newSeller.id,
      name: formData.ownerName,
      email: formData.email,
      role: 'seller',
      avatar: formData.ownerName.slice(0, 2).toUpperCase(),
      sellerId: newSeller.id,
    });
    showToast('Seller account registered! Application submitted for approval.');
    return newSeller;
  }, [showToast]);

  const requestReturn = useCallback((orderId, productName, amount, reason) => {
    const newReturn = {
      id: `RET-${Math.floor(4020 + Math.random() * 500)}`,
      orderId,
      productName,
      customerName: currentUser?.name || 'Customer',
      sellerName: 'Verified Seller',
      amount,
      reason,
      status: 'Pending Review',
      date: new Date().toISOString().split('T')[0],
    };
    setReturns((prev) => [newReturn, ...prev]);
    showToast(`Return request ${newReturn.id} submitted`);
  }, [currentUser, showToast]);

  const updateReturnStatus = useCallback((returnId, status) => {
    setReturns((prev) => prev.map((r) => (r.id === returnId ? { ...r, status } : r)));
    showToast(`Return ${returnId} marked as ${status}`);
  }, [showToast]);

  const addCategory = useCallback((name) => {
    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    setCategories((prev) => [...prev, { id, name, icon: 'Tag', count: 0, accent: 'from-blue-500 to-indigo-600' }]);
    showToast(`Category "${name}" added`);
  }, [showToast]);

  const addCoupon = useCallback((coupon) => {
    setCoupons((prev) => [{ ...coupon, code: coupon.code.toUpperCase(), active: true, uses: 0 }, ...prev]);
    showToast(`Coupon ${coupon.code.toUpperCase()} created`);
  }, [showToast]);

  const toggleCouponActive = useCallback((code) => {
    setCoupons((prev) => prev.map((c) => (c.code === code ? { ...c, active: !c.active } : c)));
  }, []);

  const addBanner = useCallback((banner) => {
    setBanners((prev) => [{ id: `ban-${Date.now()}`, active: true, ...banner }, ...prev]);
    showToast('Promotional banner added');
  }, [showToast]);

  const toggleBannerActive = useCallback((id) => {
    setBanners((prev) => prev.map((b) => (b.id === id ? { ...b, active: !b.active } : b)));
  }, []);

  const addAddress = useCallback((addr) => {
    setAddresses((prev) => [...prev, { id: `addr-${Date.now()}`, isDefault: false, ...addr }]);
    showToast('Address saved');
  }, [showToast]);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const resolveTicket = useCallback((id) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status: 'Resolved', updated: 'Just now' } : t)));
    showToast(`Ticket ${id} resolved`);
  }, [showToast]);

  const toggleCustomerStatus = useCallback((id) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: c.status === 'Active' ? 'Suspended' : 'Active' } : c))
    );
    showToast('Customer status updated');
  }, [showToast]);

  // Cart derived totals
  const cartDetailed = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter(Boolean);

  const cartCount = cartDetailed.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cartDetailed.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const cartOriginalTotal = cartDetailed.reduce((sum, item) => sum + item.product.originalPrice * item.qty, 0);

  let couponDiscount = 0;
  if (appliedCoupon && cartSubtotal >= appliedCoupon.minOrder) {
    couponDiscount =
      appliedCoupon.type === 'percent'
        ? Math.round((cartSubtotal * appliedCoupon.value) / 100)
        : appliedCoupon.value;
  }
  const deliveryFee = cartSubtotal === 0 || cartSubtotal >= 100 ? 0 : 12;
  const cartTotal = Math.max(0, cartSubtotal - couponDiscount + deliveryFee);

  const value = {
    products,
    sellers,
    orders,
    customers,
    returns,
    coupons,
    banners,
    categories,
    notifications,
    addresses,
    tickets,
    selectedLocation,
    setSelectedLocation,
    cart: cartDetailed,
    cartCount,
    cartSubtotal,
    cartOriginalTotal,
    couponDiscount,
    deliveryFee,
    cartTotal,
    appliedCoupon,
    wishlist,
    compareList,
    recentlyViewed,
    currentUser,
    setCurrentUser,
    toasts,
    showToast,
    dismissToast,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    toggleWishlist,
    toggleCompare,
    recordView,
    placeOrder,
    addProduct,
    updateProductStock,
    deleteProduct,
    addProductReview,
    updateOrderStatus,
    approveSeller,
    rejectSeller,
    updateSellerCommission,
    registerSeller,
    requestReturn,
    updateReturnStatus,
    addCategory,
    addCoupon,
    toggleCouponActive,
    addBanner,
    toggleBannerActive,
    addAddress,
    markAllNotificationsRead,
    resolveTicket,
    toggleCustomerStatus,
  };

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) throw new Error('useMarketplace must be used inside MarketplaceProvider');
  return ctx;
}
