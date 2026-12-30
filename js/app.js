/* ==========================================================================
   LUMI CONCEPT VN — Application Router, Event Delegation & Interactions
   ========================================================================== */

(function () {
  const appEl = document.getElementById('app-root');
  const headerSlot = document.getElementById('header-slot');
  const footerSlot = document.getElementById('footer-slot');
  const backdrop = document.getElementById('backdrop');
  const mobileNav = document.getElementById('mobile-nav');
  const cartDrawer = document.getElementById('cart-drawer');
  const searchModal = document.getElementById('search-modal');
  const accountModal = document.getElementById('account-modal');
  const contentModal = document.getElementById('content-modal');

  let currentPdpQty = 1;

  function parseRoute() {
    const raw = (window.location.hash || '#/').replace(/^#/, '');
    const path = raw.startsWith('/') ? raw : '/' + raw;
    return path.replace(/\/+$/, '') || '/';
  }

  function closeAllOverlays() {
    backdrop.classList.remove('open');
    mobileNav.classList.remove('open');
    cartDrawer.classList.remove('open');
    searchModal.classList.remove('open');
    accountModal.classList.remove('open');
    contentModal.classList.remove('open');
    const filterSidebar = document.getElementById('filter-sidebar');
    if (filterSidebar) filterSidebar.classList.remove('open');
    document.body.classList.remove('no-scroll');
  }

  function openBackdrop() {
    backdrop.classList.add('open');
    document.body.classList.add('no-scroll');
  }

  function openCartDrawer() {
    closeAllOverlays();
    cartDrawer.innerHTML = window.LUMI_UI.renderCartDrawerContent();
    cartDrawer.classList.add('open');
    openBackdrop();
  }

  function openSearchModal() {
    closeAllOverlays();
    searchModal.classList.add('open');
    openBackdrop();
    const input = document.getElementById('global-search-input');
    const results = document.getElementById('global-search-results');
    if (results) results.innerHTML = window.LUMI_UI.renderSearchResults(input ? input.value : '');
    if (input) setTimeout(() => input.focus(), 60);
  }

  function openAccountModal() {
    closeAllOverlays();
    const dialog = accountModal.querySelector('.modal-dialog');
    if (dialog) dialog.innerHTML = window.LUMI_UI.renderAccountModalContent();
    accountModal.classList.add('open');
    openBackdrop();
  }

  function openContentModal(html) {
    closeAllOverlays();
    const dialog = contentModal.querySelector('.modal-dialog');
    if (dialog) {
      dialog.innerHTML = `
        <button class="modal-close" data-action="close-overlays" aria-label="Đóng">${window.LUMI_UI.icons.close}</button>
        ${html}
      `;
    }
    contentModal.classList.add('open');
    openBackdrop();
  }

  function syncCartUI() {
    const { itemCount } = window.LUMI_STORE.calcCartTotals();
    const badge = document.getElementById('header-cart-badge');
    if (badge) {
      badge.textContent = itemCount;
      badge.classList.toggle('empty', itemCount === 0);
    }
    if (cartDrawer.classList.contains('open')) {
      cartDrawer.innerHTML = window.LUMI_UI.renderCartDrawerContent();
    }
  }

  function setupScrollReveal() {
    const nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    nodes.forEach((n) => io.observe(n));
  }

  function renderRoute(scrollTop = true) {
    const path = parseRoute();
    let navActive = '/';
    let pageHtml = '';
    let pageTitle = 'LUMI CONCEPT VN — Green Cosmetics | LumiconceptVN';

    if (path === '/') {
      navActive = '/';
      pageHtml = window.LUMI_PAGES.renderHome();
    } else if (path === '/san-pham') {
      navActive = '/san-pham';
      pageHtml = window.LUMI_PAGES.renderCatalog();
      pageTitle = 'Sản phẩm (27 dòng Nấm sữa chàm) — LUMI CONCEPT VN';
    } else if (path.startsWith('/san-pham/')) {
      navActive = '/san-pham';
      const slug = path.replace('/san-pham/', '');
      currentPdpQty = 1;
      pageHtml = window.LUMI_PAGES.renderProductDetail(slug);
      const p = window.LUMI_STORE.getProductBySlug(slug);
      if (p) pageTitle = `${p.name} — LUMI CONCEPT VN`;
    } else if (path === '/cau-chuyen') {
      navActive = '/cau-chuyen';
      pageHtml = window.LUMI_PAGES.renderAbout();
      pageTitle = 'Câu chuyện thương hiệu — LUMI CONCEPT VN';
    } else if (path === '/thanh-phan') {
      navActive = '/thanh-phan';
      pageHtml = window.LUMI_PAGES.renderIngredients();
      pageTitle = 'Thành phần thiên nhiên — LUMI CONCEPT VN';
    } else if (path === '/blog') {
      navActive = '/blog';
      pageHtml = window.LUMI_PAGES.renderBlog();
      pageTitle = 'Blog & Nhật ký xanh — LUMI CONCEPT VN';
    } else if (path === '/lien-he') {
      navActive = '/lien-he';
      pageHtml = window.LUMI_PAGES.renderContact();
      pageTitle = 'Liên hệ — LUMI CONCEPT VN';
    } else if (path === '/gio-hang') {
      navActive = '';
      pageHtml = window.LUMI_PAGES.renderCartPage();
      pageTitle = 'Giỏ hàng — LUMI CONCEPT VN';
    } else if (path === '/thanh-toan') {
      navActive = '';
      pageHtml = window.LUMI_PAGES.renderCheckoutPage();
      pageTitle = 'Xem trước thanh toán — LUMI CONCEPT VN';
    } else {
      pageHtml = window.LUMI_PAGES.renderHome();
    }

    document.title = pageTitle;
    headerSlot.innerHTML = window.LUMI_UI.renderHeader(navActive);
    appEl.innerHTML = pageHtml;
    footerSlot.innerHTML = window.LUMI_UI.renderFooter();

    // Update mobile nav active link
    mobileNav.querySelectorAll('.mobile-nav__link').forEach((link) => {
      const target = link.getAttribute('href').replace(/^#/, '');
      link.classList.toggle('active', target === navActive);
    });

    if (scrollTop) window.scrollTo({ top: 0, behavior: 'instant' });
    setupScrollReveal();
  }

  // Subscribe to store updates
  window.LUMI_STORE.subscribe(() => {
    syncCartUI();
    const path = parseRoute();
    if (path === '/gio-hang' || path === '/thanh-toan') {
      renderRoute(false);
    }
  });

  // Global click delegation
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-action]');
    if (!trigger) return;

    const action = trigger.getAttribute('data-action');

    switch (action) {
      case 'open-mobile-nav':
        closeAllOverlays();
        mobileNav.classList.add('open');
        openBackdrop();
        break;
      case 'open-cart':
        openCartDrawer();
        break;
      case 'open-search':
        openSearchModal();
        break;
      case 'open-account':
        openAccountModal();
        break;
      case 'open-filter-drawer': {
        const sb = document.getElementById('filter-sidebar');
        if (sb) {
          sb.classList.add('open');
          openBackdrop();
        }
        break;
      }
      case 'close-overlays':
        closeAllOverlays();
        break;
      case 'add-to-cart': {
        const id = trigger.getAttribute('data-id');
        window.LUMI_STORE.addToCart(id, 1);
        const prod = window.LUMI_STORE.getProductById(id);
        window.LUMI_UI.showToast(`Đã thêm "${prod ? prod.name : 'sản phẩm'}" vào giỏ hàng.`);
        break;
      }
      case 'pdp-add-cart': {
        const id = trigger.getAttribute('data-id');
        window.LUMI_STORE.addToCart(id, currentPdpQty);
        openCartDrawer();
        break;
      }
      case 'pdp-buy-now': {
        const id = trigger.getAttribute('data-id');
        window.LUMI_STORE.addToCart(id, currentPdpQty);
        window.location.hash = '#/thanh-toan';
        break;
      }
      case 'pdp-qty-dec': {
        currentPdpQty = Math.max(1, currentPdpQty - 1);
        const span = document.getElementById('pdp-qty-value');
        if (span) span.textContent = currentPdpQty;
        break;
      }
      case 'pdp-qty-inc': {
        currentPdpQty = Math.min(20, currentPdpQty + 1);
        const span = document.getElementById('pdp-qty-value');
        if (span) span.textContent = currentPdpQty;
        break;
      }
      case 'cart-inc': {
        const id = trigger.getAttribute('data-id');
        const item = window.LUMI_STORE.getState().cart.find((c) => c.productId === id);
        if (item) window.LUMI_STORE.updateCartQty(id, item.qty + 1);
        break;
      }
      case 'cart-dec': {
        const id = trigger.getAttribute('data-id');
        const item = window.LUMI_STORE.getState().cart.find((c) => c.productId === id);
        if (item) window.LUMI_STORE.updateCartQty(id, item.qty - 1);
        break;
      }
      case 'cart-remove': {
        const id = trigger.getAttribute('data-id');
        window.LUMI_STORE.removeFromCart(id);
        window.LUMI_UI.showToast('Đã xóa sản phẩm khỏi giỏ hàng.', 'warning');
        break;
      }
      case 'clear-cart':
        window.LUMI_STORE.clearCart();
        window.LUMI_UI.showToast('Đã làm trống giỏ hàng.', 'warning');
        break;
      case 'toggle-wish': {
        const id = trigger.getAttribute('data-id');
        const added = window.LUMI_STORE.toggleWishlist(id);
        document.querySelectorAll(`[data-action="toggle-wish"][data-id="${id}"]`).forEach((btn) => {
          btn.classList.toggle('active', added);
          btn.innerHTML = added ? window.LUMI_UI.icons.heartFill : window.LUMI_UI.icons.heart;
        });
        window.LUMI_UI.showToast(added ? 'Đã lưu vào danh sách yêu thích.' : 'Đã bỏ khỏi yêu thích.', added ? 'success' : 'warning');
        break;
      }
      case 'filter-category': {
        window.LUMI_CATALOG_STATE.category = trigger.getAttribute('data-category');
        window.LUMI_CATALOG_STATE.line = 'all';
        window.LUMI_CATALOG_STATE.onlyBest = false;
        window.LUMI_CATALOG_STATE.onlySale = false;
        window.LUMI_CATALOG_STATE.query = '';
        if (parseRoute() === '/san-pham') {
          e.preventDefault();
          renderRoute(true);
        }
        break;
      }
      case 'filter-line': {
        window.LUMI_CATALOG_STATE.category = 'all';
        window.LUMI_CATALOG_STATE.line = trigger.getAttribute('data-line');
        window.LUMI_CATALOG_STATE.onlyBest = false;
        window.LUMI_CATALOG_STATE.onlySale = false;
        window.LUMI_CATALOG_STATE.query = '';
        if (parseRoute() === '/san-pham') {
          e.preventDefault();
          renderRoute(true);
        }
        break;
      }
      case 'filter-best': {
        window.LUMI_CATALOG_STATE.category = 'all';
        window.LUMI_CATALOG_STATE.line = 'all';
        window.LUMI_CATALOG_STATE.onlyBest = true;
        window.LUMI_CATALOG_STATE.onlySale = false;
        window.LUMI_CATALOG_STATE.query = '';
        break;
      }
      case 'set-filter': {
        const key = trigger.getAttribute('data-key');
        const val = trigger.getAttribute('data-value');
        window.LUMI_CATALOG_STATE[key] = val;
        closeAllOverlays();
        renderRoute(false);
        break;
      }
      case 'toggle-filter-bool': {
        const key = trigger.getAttribute('data-key');
        window.LUMI_CATALOG_STATE[key] = !window.LUMI_CATALOG_STATE[key];
        renderRoute(false);
        break;
      }
      case 'clear-filter-key': {
        const key = trigger.getAttribute('data-key');
        if (key === 'onlyBest' || key === 'onlySale') window.LUMI_CATALOG_STATE[key] = false;
        else if (key === 'query') window.LUMI_CATALOG_STATE.query = '';
        else window.LUMI_CATALOG_STATE[key] = 'all';
        renderRoute(false);
        break;
      }
      case 'reset-filters': {
        window.LUMI_CATALOG_STATE = {
          category: 'all',
          line: 'all',
          priceRange: 'all',
          onlyBest: false,
          onlySale: false,
          sort: 'featured',
          query: ''
        };
        closeAllOverlays();
        renderRoute(false);
        break;
      }
      case 'search-chip': {
        const kw = trigger.getAttribute('data-keyword');
        const input = document.getElementById('global-search-input');
        const results = document.getElementById('global-search-results');
        if (input) input.value = kw;
        if (results) results.innerHTML = window.LUMI_UI.renderSearchResults(kw);
        break;
      }
      case 'swap-pdp-img': {
        const img = trigger.getAttribute('data-img');
        const mainImg = document.getElementById('pdp-main-img');
        if (mainImg && img) mainImg.src = img;
        document.querySelectorAll('.pdp-thumb').forEach((t) => t.classList.remove('active'));
        trigger.classList.add('active');
        break;
      }
      case 'switch-tab': {
        const tab = trigger.getAttribute('data-tab');
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === trigger));
        document.querySelectorAll('.tab-panel').forEach((p) => p.classList.toggle('active', p.id === `tab-${tab}`));
        break;
      }
      case 'open-article': {
        const id = trigger.getAttribute('data-id');
        const art = window.LUMI_DATA.ARTICLES.find((a) => a.id === id);
        if (!art) break;
        openContentModal(`
          <span class="eyebrow">${window.LUMI_UI.escapeHTML(art.category)} · ${window.LUMI_UI.escapeHTML(art.date)}</span>
          <h2 class="font-serif" style="font-size:2rem;line-height:1.2;margin-bottom:1.25rem;">${window.LUMI_UI.escapeHTML(art.title)}</h2>
          <img src="${art.image}" alt="${window.LUMI_UI.escapeHTML(art.title)}" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:12px;margin-bottom:1.5rem;" />
          <div style="display:grid;gap:1rem;color:var(--lumi-ink);line-height:1.8;font-size:0.95rem;">
            ${art.content.map((p) => `<p>${window.LUMI_UI.escapeHTML(p)}</p>`).join('')}
          </div>
        `);
        break;
      }
      case 'open-policy': {
        const key = trigger.getAttribute('data-policy');
        const pol = window.LUMI_DATA.POLICIES[key];
        if (!pol) break;
        const bodyHtml = pol.sections
          ? pol.sections
              .map(
                (sec) => `
              <div style="margin-bottom:1.15rem;">
                <h3 class="font-serif" style="font-size:1.08rem;color:var(--lumi-navy);margin-bottom:0.45rem;">${window.LUMI_UI.escapeHTML(sec.heading)}</h3>
                ${
                  sec.ordered
                    ? `<ol class="step-list" style="margin:0;">${sec.items
                        .map(
                          (item, idx) =>
                            `<li style="margin-bottom:0.5rem;"><span class="step-list__num">${idx + 1}</span><span>${window.LUMI_UI.escapeHTML(item)}</span></li>`
                        )
                        .join('')}</ol>`
                    : `<ul class="check-list" style="margin:0;">${sec.items
                        .map((item) => `<li>${window.LUMI_UI.escapeHTML(item)}</li>`)
                        .join('')}</ul>`
                }
              </div>
            `
              )
              .join('') +
            (pol.items && pol.items.length
              ? `<div style="margin-top:1.1rem;padding-top:0.9rem;border-top:1px solid var(--lumi-border);font-size:0.86rem;color:var(--lumi-muted);">${pol.items
                  .map((i) => `<p style="margin-bottom:0.35rem;">• ${window.LUMI_UI.escapeHTML(i)}</p>`)
                  .join('')}</div>`
              : '')
          : `<ul class="check-list">${pol.items.map((i) => `<li>${window.LUMI_UI.escapeHTML(i)}</li>`).join('')}</ul>`;

        openContentModal(`
          <span class="eyebrow">Thông tin LumiconceptVN</span>
          <h2 class="font-serif" style="font-size:1.85rem;margin-bottom:1.1rem;">${window.LUMI_UI.escapeHTML(pol.title)}</h2>
          ${bodyHtml}
        `);
        break;
      }
    }
  });

  // Input & Change listeners
  document.addEventListener('input', (e) => {
    if (e.target.id === 'global-search-input') {
      const results = document.getElementById('global-search-results');
      if (results) results.innerHTML = window.LUMI_UI.renderSearchResults(e.target.value);
    }
    if (e.target.id === 'catalog-search-input') {
      window.LUMI_CATALOG_STATE.query = e.target.value;
      const start = e.target.selectionStart;
      renderRoute(false);
      const next = document.getElementById('catalog-search-input');
      if (next) {
        next.focus();
        next.setSelectionRange(start, start);
      }
    }
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'catalog-sort') {
      window.LUMI_CATALOG_STATE.sort = e.target.value;
      renderRoute(false);
    }
  });

  // Form submissions
  document.addEventListener('submit', (e) => {
    // 1. Newsletter form
    if (e.target.id === 'newsletter-form') {
      e.preventDefault();
      const input = document.getElementById('newsletter-email');
      const feedback = document.getElementById('newsletter-feedback');
      const email = (input.value || '').trim();
      const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!isValid) {
        feedback.style.color = '#ffcdc9';
        feedback.textContent = 'Vui lòng nhập địa chỉ email hợp lệ (ví dụ: ten@email.com).';
        input.focus();
        return;
      }
      const res = window.LUMI_STORE.subscribeNewsletter(email);
      feedback.style.color = '#c7ea84';
      feedback.textContent = res.duplicate
        ? 'Email này đã được lưu trong danh sách nhận tin trên thiết bị của bạn.'
        : 'Cảm ơn bạn đã đăng ký! Email đã được lưu cục bộ (chế độ demo frontend).';
      input.value = '';
      window.LUMI_UI.showToast('Đăng ký bản tin thành công!');
    }

    // 2. Promo code form
    if (e.target.id === 'promo-form') {
      e.preventDefault();
      const input = document.getElementById('promo-input');
      const feedback = document.getElementById('promo-feedback');
      const res = window.LUMI_STORE.applyPromo(input.value);
      if (feedback) {
        feedback.style.color = res.ok ? 'var(--lumi-green-dark)' : 'var(--status-danger)';
        feedback.textContent = res.message;
      }
      if (res.ok) window.LUMI_UI.showToast(res.message);
    }

    // 3. Account profile form
    if (e.target.id === 'account-profile-form') {
      e.preventDefault();
      window.LUMI_STORE.saveUser({
        name: document.getElementById('acc-name').value.trim(),
        phone: document.getElementById('acc-phone').value.trim(),
        email: document.getElementById('acc-email').value.trim(),
        address: document.getElementById('acc-address').value.trim()
      });
      window.LUMI_UI.showToast('Đã lưu thông tin thành viên trên thiết bị.');
    }

    // 4. Contact form
    if (e.target.id === 'contact-form') {
      e.preventDefault();
      const name = document.getElementById('ct-name').value.trim();
      const email = document.getElementById('ct-email').value.trim();
      const message = document.getElementById('ct-message').value.trim();
      const fb = document.getElementById('contact-feedback');
      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
        fb.innerHTML = `<div class="form-error">Vui lòng nhập đầy đủ họ tên, email hợp lệ và nội dung tối thiểu 10 ký tự.</div>`;
        return;
      }
      fb.innerHTML = `<div class="notice-banner">${window.LUMI_UI.icons.info}<span>Đã ghi nhận nội dung xem trước từ <strong>${window.LUMI_UI.escapeHTML(name)}</strong>. Website hiện chưa kết nối máy chủ gửi email thật.</span></div>`;
      e.target.reset();
      window.LUMI_UI.showToast('Đã xác nhận form liên hệ (demo).');
    }

    // 5. Checkout draft preview form (NO fake real payment!)
    if (e.target.id === 'checkout-form') {
      e.preventDefault();
      const name = document.getElementById('co-name').value.trim();
      const phone = document.getElementById('co-phone').value.trim();
      const email = document.getElementById('co-email').value.trim();
      const city = document.getElementById('co-city').value.trim();
      const district = document.getElementById('co-district').value.trim();
      const address = document.getElementById('co-address').value.trim();
      const note = document.getElementById('co-note').value.trim();
      const payment = (e.target.querySelector('input[name="payment"]:checked') || {}).value || 'COD';
      const errBox = document.getElementById('checkout-error');

      const phoneOk = /^(0|\+84)[0-9]{8,10}$/.test(phone.replace(/\s+/g, ''));
      if (!name || !phoneOk || !city || !district || !address) {
        errBox.textContent = 'Vui lòng điền đầy đủ họ tên, số điện thoại Việt Nam hợp lệ, tỉnh/thành, quận/huyện và địa chỉ giao hàng.';
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errBox.textContent = 'Địa chỉ email chưa đúng định dạng.';
        return;
      }
      errBox.textContent = '';

      const totals = window.LUMI_STORE.calcCartTotals();
      window.LUMI_STORE.saveUser({ name, phone, email, address });
      const draft = window.LUMI_STORE.saveDraftOrder({
        customer: { name, phone, email, city, district, address, note },
        paymentMethod: payment,
        itemCount: totals.itemCount,
        subtotal: totals.subtotal,
        discount: totals.discount,
        shipping: totals.shipping,
        total: totals.total
      });

      openContentModal(`
        <span class="eyebrow">Bản xem trước đơn hàng · Chưa thanh toán thật</span>
        <h2 class="font-serif" style="font-size:2rem;margin-bottom:0.75rem;">Đã lưu bản nháp ${draft.id}</h2>
        <div class="notice-banner" style="margin-bottom:1.25rem;">
          ${window.LUMI_UI.icons.info}
          <span>Đây là <strong>giao diện mô phỏng Frontend</strong>. Chưa có giao dịch thanh toán, trừ tiền hay đơn hàng thật nào được gửi đi. Bạn có thể xem lại bản nháp này trong biểu tượng Tài khoản.</span>
        </div>
        <div style="background:var(--lumi-cream);padding:1rem 1.25rem;border-radius:10px;border:1px solid var(--lumi-border);font-size:0.88rem;display:grid;gap:0.45rem;">
          <div><strong>Người nhận:</strong> ${window.LUMI_UI.escapeHTML(name)} (${window.LUMI_UI.escapeHTML(phone)})</div>
          <div><strong>Địa chỉ:</strong> ${window.LUMI_UI.escapeHTML(address)}, ${window.LUMI_UI.escapeHTML(district)}, ${window.LUMI_UI.escapeHTML(city)}</div>
          <div><strong>Phương thức dự kiến:</strong> ${window.LUMI_UI.escapeHTML(payment)}</div>
          <div><strong>Tổng giá trị tạm tính:</strong> <strong style="color:var(--lumi-navy);">${window.LUMI_STORE.formatVND(totals.total)}</strong></div>
        </div>
        <div style="display:flex;gap:0.75rem;margin-top:1.5rem;flex-wrap:wrap;">
          <a href="#/san-pham" class="btn btn--primary btn--sm" data-action="close-overlays">Tiếp tục khám phá</a>
          <button class="btn btn--outline btn--sm" data-action="close-overlays">Đóng xem trước</button>
        </div>
      `);
    }
  });

  // Backdrop click & Escape key
  backdrop.addEventListener('click', closeAllOverlays);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // Close overlays when clicking mobile nav link
  mobileNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeAllOverlays();
  });

  // Sticky header shadow
  window.addEventListener('scroll', () => {
    const header = document.getElementById('site-header');
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  });

  // Hash navigation
  window.addEventListener('hashchange', () => renderRoute(true));

  // Initial render
  renderRoute(true);
})();
