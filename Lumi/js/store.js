/* ==========================================================================
   LUMI CONCEPT VN — Reactive LocalStorage Store
   Handles Cart, Wishlist, Promo Codes, Newsletter, Demo Account & Drafts
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'lumi_concept_vn_state_v1';
  const FREE_SHIP_THRESHOLD = 499000;
  const STANDARD_SHIP_FEE = 30000;
  const PROMO_CODES = {
    LUMI10: { percent: 10, label: 'Giảm 10% chào mừng (Mã demo LUMI10)' },
    GREEN15: { percent: 15, label: 'Giảm 15% Green Cosmetics (Mã demo GREEN15)', minSubtotal: 600000 }
  };

  const defaultState = {
    cart: [], // [{ productId, qty }]
    wishlist: [], // [productId]
    promoCode: '',
    newsletter: [], // [email]
    user: {
      name: '',
      phone: '',
      email: '',
      address: ''
    },
    draftOrders: [] // demo order previews only (never fake real payments)
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        user: { ...defaultState.user, ...(parsed.user || {}) }
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function emit() {
    listeners.forEach((fn) => fn(state));
  }

  function formatVND(amount) {
    return new Intl.NumberFormat('vi-VN').format(Math.round(amount || 0)) + '₫';
  }

  function getProductById(id) {
    return window.LUMI_DATA.PRODUCTS.find((p) => p.id === id) || null;
  }

  function getProductBySlug(slug) {
    return window.LUMI_DATA.PRODUCTS.find((p) => p.slug === slug) || null;
  }

  function calcCartTotals() {
    const items = state.cart
      .map((entry) => {
        const product = getProductById(entry.productId);
        if (!product) return null;
        return {
          ...entry,
          product,
          lineTotal: product.price * entry.qty
        };
      })
      .filter(Boolean);

    const itemCount = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);

    let discount = 0;
    let appliedPromo = null;
    if (state.promoCode && PROMO_CODES[state.promoCode]) {
      const rule = PROMO_CODES[state.promoCode];
      if (!rule.minSubtotal || subtotal >= rule.minSubtotal) {
        discount = Math.round((subtotal * rule.percent) / 100);
        appliedPromo = { code: state.promoCode, ...rule };
      }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = subtotal === 0 ? 0 : afterDiscount >= FREE_SHIP_THRESHOLD ? 0 : STANDARD_SHIP_FEE;
    const total = afterDiscount + shipping;
    const remainingForFreeShip = Math.max(0, FREE_SHIP_THRESHOLD - afterDiscount);
    const freeShipPercent = Math.min(100, Math.round((afterDiscount / FREE_SHIP_THRESHOLD) * 100));

    return {
      items,
      itemCount,
      subtotal,
      discount,
      appliedPromo,
      shipping,
      total,
      freeShipThreshold: FREE_SHIP_THRESHOLD,
      remainingForFreeShip,
      freeShipPercent
    };
  }

  window.LUMI_STORE = {
    FREE_SHIP_THRESHOLD,
    PROMO_CODES,
    formatVND,
    getProductById,
    getProductBySlug,
    getState: () => state,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    calcCartTotals,
    addToCart(productId, qty = 1) {
      const product = getProductById(productId);
      if (!product) return;
      const existing = state.cart.find((c) => c.productId === productId);
      if (existing) {
        existing.qty = Math.min(99, existing.qty + qty);
      } else {
        state.cart.push({ productId, qty: Math.min(99, Math.max(1, qty)) });
      }
      save();
      emit();
    },
    updateCartQty(productId, qty) {
      if (qty <= 0) {
        this.removeFromCart(productId);
        return;
      }
      const existing = state.cart.find((c) => c.productId === productId);
      if (existing) {
        existing.qty = Math.min(99, qty);
        save();
        emit();
      }
    },
    removeFromCart(productId) {
      state.cart = state.cart.filter((c) => c.productId !== productId);
      save();
      emit();
    },
    clearCart() {
      state.cart = [];
      state.promoCode = '';
      save();
      emit();
    },
    toggleWishlist(productId) {
      const exists = state.wishlist.includes(productId);
      if (exists) {
        state.wishlist = state.wishlist.filter((id) => id !== productId);
      } else {
        state.wishlist.push(productId);
      }
      save();
      emit();
      return !exists;
    },
    isWishlisted(productId) {
      return state.wishlist.includes(productId);
    },
    applyPromo(rawCode) {
      const code = (rawCode || '').trim().toUpperCase();
      if (!code) {
        state.promoCode = '';
        save();
        emit();
        return { ok: true, message: 'Đã gỡ mã ưu đãi.' };
      }
      const rule = PROMO_CODES[code];
      if (!rule) {
        return { ok: false, message: 'Mã ưu đãi chưa hợp lệ. Thử LUMI10 hoặc GREEN15.' };
      }
      const { subtotal } = calcCartTotals();
      if (rule.minSubtotal && subtotal < rule.minSubtotal) {
        return {
          ok: false,
          message: `Mã ${code} áp dụng cho đơn từ ${formatVND(rule.minSubtotal)}.`
        };
      }
      state.promoCode = code;
      save();
      emit();
      return { ok: true, message: `Đã áp dụng: ${rule.label}.` };
    },
    subscribeNewsletter(email) {
      const normalized = email.trim().toLowerCase();
      if (state.newsletter.includes(normalized)) {
        return { ok: true, duplicate: true };
      }
      state.newsletter.push(normalized);
      save();
      emit();
      return { ok: true, duplicate: false };
    },
    saveUser(profile) {
      state.user = { ...state.user, ...profile };
      save();
      emit();
    },
    saveDraftOrder(order) {
      const entry = {
        ...order,
        id: 'DEMO-' + Date.now().toString().slice(-6),
        createdAt: new Date().toLocaleString('vi-VN'),
        status: 'Bản xem trước (Chưa gửi đơn thật)'
      };
      state.draftOrders.unshift(entry);
      if (state.draftOrders.length > 10) state.draftOrders = state.draftOrders.slice(0, 10);
      save();
      emit();
      return entry;
    }
  };
})();
