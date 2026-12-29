/* ==========================================================================
   LUMI CONCEPT VN — Reusable UI Components
   Header, Footer, Product Card, Cart Drawer, Search Overlay, Account & Modals
   ========================================================================== */

window.LUMI_UI = (function () {
  const icons = {
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21a8 8 0 0 0-16 0"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
    bag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    heartFill: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    star: `<svg viewBox="0 0 20 20"><path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.77l-5.2 2.74.99-5.79-4.21-4.1 5.82-.85L10 1.5z"/></svg>`,
    leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`,
    drop: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path></svg>`,
    truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`,
    filter: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>`
  };

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderStars(rating = 5) {
    const full = Math.round(rating);
    let html = '<span class="stars" aria-label="Đánh giá ' + rating + ' trên 5 sao">';
    for (let i = 0; i < 5; i++) {
      html += i < full ? icons.star : `<span style="opacity:0.25">${icons.star}</span>`;
    }
    html += '</span>';
    return html;
  }

  function renderHeader(activeRoute = '/') {
    const navItems = [
      { href: '#/', key: '/', label: 'Trang chủ' },
      { href: '#/san-pham', key: '/san-pham', label: 'Sản phẩm' },
      { href: '#/cau-chuyen', key: '/cau-chuyen', label: 'Câu chuyện thương hiệu' },
      { href: '#/thanh-phan', key: '/thanh-phan', label: 'Thành phần thiên nhiên' },
      { href: '#/blog', key: '/blog', label: 'Blog' },
      { href: '#/lien-he', key: '/lien-he', label: 'Liên hệ' }
    ];
    const { itemCount } = window.LUMI_STORE.calcCartTotals();
    const brand = window.LUMI_DATA.BRAND;

    return `
      <div class="announcement-bar">
        <span><strong>LumiconceptVN</strong> · Miễn phí vận chuyển dự kiến cho đơn từ 499.000₫ · Dùng mã demo <strong>LUMI10</strong> giảm 10%</span>
      </div>
      <header class="site-header" id="site-header">
        <div class="container header-inner">
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <button class="icon-btn mobile-menu-btn" data-action="open-mobile-nav" aria-label="Mở menu điều hướng">
              ${icons.menu}
            </button>
            <a href="#/" class="brand-logo" aria-label="LUMI CONCEPT VN — Green Cosmetics">
              <img src="${brand.logo}" alt="Logo LUMI CONCEPT VN — Green Cosmetics" class="brand-logo__img" />
            </a>
          </div>

          <nav class="main-nav" aria-label="Điều hướng chính">
            ${navItems
              .map(
                (item) => `
              <a href="${item.href}" class="nav-link ${activeRoute === item.key ? 'active' : ''}">
                ${item.label}
              </a>
            `
              )
              .join('')}
          </nav>

          <div class="header-actions">
            <button class="icon-btn" data-action="open-search" aria-label="Tìm kiếm sản phẩm" title="Tìm kiếm">
              ${icons.search}
            </button>
            <button class="icon-btn" data-action="open-account" aria-label="Tài khoản khách hàng" title="Tài khoản">
              ${icons.user}
            </button>
            <button class="icon-btn" data-action="open-cart" aria-label="Mở giỏ hàng" title="Giỏ hàng">
              ${icons.bag}
              <span class="cart-badge ${itemCount === 0 ? 'empty' : ''}" id="header-cart-badge">${itemCount}</span>
            </button>
          </div>
        </div>
      </header>
    `;
  }

  function renderFooter() {
    const brand = window.LUMI_DATA.BRAND;
    return `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="#/" class="footer-logo-box" aria-label="LUMI CONCEPT VN">
                <img src="${brand.logo}" alt="LUMI CONCEPT VN Logo" />
              </a>
              <p class="footer-desc">
                <strong>${brand.name}</strong> (${brand.domain}) — Thương hiệu mỹ phẩm thiên nhiên Việt Nam định hướng
                <em>${brand.slogan}</em>. Tôn vinh vẻ đẹp thuần khiết từ cảm hứng Nấm sữa chàm và thảo mộc bản địa.
              </p>
              <div class="social-row">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Facebook LUMI CONCEPT VN">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Instagram LUMI CONCEPT VN">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="TikTok LUMI CONCEPT VN">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="YouTube LUMI CONCEPT VN">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon fill="#082654" points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h4 class="footer-heading">Khám phá</h4>
              <ul class="footer-links">
                <li><a href="#/san-pham">Tất cả 27 sản phẩm</a></li>
                <li><a href="#/cau-chuyen">Câu chuyện thương hiệu</a></li>
                <li><a href="#/thanh-phan">Thành phần thiên nhiên</a></li>
                <li><a href="#/blog">Blog & Cẩm nang làm đẹp</a></li>
                <li><a href="#/lien-he">Liên hệ LumiconceptVN</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Hỗ trợ & Chính sách</h4>
              <ul class="footer-links">
                <li><button data-action="open-policy" data-policy="mua-hang">Chính sách mua hàng</button></li>
                <li><button data-action="open-policy" data-policy="van-chuyen">Vận chuyển & đổi trả</button></li>
                <li><button data-action="open-policy" data-policy="bao-mat">Chính sách bảo mật</button></li>
                <li><a href="#/gio-hang">Giỏ hàng của bạn</a></li>
                <li><a href="#/thanh-toan">Xem trước thanh toán</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-heading">Thông tin liên hệ</h4>
              <ul class="footer-contact">
                <li>${icons.mapPin}<span>${brand.address}</span></li>
                <li>${icons.phone}<span>${brand.phone}</span></li>
                <li>${icons.mail}<span>${brand.email}</span></li>
                <li>${icons.leaf}<span>${brand.hours}</span></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© 2026 <strong>LUMI CONCEPT VN</strong> · ${brand.domainUrl}. Tất cả nội dung sản phẩm & giá mang tính minh họa.</span>
            <span>Green Cosmetics · Made with Vietnamese botanical inspiration.</span>
          </div>
        </div>
      </footer>
    `;
  }

  function renderProductCard(product) {
    const isWish = window.LUMI_STORE.isWishlisted(product.id);
    const hasSale = product.originalPrice && product.originalPrice > product.price;
    const discountPct = hasSale
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card__media">
          <div class="product-card__badges">
            ${hasSale ? `<span class="pill pill--sale">-${discountPct}%</span>` : ''}
            ${product.isBestSeller ? `<span class="pill pill--best">Bán chạy</span>` : ''}
            ${!product.isBestSeller && product.isNew ? `<span class="pill pill--stock">Mới</span>` : ''}
          </div>
          <button
            class="product-card__wish ${isWish ? 'active' : ''}"
            data-action="toggle-wish"
            data-id="${product.id}"
            aria-label="${isWish ? 'Bỏ khỏi yêu thích' : 'Thêm vào yêu thích'}"
            title="Yêu thích"
          >
            ${isWish ? icons.heartFill : icons.heart}
          </button>
          <a href="#/san-pham/${product.slug}" style="display:flex;width:100%;height:100%;align-items:center;justify-content:center;" aria-label="Xem ${escapeHTML(product.name)}">
            <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
          </a>
        </div>

        <div class="product-card__body">
          <div class="product-card__top-meta">
            <span class="product-card__category">${escapeHTML(product.categoryName)}</span>
            <span class="pill ${product.badgeClass}">${escapeHTML(product.variantLabel.split('·')[0].trim())}</span>
          </div>

          <a href="#/san-pham/${product.slug}" class="product-card__title">
            ${escapeHTML(product.name)}
          </a>

          <p class="product-card__sub">${escapeHTML(product.volume)} · Chiết xuất Nấm sữa chàm</p>

          <div class="product-card__rating">
            ${renderStars(product.rating)}
            <span>${product.rating.toFixed(1)} (${product.reviewCount})</span>
          </div>

          <div class="product-card__footer">
            <div class="price-row">
              <div class="price-group">
                <span class="price-current">${window.LUMI_STORE.formatVND(product.price)}</span>
                ${hasSale ? `<span class="price-old">${window.LUMI_STORE.formatVND(product.originalPrice)}</span>` : ''}
              </div>
              <span class="stock-dot">${product.inStock ? 'Còn hàng' : 'Hết hàng'}</span>
            </div>

            <button
              class="btn btn--primary btn--sm btn--full"
              data-action="add-to-cart"
              data-id="${product.id}"
            >
              ${icons.bag.replace('<svg', '<svg width="15" height="15"')}
              <span>Thêm vào giỏ</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderCartDrawerContent() {
    const totals = window.LUMI_STORE.calcCartTotals();
    const { items, itemCount, subtotal, remainingForFreeShip, freeShipPercent } = totals;

    const shippingBar =
      remainingForFreeShip > 0
        ? `Mua thêm <strong>${window.LUMI_STORE.formatVND(remainingForFreeShip)}</strong> để được miễn phí vận chuyển (dự kiến).`
        : `Tuyệt vời! Đơn hàng của bạn đạt ngưỡng <strong>miễn phí vận chuyển dự kiến</strong>.`;

    return `
      <div class="drawer-header">
        <h3>Giỏ hàng (${itemCount})</h3>
        <button class="icon-btn" data-action="close-overlays" aria-label="Đóng giỏ hàng">${icons.close}</button>
      </div>
      ${
        items.length > 0
          ? `
        <div class="shipping-progress">
          <div>${shippingBar}</div>
          <div class="shipping-progress__bar">
            <div class="shipping-progress__fill" style="width:${freeShipPercent}%"></div>
          </div>
        </div>
      `
          : ''
      }
      <div class="drawer-body">
        ${
          items.length === 0
            ? `
          <div class="empty-state">
            ${icons.bag}
            <h4>Giỏ hàng đang trống</h4>
            <p>Khám phá 27 sản phẩm mỹ phẩm thiên nhiên chiết xuất Nấm sữa chàm của LUMI CONCEPT VN.</p>
            <a href="#/san-pham" class="btn btn--primary btn--sm" data-action="close-overlays">Khám phá sản phẩm</a>
          </div>
        `
            : items
                .map(
                  (entry) => `
          <div class="cart-item">
            <a href="#/san-pham/${entry.product.slug}" class="cart-item__img" data-action="close-overlays">
              <img src="${entry.product.image}" alt="${escapeHTML(entry.product.name)}" />
            </a>
            <div>
              <a href="#/san-pham/${entry.product.slug}" class="cart-item__title" data-action="close-overlays">
                ${escapeHTML(entry.product.name)}
              </a>
              <div class="cart-item__meta">${escapeHTML(entry.product.volume)} · ${escapeHTML(entry.product.variantLabel)}</div>
              <div class="cart-item__row">
                <div class="qty-stepper">
                  <button data-action="cart-dec" data-id="${entry.product.id}" aria-label="Giảm số lượng">−</button>
                  <span>${entry.qty}</span>
                  <button data-action="cart-inc" data-id="${entry.product.id}" aria-label="Tăng số lượng">+</button>
                </div>
                <span class="cart-item__price">${window.LUMI_STORE.formatVND(entry.lineTotal)}</span>
              </div>
              <button class="remove-btn" data-action="cart-remove" data-id="${entry.product.id}">Xóa sản phẩm</button>
            </div>
          </div>
        `
                )
                .join('')
        }
      </div>
      ${
        items.length > 0
          ? `
        <div class="drawer-footer">
          <div class="drawer-subtotal">
            <span>Tạm tính</span>
            <strong>${window.LUMI_STORE.formatVND(subtotal)}</strong>
          </div>
          <p class="drawer-note">Giá tạm tính chưa bao gồm mã ưu đãi. Giỏ hàng tự động lưu trên thiết bị.</p>
          <div style="display:grid;gap:0.6rem;">
            <a href="#/thanh-toan" class="btn btn--primary btn--full" data-action="close-overlays">Xem trước thanh toán</a>
            <a href="#/gio-hang" class="btn btn--outline btn--sm btn--full" data-action="close-overlays">Xem giỏ hàng chi tiết</a>
          </div>
        </div>
      `
          : ''
      }
    `;
  }

  function renderSearchResults(query = '') {
    const q = query.trim().toLowerCase();
    const list = !q
      ? window.LUMI_DATA.PRODUCTS.filter((p) => p.isBestSeller).slice(0, 6)
      : window.LUMI_DATA.PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.englishName.toLowerCase().includes(q) ||
            p.categoryName.toLowerCase().includes(q) ||
            p.variantLabel.toLowerCase().includes(q) ||
            p.shortDesc.toLowerCase().includes(q)
        );

    if (list.length === 0) {
      return `
        <div style="grid-column:1/-1;text-align:center;padding:2rem 1rem;color:var(--lumi-muted);">
          Không tìm thấy sản phẩm phù hợp với "<strong>${escapeHTML(query)}</strong>". Thử từ khóa: Serum, Toner, Da dầu, Chống nắng...
        </div>
      `;
    }

    return list
      .slice(0, 8)
      .map(
        (p) => `
      <a href="#/san-pham/${p.slug}" class="search-result-item" data-action="close-overlays">
        <img src="${p.image}" alt="${escapeHTML(p.name)}" />
        <div style="min-width:0;flex:1;">
          <div style="font-size:0.86rem;font-weight:600;color:var(--lumi-navy);line-height:1.3;">${escapeHTML(p.name)}</div>
          <div style="font-size:0.75rem;color:var(--lumi-muted);margin-top:2px;">${escapeHTML(p.categoryName)} · ${escapeHTML(p.volume)}</div>
          <div style="font-size:0.86rem;font-weight:700;color:var(--lumi-green-dark);margin-top:3px;">${window.LUMI_STORE.formatVND(p.price)}</div>
        </div>
      </a>
    `
      )
      .join('');
  }

  function renderAccountModalContent() {
    const state = window.LUMI_STORE.getState();
    const wishlistProducts = state.wishlist.map((id) => window.LUMI_STORE.getProductById(id)).filter(Boolean);

    return `
      <button class="modal-close" data-action="close-overlays" aria-label="Đóng">${icons.close}</button>
      <span class="eyebrow">Tài khoản LumiconceptVN (Demo)</span>
      <h2 class="font-serif" style="font-size:2rem;margin-bottom:0.5rem;">Không gian thành viên LUMI</h2>
      <p style="font-size:0.86rem;color:var(--lumi-muted);margin-bottom:1.25rem;">
        Thông tin dưới đây được lưu cục bộ trên trình duyệt để hỗ trợ điền nhanh khi xem trước đơn hàng.
      </p>

      <form id="account-profile-form" class="form-grid" style="margin-bottom:1.75rem;">
        <div class="form-group">
          <label class="form-label" for="acc-name">Họ và tên</label>
          <input class="form-control" id="acc-name" value="${escapeHTML(state.user.name)}" placeholder="Nguyễn Minh Anh" />
        </div>
        <div class="form-group">
          <label class="form-label" for="acc-phone">Số điện thoại</label>
          <input class="form-control" id="acc-phone" value="${escapeHTML(state.user.phone)}" placeholder="09xx xxx xxx" />
        </div>
        <div class="form-group form-group--full">
          <label class="form-label" for="acc-email">Email</label>
          <input class="form-control" type="email" id="acc-email" value="${escapeHTML(state.user.email)}" placeholder="ban@email.com" />
        </div>
        <div class="form-group form-group--full">
          <label class="form-label" for="acc-address">Địa chỉ nhận hàng mặc định</label>
          <input class="form-control" id="acc-address" value="${escapeHTML(state.user.address)}" placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành" />
        </div>
        <div class="form-group form-group--full">
          <button type="submit" class="btn btn--primary btn--sm">Lưu thông tin cục bộ</button>
        </div>
      </form>

      <div style="border-top:1px solid var(--lumi-border);padding-top:1.25rem;margin-bottom:1.25rem;">
        <h4 style="font-size:0.95rem;margin-bottom:0.75rem;">Sản phẩm yêu thích (${wishlistProducts.length})</h4>
        ${
          wishlistProducts.length === 0
            ? `<p style="font-size:0.84rem;color:var(--lumi-muted);">Chưa có sản phẩm nào. Nhấn biểu tượng trái tim trên sản phẩm để lưu lại.</p>`
            : `<div style="display:grid;gap:0.5rem;">
                ${wishlistProducts
                  .map(
                    (p) => `
                  <div style="display:flex;align-items:center;gap:0.75rem;padding:0.5rem;border:1px solid var(--lumi-border);border-radius:8px;">
                    <img src="${p.image}" alt="${escapeHTML(p.name)}" style="width:44px;height:50px;object-fit:contain;" />
                    <a href="#/san-pham/${p.slug}" data-action="close-overlays" style="flex:1;font-size:0.84rem;font-weight:600;color:var(--lumi-navy);">${escapeHTML(p.name)}</a>
                    <span style="font-size:0.82rem;font-weight:600;">${window.LUMI_STORE.formatVND(p.price)}</span>
                    <button class="btn btn--outline btn--sm" data-action="add-to-cart" data-id="${p.id}">Thêm</button>
                  </div>
                `
                  )
                  .join('')}
              </div>`
        }
      </div>

      <div style="border-top:1px solid var(--lumi-border);padding-top:1.25rem;">
        <h4 style="font-size:0.95rem;margin-bottom:0.75rem;">Bản nháp đơn hàng demo (${state.draftOrders.length})</h4>
        ${
          state.draftOrders.length === 0
            ? `<p style="font-size:0.84rem;color:var(--lumi-muted);">Chưa có bản nháp xem trước nào.</p>`
            : `<div style="display:grid;gap:0.5rem;">
                ${state.draftOrders
                  .map(
                    (o) => `
                  <div style="padding:0.75rem;border:1px solid var(--lumi-border);border-radius:8px;background:var(--lumi-cream);font-size:0.82rem;">
                    <div style="display:flex;justify-content:space-between;font-weight:600;color:var(--lumi-navy);">
                      <span>${escapeHTML(o.id)}</span>
                      <span>${window.LUMI_STORE.formatVND(o.total)}</span>
                    </div>
                    <div style="color:var(--lumi-muted);margin-top:2px;">${escapeHTML(o.createdAt)} · ${escapeHTML(o.status)}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>`
        }
      </div>
    `;
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast toast--${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 220ms ease';
      setTimeout(() => el.remove(), 240);
    }, 2900);
  }

  return {
    icons,
    escapeHTML,
    renderStars,
    renderHeader,
    renderFooter,
    renderProductCard,
    renderCartDrawerContent,
    renderSearchResults,
    renderAccountModalContent,
    showToast
  };
})();
