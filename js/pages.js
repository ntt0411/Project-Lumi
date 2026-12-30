/* ==========================================================================
   LUMI CONCEPT VN — Complete Page Views
   Home, Catalog, PDP, About Us, Ingredients, Blog, Contact, Cart & Checkout
   ========================================================================== */

window.LUMI_PAGES = (function () {
  const { icons, escapeHTML, renderStars, renderProductCard } = window.LUMI_UI;

  // Keep catalog filter state in memory for seamless browsing
  window.LUMI_CATALOG_STATE = window.LUMI_CATALOG_STATE || {
    category: 'all',
    line: 'all',
    priceRange: 'all',
    onlyBest: false,
    onlySale: false,
    sort: 'featured',
    query: ''
  };

  /* ------------------------------------------------------------------------
     A. HOME PAGE
     ------------------------------------------------------------------------ */
  function renderHome() {
    const bestSellers = window.LUMI_DATA.PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);
    const categories = window.LUMI_DATA.CATEGORIES;
    const starIngredient = window.LUMI_DATA.INGREDIENTS[0];
    const otherIngredients = window.LUMI_DATA.INGREDIENTS.slice(1, 5);
    const reviews = window.LUMI_DATA.REVIEWS;
    const articles = window.LUMI_DATA.ARTICLES;

    return `
      <!-- 1. Hero Banner: Lactarius indigo watercolor blend + transparent official logo -->
      <section class="hero">
        <div class="hero__scrim"></div>
        <div class="container">
          <div class="hero-grid reveal is-visible">
            <div class="hero__content">
              <span class="hero__badge">Green Cosmetics · LumiconceptVN</span>
              <h1 class="hero__title">LUMI<br /><span>Concept VN</span></h1>
              <p class="hero__subtitle">
                Khám phá vẻ đẹp thuần khiết từ thiên nhiên Việt Nam. Bộ sưu tập 27 sản phẩm chăm sóc da tối giản với cảm hứng chủ đạo từ chiết xuất Nấm sữa chàm.
              </p>
              <div class="hero__actions">
                <a href="#/san-pham" class="btn btn--hero-light">
                  <span>Khám phá sản phẩm</span>
                  ${icons.arrowRight}
                </a>
                <a href="#/cau-chuyen" class="btn btn--outline-light">Câu chuyện LUMI</a>
              </div>
              <div class="hero__metrics">
                <div class="hero__metric">
                  <strong>27</strong>
                  <span>Sản phẩm thiết yếu</span>
                </div>
                <div class="hero__metric">
                  <strong>09</strong>
                  <span>Bước chăm sóc da</span>
                </div>
                <div class="hero__metric">
                  <strong>03</strong>
                  <span>Phiên bản nền da</span>
                </div>
              </div>
            </div>

            <div class="hero-brand-stage" aria-label="Biểu tượng thương hiệu LUMI CONCEPT VN">
              <div class="hero-brand-stage__orb"></div>
              <div class="hero-brand-stage__arc"></div>

              <div class="hero-brand-stage__logo">
                <img
                  src="assets/images/lumi-logo-transparent.png"
                  alt="LUMI CONCEPT VN — Green Cosmetics"
                />
              </div>

              <div class="hero-brand-stage__caption">
                <div class="hero-brand-stage__line"></div>
                <span>Lactarius indigo · Chiết xuất Nấm sữa chàm</span>
                <div class="hero-brand-stage__line"></div>
              </div>

              <a href="#/san-pham/serum-cap-am-nam-sua-cham" class="hero-spotlight">
                <img src="LUMI_27_San_Pham/13_Serum_CapAm.png" alt="Serum Cấp ẩm — Nấm sữa chàm" />
                <div>
                  <span class="hero-spotlight__label">Nổi bật · Bán chạy</span>
                  <strong>Serum Cấp ẩm 30 ml</strong>
                  <span class="hero-spotlight__price">${window.LUMI_STORE.formatVND(345000)}</span>
                </div>
                <span class="hero-spotlight__arrow">${icons.arrowRight}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Value Proposition Bar -->
      <section class="values-strip">
        <div class="container">
          <div class="values-grid">
            <div class="value-item">
              <div class="value-item__icon">${icons.leaf}</div>
              <div>
                <strong>Green Cosmetics</strong>
                <span>Cảm hứng thảo mộc xanh lành</span>
              </div>
            </div>
            <div class="value-item">
              <div class="value-item__icon">${icons.drop}</div>
              <div>
                <strong>Nấm sữa chàm</strong>
                <span>Biểu tượng xuyên suốt 27 dòng</span>
              </div>
            </div>
            <div class="value-item">
              <div class="value-item__icon">${icons.shield}</div>
              <div>
                <strong>Thiết kế theo loại da</strong>
                <span>Da dầu · Da khô · Nhạy cảm</span>
              </div>
            </div>
            <div class="value-item">
              <div class="value-item__icon">${icons.truck}</div>
              <div>
                <strong>Miễn phí vận chuyển*</strong>
                <span>Dự kiến cho đơn từ 499.000₫</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Featured Categories (All 9 real product categories!) -->
      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <span class="eyebrow">Danh mục sản phẩm chính</span>
              <h2 class="section-title">Chu trình chăm sóc da 9 bước</h2>
              <p class="section-desc">Từ làm sạch, cân bằng đến dưỡng ẩm và chống nắng — mỗi danh mục gồm 3 phiên bản tối ưu cho từng nền da Việt Nam.</p>
            </div>
            <a href="#/san-pham" class="text-link">Xem tất cả 27 sản phẩm ${icons.arrowRight}</a>
          </div>

          <div class="category-grid reveal">
            ${categories
              .map((cat) => {
                const count = window.LUMI_DATA.PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                return `
                  <a href="#/san-pham" class="category-card" data-action="filter-category" data-category="${cat.id}">
                    <div>
                      <span class="category-card__step">${cat.step}</span>
                      <h3 class="category-card__title">${escapeHTML(cat.name)}</h3>
                      <div class="category-card__en">${escapeHTML(cat.englishName)}</div>
                      <span class="category-card__count">${count} phiên bản ${icons.arrowRight}</span>
                    </div>
                    <div class="category-card__img">
                      <img src="${cat.featuredImage}" alt="${escapeHTML(cat.name)}" loading="lazy" />
                    </div>
                  </a>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>

      <!-- Quick Skin Type Matcher -->
      <section class="section section--alt">
        <div class="container">
          <div class="section-header section-header--center reveal">
            <span class="eyebrow eyebrow--center">Chọn theo nền da</span>
            <h2 class="section-title">Mỗi sắc màu, một sự lắng nghe</h2>
            <p class="section-desc">Hệ thống mã màu trực quan trên bao bì giúp bạn nhận diện nhanh dòng sản phẩm phù hợp nhất với làn da của mình.</p>
          </div>

          <div class="skin-matcher reveal">
            <div class="skin-card skin-card--oil">
              <span class="pill pill--oil" style="align-self:flex-start;">Sắc xanh lá · Oil Control</span>
              <h3>Da dầu & Kiềm dầu</h3>
              <p>Kết cấu mỏng thoáng kết hợp Nấm sữa chàm và chiết xuất trà xanh hỗ trợ giảm bóng dầu và giữ lỗ chân lông thoáng nhẹ.</p>
              <a href="#/san-pham" class="text-link" data-action="filter-line" data-line="oil">Khám phá dòng Da dầu ${icons.arrowRight}</a>
            </div>
            <div class="skin-card skin-card--hydrate">
              <span class="pill pill--hydrate" style="align-self:flex-start;">Sắc xanh dương · Hydrating</span>
              <h3>Da khô & Cấp ẩm</h3>
              <p>Bổ sung cảm giác mềm mướt dịu êm cùng Nấm sữa chàm, nước gạo và Hyaluronic Acid cho nền da luôn mịn màng.</p>
              <a href="#/san-pham" class="text-link" data-action="filter-line" data-line="hydrate">Khám phá dòng Cấp ẩm ${icons.arrowRight}</a>
            </div>
            <div class="skin-card skin-card--soothe">
              <span class="pill pill--soothe" style="align-self:flex-start;">Sắc tím dịu · Soothing & Balancing</span>
              <h3>Nhạy cảm & Cân bằng</h3>
              <p>Công thức tối giản cùng rau má, hoa cúc và hoa sen giúp nâng niu làn da nhạy cảm hoặc da hỗn hợp khó chiều.</p>
              <a href="#/san-pham" class="text-link" data-action="filter-line" data-line="soothe">Khám phá dòng Làm dịu ${icons.arrowRight}</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Best Sellers -->
      <section class="section">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <span class="eyebrow">Sản phẩm được yêu thích</span>
              <h2 class="section-title">Sản phẩm bán chạy</h2>
              <p class="section-desc">Những lựa chọn nổi bật được khách hàng yêu thích nhất trong bộ sưu tập Nấm sữa chàm.</p>
            </div>
            <a href="#/san-pham" class="text-link" data-action="filter-best">Xem tất cả bán chạy ${icons.arrowRight}</a>
          </div>

          <div class="product-grid reveal">
            ${bestSellers.map((p) => renderProductCard(p)).join('')}
          </div>
        </div>
      </section>

      <!-- 4. Brand Story Split -->
      <section class="section section--white">
        <div class="container">
          <div class="editorial-split reveal">
            <div class="editorial-split__media">
              <img src="assets/images/brand-story.jpg" alt="Nguyên liệu thiên nhiên của LUMI CONCEPT VN: Nấm sữa chàm, rau má, cúc la mã" loading="lazy" />
              <div class="editorial-split__caption">
                Cảm hứng Green Cosmetics: Nấm sữa chàm, rau má, cúc la mã và tinh chất dịu lành.
              </div>
            </div>

            <div class="editorial-split__body">
              <span class="eyebrow">Câu chuyện thương hiệu</span>
              <h2 class="section-title">Vẻ đẹp hiện đại mang hơi thở thiên nhiên Việt Nam</h2>
              <p>
                <strong>LUMI CONCEPT VN</strong> được khởi nguồn từ mong muốn tạo nên một thương hiệu mỹ phẩm thiên nhiên vừa sang trọng, tinh giản như một nghi thức chăm sóc bản thân, vừa gần gũi với khí hậu và làn da người Việt.
              </p>
              <p>
                Sắc xanh hải quân của niềm tin, nét xanh lá của sự bền vững và ánh vàng ấm của sự trân quý kết tinh trong từng thiết kế — nơi mỗi bước dưỡng da trở thành một khoảnh khắc thư thái.
              </p>

              <div class="pillar-list">
                <div class="pillar-item">
                  <strong>Thiết kế tối giản</strong>
                  <span>Dễ nhận diện, sang trọng và tinh tế trên bàn trang điểm.</span>
                </div>
                <div class="pillar-item">
                  <strong>Bản sắc Việt hiện đại</strong>
                  <span>Gợi nhắc rau má, trà xanh, hoa sen và nước gạo quê hương.</span>
                </div>
              </div>

              <a href="#/cau-chuyen" class="btn btn--primary">
                <span>Khám phá câu chuyện LUMI</span>
                ${icons.arrowRight}
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Natural Ingredients -->
      <section class="section section--alt">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <span class="eyebrow">Thành phần thiên nhiên</span>
              <h2 class="section-title">Tinh túy từ thiên nhiên xanh</h2>
              <p class="section-desc">Khám phá những nguyên liệu tạo nên nguồn cảm hứng thuần khiết cho bộ sưu tập LUMI CONCEPT VN.</p>
            </div>
            <a href="#/thanh-phan" class="text-link">Tìm hiểu chi tiết ${icons.arrowRight}</a>
          </div>

          <div class="ingredients-showcase reveal">
            <div class="ingredient-feature">
              <img src="${starIngredient.image}" alt="${escapeHTML(starIngredient.name)}" loading="lazy" />
              <div class="ingredient-feature__overlay">
                <span class="eyebrow eyebrow--light">${escapeHTML(starIngredient.origin)}</span>
                <h3>${escapeHTML(starIngredient.name)}</h3>
                <p style="font-style:italic;color:#7ee2ff;margin-top:0.2rem;">${escapeHTML(starIngredient.latin)}</p>
                <p>${escapeHTML(starIngredient.benefits)}</p>
                <div style="margin-top:1.5rem;">
                  <a href="#/san-pham" class="btn btn--outline-light btn--sm">Xem sản phẩm chiết xuất</a>
                </div>
              </div>
            </div>

            <div class="ingredient-list-grid">
              ${otherIngredients
                .map(
                  (ing) => `
                <div class="ingredient-mini">
                  <span class="ingredient-mini__origin">${escapeHTML(ing.origin)}</span>
                  <h4>${escapeHTML(ing.name)}</h4>
                  <p style="font-style:italic;color:var(--lumi-subtle);font-size:0.76rem;">${escapeHTML(ing.latin)}</p>
                  <p>${escapeHTML(ing.benefits)}</p>
                  <a href="#/san-pham" class="text-link" style="margin-top:auto;font-size:0.78rem;align-self:flex-start;" data-action="filter-line" data-line="${ing.matchedLine}">Xem dòng phù hợp</a>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- 6. Customer Reviews -->
      <section class="section">
        <div class="container">
          <div class="section-header section-header--center reveal">
            <span class="eyebrow eyebrow--center">Cảm nhận khách hàng (Mẫu minh họa)</span>
            <h2 class="section-title">Chia sẻ từ trải nghiệm mỗi ngày</h2>
          </div>

          <div class="reviews-grid reveal">
            ${reviews
              .map(
                (rev) => `
              <article class="review-card">
                ${renderStars(rev.rating)}
                <p class="review-card__quote">“${escapeHTML(rev.quote)}”</p>
                <div class="review-card__product">
                  <img src="${rev.productImage}" alt="${escapeHTML(rev.productName)}" loading="lazy" />
                  <div>
                    <div class="review-card__author">${escapeHTML(rev.author)} · ${escapeHTML(rev.skinType)}</div>
                    <div class="review-card__meta">${escapeHTML(rev.city)} · ${escapeHTML(rev.productName)}</div>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 7. Blog Preview -->
      <section class="section section--white">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <span class="eyebrow">Tạp chí làm đẹp xanh</span>
              <h2 class="section-title">Blog & Cảm hứng LUMI</h2>
            </div>
            <a href="#/blog" class="text-link">Đọc thêm bài viết ${icons.arrowRight}</a>
          </div>

          <div class="blog-grid reveal">
            ${articles
              .map(
                (art) => `
              <article class="blog-card">
                <div class="blog-card__media">
                  <img src="${art.image}" alt="${escapeHTML(art.title)}" loading="lazy" />
                </div>
                <div class="blog-card__body">
                  <span class="blog-card__meta">${escapeHTML(art.category)} · ${escapeHTML(art.readTime)}</span>
                  <h3 class="blog-card__title">${escapeHTML(art.title)}</h3>
                  <p class="blog-card__excerpt">${escapeHTML(art.excerpt)}</p>
                  <button class="text-link" style="align-self:flex-start;" data-action="open-article" data-id="${art.id}">
                    Đọc bài viết ${icons.arrowRight}
                  </button>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 8. Newsletter -->
      <section class="section">
        <div class="container">
          <div class="newsletter-box reveal">
            <div>
              <span class="eyebrow eyebrow--light">Bản tin LumiconceptVN</span>
              <h2>Nhận ưu đãi & câu chuyện làm đẹp xanh mới nhất</h2>
              <p>Đăng ký email để cập nhật sản phẩm mới và cẩm nang chăm sóc da dịu nhẹ từ LUMI CONCEPT VN.</p>
            </div>
            <div>
              <form class="newsletter-form" id="newsletter-form" novalidate>
                <label class="sr-only" for="newsletter-email">Email của bạn</label>
                <input type="email" id="newsletter-email" placeholder="Nhập địa chỉ email của bạn..." required />
                <button type="submit" class="btn btn--gold">Đăng ký</button>
              </form>
              <div class="newsletter-feedback" id="newsletter-feedback" aria-live="polite"></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     B. PRODUCT CATALOG PAGE (All 27 Products with Filters & Sort)
     ------------------------------------------------------------------------ */
  function getFilteredProducts() {
    const f = window.LUMI_CATALOG_STATE;
    let items = [...window.LUMI_DATA.PRODUCTS];

    if (f.category !== 'all') {
      items = items.filter((p) => p.categoryId === f.category);
    }
    if (f.line !== 'all') {
      items = items.filter((p) => p.lineId === f.line);
    }
    if (f.onlyBest) {
      items = items.filter((p) => p.isBestSeller);
    }
    if (f.onlySale) {
      items = items.filter((p) => p.originalPrice && p.originalPrice > p.price);
    }
    if (f.priceRange === 'under-150') {
      items = items.filter((p) => p.price < 150000);
    } else if (f.priceRange === '150-250') {
      items = items.filter((p) => p.price >= 150000 && p.price <= 250000);
    } else if (f.priceRange === 'over-250') {
      items = items.filter((p) => p.price > 250000);
    }
    if (f.query.trim()) {
      const q = f.query.trim().toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.variantLabel.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
      );
    }

    switch (f.sort) {
      case 'best':
        items.sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewCount - a.reviewCount);
        break;
      case 'price-asc':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        items.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'name':
        items.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
        break;
      default:
        items.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured) || Number(b.isBestSeller) - Number(a.isBestSeller));
    }
    return items;
  }

  function renderCatalog() {
    const f = window.LUMI_CATALOG_STATE;
    const products = getFilteredProducts();
    const categories = window.LUMI_DATA.CATEGORIES;
    const lines = window.LUMI_DATA.SKIN_LINES;

    const activeChips = [];
    if (f.category !== 'all') {
      const cat = categories.find((c) => c.id === f.category);
      if (cat) activeChips.push({ label: cat.name, key: 'category' });
    }
    if (f.line !== 'all') {
      const ln = lines.find((l) => l.id === f.line);
      if (ln) activeChips.push({ label: ln.label, key: 'line' });
    }
    if (f.priceRange !== 'all') {
      const pMap = { 'under-150': 'Dưới 150.000₫', '150-250': '150.000₫ – 250.000₫', 'over-250': 'Trên 250.000₫' };
      activeChips.push({ label: pMap[f.priceRange], key: 'priceRange' });
    }
    if (f.onlyBest) activeChips.push({ label: 'Bán chạy', key: 'onlyBest' });
    if (f.onlySale) activeChips.push({ label: 'Đang giảm giá', key: 'onlySale' });
    if (f.query.trim()) activeChips.push({ label: `Từ khóa: "${f.query.trim()}"`, key: 'query' });

    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Trang chủ</a>
            <span>/</span>
            <span class="current">Sản phẩm</span>
          </div>
          <h1>Bộ sưu tập 27 sản phẩm</h1>
          <p>Toàn bộ 9 dòng chăm sóc da cốt lõi chiết xuất Nấm sữa chàm, được cá nhân hóa cho da dầu, da khô, da hỗn hợp và da nhạy cảm.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="catalog-layout">
            <aside class="filter-sidebar" id="filter-sidebar" aria-label="Bộ lọc sản phẩm">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.25rem;">
                <h3 class="font-serif" style="font-size:1.45rem;">Bộ lọc</h3>
                <button class="remove-btn" style="margin-top:0;" data-action="reset-filters">Xóa lọc</button>
              </div>

              <div class="filter-group">
                <h4>Tìm nhanh</h4>
                <input type="text" class="form-control" id="catalog-search-input" placeholder="Tìm theo tên, công dụng..." value="${escapeHTML(f.query)}" />
              </div>

              <div class="filter-group">
                <h4>Danh mục (9 dòng)</h4>
                <button class="filter-option ${f.category === 'all' ? 'active' : ''}" data-action="set-filter" data-key="category" data-value="all">
                  <span>Tất cả sản phẩm</span>
                  <span class="count">${window.LUMI_DATA.PRODUCTS.length}</span>
                </button>
                ${categories
                  .map((cat) => {
                    const c = window.LUMI_DATA.PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                    return `
                    <button class="filter-option ${f.category === cat.id ? 'active' : ''}" data-action="set-filter" data-key="category" data-value="${cat.id}">
                      <span>${escapeHTML(cat.name)}</span>
                      <span class="count">${c}</span>
                    </button>
                  `;
                  })
                  .join('')}
              </div>

              <div class="filter-group">
                <h4>Loại da & Công dụng</h4>
                <button class="filter-option ${f.line === 'all' ? 'active' : ''}" data-action="set-filter" data-key="line" data-value="all">
                  <span>Tất cả nền da</span>
                </button>
                ${lines
                  .map(
                    (ln) => `
                  <button class="filter-option ${f.line === ln.id ? 'active' : ''}" data-action="set-filter" data-key="line" data-value="${ln.id}">
                    <span>${escapeHTML(ln.label)}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>

              <div class="filter-group">
                <h4>Khoảng giá</h4>
                ${[
                  { id: 'all', label: 'Mọi mức giá' },
                  { id: 'under-150', label: 'Dưới 150.000₫' },
                  { id: '150-250', label: '150.000₫ – 250.000₫' },
                  { id: 'over-250', label: 'Trên 250.000₫' }
                ]
                  .map(
                    (pr) => `
                  <button class="filter-option ${f.priceRange === pr.id ? 'active' : ''}" data-action="set-filter" data-key="priceRange" data-value="${pr.id}">
                    <span>${pr.label}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>

              <div class="filter-group">
                <h4>Tùy chọn nhanh</h4>
                <button class="filter-option ${f.onlyBest ? 'active' : ''}" data-action="toggle-filter-bool" data-key="onlyBest">
                  <span>Chỉ sản phẩm bán chạy</span>
                </button>
                <button class="filter-option ${f.onlySale ? 'active' : ''}" data-action="toggle-filter-bool" data-key="onlySale">
                  <span>Đang có ưu đãi</span>
                </button>
              </div>
            </aside>

            <div>
              <div class="catalog-toolbar">
                <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">
                  <button class="btn btn--outline btn--sm filter-toggle-mobile" data-action="open-filter-drawer">
                    ${icons.filter} <span>Bộ lọc</span>
                  </button>
                  <span style="font-size:0.9rem;color:var(--lumi-muted);">
                    Hiển thị <strong style="color:var(--lumi-navy);">${products.length}</strong> / ${window.LUMI_DATA.PRODUCTS.length} sản phẩm
                  </span>
                </div>

                <div class="catalog-toolbar__right">
                  <label for="catalog-sort" style="font-size:0.84rem;color:var(--lumi-muted);">Sắp xếp:</label>
                  <select id="catalog-sort" class="form-control" style="width:auto;padding:0.5rem 0.9rem;">
                    <option value="featured" ${f.sort === 'featured' ? 'selected' : ''}>Nổi bật nhất</option>
                    <option value="best" ${f.sort === 'best' ? 'selected' : ''}>Bán chạy</option>
                    <option value="price-asc" ${f.sort === 'price-asc' ? 'selected' : ''}>Giá tăng dần</option>
                    <option value="price-desc" ${f.sort === 'price-desc' ? 'selected' : ''}>Giá giảm dần</option>
                    <option value="rating" ${f.sort === 'rating' ? 'selected' : ''}>Đánh giá cao</option>
                    <option value="name" ${f.sort === 'name' ? 'selected' : ''}>Tên A – Z</option>
                  </select>
                </div>
              </div>

              ${
                activeChips.length > 0
                  ? `
                <div class="active-filters">
                  ${activeChips
                    .map(
                      (c) => `
                    <button class="chip active" data-action="clear-filter-key" data-key="${c.key}">
                      ${escapeHTML(c.label)} ×
                    </button>
                  `
                    )
                    .join('')}
                  <button class="remove-btn" style="margin:0 0 0 0.5rem;" data-action="reset-filters">Đặt lại tất cả</button>
                </div>
              `
                  : ''
              }

              ${
                products.length === 0
                  ? `
                <div class="empty-state panel-card">
                  ${icons.leaf}
                  <h4>Chưa tìm thấy sản phẩm phù hợp</h4>
                  <p>Hãy thử nới lỏng bộ lọc hoặc xóa từ khóa tìm kiếm để xem lại toàn bộ 27 sản phẩm.</p>
                  <button class="btn btn--primary btn--sm" data-action="reset-filters">Xem tất cả sản phẩm</button>
                </div>
              `
                  : `
                <div class="product-grid product-grid--3">
                  ${products.map((p) => renderProductCard(p)).join('')}
                </div>
              `
              }

              <div class="notice-banner" style="margin-top:2rem;">
                ${icons.info}
                <span><strong>Lưu ý minh bạch:</strong> Tên gọi, công thức, giá bán và số lượt đánh giá trên LumiconceptVN hiện là dữ liệu mẫu phục vụ minh họa giao diện thương mại điện tử và có thể chỉnh sửa trước khi ra mắt chính thức.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     C. PRODUCT DETAIL PAGE (PDP)
     ------------------------------------------------------------------------ */
  function renderProductDetail(slug) {
    const product = window.LUMI_STORE.getProductBySlug(slug);
    if (!product) {
      return `
        <section class="section">
          <div class="container">
            <div class="empty-state panel-card">
              ${icons.leaf}
              <h4>Không tìm thấy sản phẩm</h4>
              <p>Sản phẩm bạn tìm kiếm không tồn tại hoặc đường dẫn đã thay đổi.</p>
              <a href="#/san-pham" class="btn btn--primary">Quay lại cửa hàng</a>
            </div>
          </div>
        </section>
      `;
    }

    const siblings = window.LUMI_DATA.PRODUCTS.filter((p) => p.categoryId === product.categoryId);
    const related = window.LUMI_DATA.PRODUCTS.filter(
      (p) => p.id !== product.id && (p.lineId === product.lineId || p.isBestSeller)
    ).slice(0, 4);
    const hasSale = product.originalPrice && product.originalPrice > product.price;
    const isWish = window.LUMI_STORE.isWishlisted(product.id);

    return `
      <section class="section" style="padding-top:2.5rem;">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Trang chủ</a>
            <span>/</span>
            <a href="#/san-pham" data-action="filter-category" data-category="${product.categoryId}">${escapeHTML(product.categoryName)}</a>
            <span>/</span>
            <span class="current">${escapeHTML(product.name)}</span>
          </div>

          <div class="pdp-grid">
            <div>
              <div class="pdp-gallery__main">
                <img id="pdp-main-img" src="${product.image}" alt="${escapeHTML(product.name)}" />
              </div>
              <div class="pdp-thumbs">
                ${siblings
                  .map(
                    (s) => `
                  <button
                    class="pdp-thumb ${s.id === product.id ? 'active' : ''}"
                    data-action="swap-pdp-img"
                    data-img="${s.image}"
                    data-slug="${s.slug}"
                    title="${escapeHTML(s.name)}"
                  >
                    <img src="${s.image}" alt="${escapeHTML(s.name)}" />
                    <span>${escapeHTML(s.variantLabel.split('·')[0].trim())}</span>
                  </button>
                `
                  )
                  .join('')}
                <button class="pdp-thumb" data-action="swap-pdp-img" data-img="assets/images/ingredient-mushroom.jpg" title="Chiết xuất Nấm sữa chàm">
                  <img src="assets/images/ingredient-mushroom.jpg" alt="Nấm sữa chàm" style="border-radius:4px;object-fit:cover;width:100%;" />
                  <span>Nguyên liệu</span>
                </button>
              </div>
            </div>

            <div>
              <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                <span class="pill ${product.badgeClass}">${escapeHTML(product.variantLabel)}</span>
                <span class="pill pill--stock">${product.inStock ? 'Còn hàng' : 'Hết hàng'}</span>
                ${product.isBestSeller ? `<span class="pill pill--best">Bán chạy</span>` : ''}
              </div>

              <h1 class="pdp-info__title">${escapeHTML(product.name)}</h1>
              <div class="pdp-info__en">${escapeHTML(product.englishName)} · SKU: ${escapeHTML(product.sku)}</div>

              <div class="pdp-rating-row">
                <div style="display:flex;align-items:center;gap:0.35rem;">
                  ${renderStars(product.rating)}
                  <strong>${product.rating.toFixed(1)}</strong>
                </div>
                <span>${product.reviewCount} đánh giá mẫu</span>
                <span>·</span>
                <span>Dung tích: <strong>${escapeHTML(product.volume)}</strong></span>
              </div>

              <div class="pdp-price-box">
                <div class="price-group">
                  <span class="pdp-price">${window.LUMI_STORE.formatVND(product.price)}</span>
                  ${hasSale ? `<span class="price-old" style="font-size:1.05rem;">${window.LUMI_STORE.formatVND(product.originalPrice)}</span>` : ''}
                </div>
                ${hasSale ? `<span class="pill pill--sale">Tiết kiệm ${window.LUMI_STORE.formatVND(product.originalPrice - product.price)}</span>` : ''}
              </div>

              <p style="margin-top:1.25rem;color:var(--lumi-ink);line-height:1.75;font-size:0.95rem;">
                ${escapeHTML(product.description)}
              </p>

              <div class="pdp-meta-list">
                <div class="pdp-meta-item">
                  <span>Danh mục</span>
                  <strong>${escapeHTML(product.categoryName)}</strong>
                </div>
                <div class="pdp-meta-item">
                  <span>Dung tích / Khối lượng</span>
                  <strong>${escapeHTML(product.volume)}</strong>
                </div>
                <div class="pdp-meta-item">
                  <span>Điểm nhấn thành phần</span>
                  <strong>Nấm sữa chàm (Milkcap)</strong>
                </div>
                <div class="pdp-meta-item">
                  <span>Tình trạng</span>
                  <strong>Còn ${product.stockCount} sản phẩm (mẫu)</strong>
                </div>
              </div>

              <div class="variant-switcher">
                <div class="variant-switcher__label">Chuyển đổi phiên bản cùng dòng ${escapeHTML(product.categoryName)}:</div>
                <div class="variant-pills">
                  ${siblings
                    .map(
                      (s) => `
                    <a href="#/san-pham/${s.slug}" class="chip ${s.id === product.id ? 'active' : ''}">
                      ${escapeHTML(s.variantLabel)}
                    </a>
                  `
                    )
                    .join('')}
                </div>
              </div>

              <div class="pdp-actions">
                <div class="qty-stepper qty-stepper--lg">
                  <button type="button" data-action="pdp-qty-dec" aria-label="Giảm số lượng">−</button>
                  <span id="pdp-qty-value">1</span>
                  <button type="button" data-action="pdp-qty-inc" aria-label="Tăng số lượng">+</button>
                </div>

                <button class="btn btn--primary" style="flex:1;min-width:170px;" data-action="pdp-add-cart" data-id="${product.id}">
                  ${icons.bag.replace('<svg', '<svg width="17" height="17"')}
                  <span>Thêm vào giỏ hàng</span>
                </button>

                <button class="btn btn--gold" data-action="pdp-buy-now" data-id="${product.id}">Mua ngay</button>

                <button
                  class="icon-btn"
                  style="border:1px solid var(--lumi-border-strong);width:46px;height:46px;"
                  data-action="toggle-wish"
                  data-id="${product.id}"
                  aria-label="Yêu thích"
                >
                  ${isWish ? icons.heartFill : icons.heart}
                </button>
              </div>

              <p style="margin-top:0.85rem;font-size:0.84rem;color:var(--lumi-navy);line-height:1.55;">
                Đổi trả 7 ngày · Miễn phí 1 đổi 1 nếu vỡ hỏng khi giao · Hỗ trợ tư vấn da tận tâm.
                <button type="button" class="text-link" style="font-size:0.8rem;margin-left:0.25rem;" data-action="open-policy" data-policy="van-chuyen">Xem chi tiết</button>
              </p>

              <div class="notice-banner" style="margin-top:1.5rem;">
                ${icons.info}
                <span>Nội dung mô tả, thành phần và công dụng mang tính minh họa cho bản thiết kế website, không thay thế tư vấn da liễu hay cam kết kiểm nghiệm lâm sàng.</span>
              </div>
            </div>
          </div>

          <!-- Detail Tabs -->
          <div class="pdp-tabs">
            <div class="tab-nav" role="tablist">
              <button class="tab-btn active" data-action="switch-tab" data-tab="ingredients">Thành phần chính</button>
              <button class="tab-btn" data-action="switch-tab" data-tab="benefits">Công dụng nổi bật</button>
              <button class="tab-btn" data-action="switch-tab" data-tab="usage">Hướng dẫn sử dụng</button>
            </div>

            <div class="tab-panel active" id="tab-ingredients">
              <h3 class="font-serif" style="font-size:1.65rem;margin-bottom:1rem;">Thành phần nổi bật</h3>
              <ul class="check-list">
                ${product.mainIngredients.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}
              </ul>
            </div>

            <div class="tab-panel" id="tab-benefits">
              <h3 class="font-serif" style="font-size:1.65rem;margin-bottom:1rem;">Công dụng minh họa</h3>
              <ul class="check-list">
                ${product.benefits.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}
              </ul>
            </div>

            <div class="tab-panel" id="tab-usage">
              <h3 class="font-serif" style="font-size:1.65rem;margin-bottom:1rem;">Hướng dẫn sử dụng</h3>
              <ol class="step-list">
                ${product.usageInstructions
                  .map(
                    (step, idx) => `
                  <li>
                    <span class="step-list__num">${idx + 1}</span>
                    <span>${escapeHTML(step)}</span>
                  </li>
                `
                  )
                  .join('')}
              </ol>
            </div>
          </div>

          <!-- Related Products -->
          <div style="margin-top:4rem;">
            <div class="section-header">
              <div>
                <span class="eyebrow">Gợi ý kết hợp</span>
                <h2 class="section-title">Sản phẩm liên quan</h2>
              </div>
              <a href="#/san-pham" class="text-link">Xem tất cả ${icons.arrowRight}</a>
            </div>
            <div class="product-grid">
              ${related.map((p) => renderProductCard(p)).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     D. ABOUT US / BRAND STORY PAGE
     ------------------------------------------------------------------------ */
  function renderAbout() {
    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Trang chủ</a>
            <span>/</span>
            <span class="current">Câu chuyện thương hiệu</span>
          </div>
          <h1>Câu chuyện LUMI CONCEPT VN</h1>
          <p>Hành trình kiến tạo một thương hiệu mỹ phẩm thiên nhiên Việt Nam hiện đại, tinh giản và trân trọng vẻ đẹp thuần khiết.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="editorial-split">
            <div class="editorial-split__media">
              <img src="assets/images/brand-story.jpg" alt="Cảm hứng Green Cosmetics của LUMI CONCEPT VN" />
            </div>
            <div class="editorial-split__body">
              <span class="eyebrow">Nguồn cảm hứng thành lập</span>
              <h2 class="section-title">Nơi ánh sáng dịu lành gặp gỡ thiên nhiên Việt</h2>
              <p>
                Cái tên <strong>LUMI</strong> gợi lên vẻ rạng rỡ tự nhiên — thứ ánh sáng tỏa ra từ một làn da được lắng nghe và chăm sóc nhẹ nhàng mỗi ngày. Kết hợp cùng sắc xanh chàm độc đáo của <strong>Nấm sữa chàm (Milkcap Blue Mushroom)</strong>, thương hiệu mong muốn mang lại một dấu ấn nhận diện khác biệt giữa thị trường mỹ phẩm Việt.
              </p>
              <p>
                Chúng tôi tin rằng một chu trình dưỡng da hiệu quả không cần phải phức tạp hay phô trương. Sự cân bằng đến từ việc hiểu rõ nền da của mình: dầu thừa, khô căng, hỗn hợp hay nhạy cảm.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section--alt">
        <div class="container">
          <div class="section-header section-header--center">
            <span class="eyebrow eyebrow--center">Triết lý Green Cosmetics</span>
            <h2 class="section-title">Bốn cam kết định hướng của chúng tôi</h2>
            <p class="section-desc">Các giá trị cốt lõi dẫn dắt quá trình phát triển ý tưởng và trải nghiệm khách hàng tại LumiconceptVN.</p>
          </div>

          <div class="values-grid" style="grid-template-columns:repeat(2,1fr);gap:1.5rem;">
            <div class="panel-card">
              <span class="eyebrow">01 · Minh bạch</span>
              <h3 class="font-serif" style="font-size:1.5rem;border:none;padding:0;margin-bottom:0.5rem;">Trung thực trong từng thông tin</h3>
              <p style="font-size:0.9rem;color:var(--lumi-muted);">Không thổi phồng công dụng điều trị hay sử dụng những chứng nhận chưa được xác thực. Mỗi bước phát triển đều ưu tiên sự rõ ràng với người tiêu dùng.</p>
            </div>
            <div class="panel-card">
              <span class="eyebrow">02 · Tối giản</span>
              <h3 class="font-serif" style="font-size:1.5rem;border:none;padding:0;margin-bottom:0.5rem;">Thiết kế tinh gọn & dễ chọn lựa</h3>
              <p style="font-size:0.9rem;color:var(--lumi-muted);">27 sản phẩm phân chia mạch lạc theo 9 bước chăm sóc da và hệ màu riêng cho từng loại da giúp người dùng mới lẫn người dùng lâu năm đều dễ tiếp cận.</p>
            </div>
            <div class="panel-card">
              <span class="eyebrow">03 · Gần gũi</span>
              <h3 class="font-serif" style="font-size:1.5rem;border:none;padding:0;margin-bottom:0.5rem;">Lắng nghe khí hậu nhiệt đới</h3>
              <p style="font-size:0.9rem;color:var(--lumi-muted);">Chú trọng cảm giác thoáng nhẹ, thấm nhanh và dễ chịu phù hợp với thời tiết nắng ẩm và nhịp sống đô thị tại Việt Nam.</p>
            </div>
            <div class="panel-card">
              <span class="eyebrow">04 · Bản sắc</span>
              <h3 class="font-serif" style="font-size:1.5rem;border:none;padding:0;margin-bottom:0.5rem;">Tôn vinh chất liệu Việt Nam</h3>
              <p style="font-size:0.9rem;color:var(--lumi-muted);">Lấy cảm hứng từ rau má, trà xanh Thái Nguyên, hoa sen và nước gạo trong một ngôn ngữ thiết kế thanh lịch và đương đại.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container" style="text-align:center;max-width:740px;">
          <span class="eyebrow eyebrow--center">Tầm nhìn phát triển</span>
          <h2 class="section-title">Hướng đến vẻ đẹp bền vững và gần gũi</h2>
          <p style="margin-top:1rem;color:var(--lumi-muted);line-height:1.8;">
            Trong tương lai, LUMI CONCEPT VN định hướng từng bước hoàn thiện quy trình nghiên cứu công thức, tối ưu bao bì thân thiện hơn với môi trường và mở rộng hệ sinh thái chăm sóc cơ thể — chăm sóc tóc mang đậm dấu ấn xanh lam thuần khiết.
          </p>
          <div style="margin-top:2rem;display:flex;justify-content:center;gap:1rem;flex-wrap:wrap;">
            <a href="#/san-pham" class="btn btn--primary">Khám phá 27 sản phẩm</a>
            <a href="#/thanh-phan" class="btn btn--outline">Xem bảng nguyên liệu</a>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     E. NATURAL INGREDIENTS PAGE
     ------------------------------------------------------------------------ */
  function renderIngredients() {
    const ings = window.LUMI_DATA.INGREDIENTS;
    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Trang chủ</a>
            <span>/</span>
            <span class="current">Thành phần thiên nhiên</span>
          </div>
          <h1>Nguồn cảm hứng thực vật</h1>
          <p>Những nguyên liệu xanh quen thuộc và biểu tượng Nấm sữa chàm tạo nên bản sắc dịu lành cho LUMI CONCEPT VN.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="editorial-split" style="margin-bottom:4rem;">
            <div class="editorial-split__media">
              <img src="${ings[0].image}" alt="${escapeHTML(ings[0].name)}" />
            </div>
            <div class="editorial-split__body">
              <span class="eyebrow">${escapeHTML(ings[0].origin)}</span>
              <h2 class="section-title">${escapeHTML(ings[0].name)}</h2>
              <p style="font-style:italic;color:var(--lumi-cobalt);margin-top:0.4rem;">${escapeHTML(ings[0].latin)}</p>
              <p>${escapeHTML(ings[0].shortDesc)}</p>
              <p>${escapeHTML(ings[0].benefits)}</p>
              <div style="margin-top:1.75rem;">
                <a href="#/san-pham" class="btn btn--primary">Xem tất cả 27 sản phẩm</a>
              </div>
            </div>
          </div>

          <div class="reviews-grid">
            ${ings
              .slice(1)
              .map(
                (ing) => `
              <article class="blog-card">
                <div class="blog-card__media">
                  <img src="${ing.image}" alt="${escapeHTML(ing.name)}" loading="lazy" />
                </div>
                <div class="blog-card__body">
                  <span class="blog-card__meta">${escapeHTML(ing.origin)}</span>
                  <h3 class="blog-card__title">${escapeHTML(ing.name)}</h3>
                  <p style="font-style:italic;font-size:0.8rem;color:var(--lumi-subtle);">${escapeHTML(ing.latin)}</p>
                  <p class="blog-card__excerpt">${escapeHTML(ing.benefits)}</p>
                  <a href="#/san-pham" class="text-link" style="align-self:flex-start;" data-action="filter-line" data-line="${ing.matchedLine}">
                    Khám phá dòng phù hợp ${icons.arrowRight}
                  </a>
                </div>
              </article>
            `
              )
              .join('')}
          </div>

          <div class="notice-banner" style="margin-top:2.5rem;">
            ${icons.info}
            <span>Thông tin về nguyên liệu trên trang này mang tính tham khảo định hướng thương hiệu và cảm hứng thẩm mỹ, không thay thế hồ sơ công bố mỹ phẩm chính thức.</span>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     F. BLOG / JOURNAL PAGE
     ------------------------------------------------------------------------ */
  function renderBlog() {
    const articles = window.LUMI_DATA.ARTICLES;
    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Trang chủ</a>
            <span>/</span>
            <span class="current">Blog</span>
          </div>
          <h1>Nhật ký làm đẹp xanh</h1>
          <p>Góc chia sẻ về chu trình chăm sóc da tối giản, cảm hứng thiên nhiên Việt Nam và hành trình xây dựng LUMI CONCEPT VN.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="blog-grid">
            ${articles
              .map(
                (art) => `
              <article class="blog-card">
                <div class="blog-card__media">
                  <img src="${art.image}" alt="${escapeHTML(art.title)}" loading="lazy" />
                </div>
                <div class="blog-card__body">
                  <span class="blog-card__meta">${escapeHTML(art.category)} · ${escapeHTML(art.date)}</span>
                  <h3 class="blog-card__title">${escapeHTML(art.title)}</h3>
                  <p class="blog-card__excerpt">${escapeHTML(art.excerpt)}</p>
                  <button class="text-link" style="align-self:flex-start;" data-action="open-article" data-id="${art.id}">
                    Đọc toàn bộ ${icons.arrowRight}
                  </button>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     G. CONTACT PAGE
     ------------------------------------------------------------------------ */
  function renderContact() {
    const brand = window.LUMI_DATA.BRAND;
    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Trang chủ</a>
            <span>/</span>
            <span class="current">Liên hệ</span>
          </div>
          <h1>Liên hệ ${brand.domain}</h1>
          <p>Chúng tôi luôn sẵn sàng lắng nghe phản hồi, ý tưởng hợp tác và câu hỏi về sản phẩm từ bạn.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="contact-grid">
            <div class="panel-card">
              <h3>Thông tin thương hiệu</h3>
              <div class="contact-info-item">
                <div class="contact-info-icon">${icons.mapPin}</div>
                <div>
                  <strong>Địa chỉ văn phòng (minh họa)</strong>
                  <p style="font-size:0.88rem;color:var(--lumi-muted);">${brand.address}</p>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-icon">${icons.mail}</div>
                <div>
                  <strong>Email liên hệ</strong>
                  <p style="font-size:0.88rem;color:var(--lumi-muted);">${brand.email}</p>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-icon">${icons.phone}</div>
                <div>
                  <strong>Hotline</strong>
                  <p style="font-size:0.88rem;color:var(--lumi-muted);">${brand.phone}</p>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-icon">${icons.leaf}</div>
                <div>
                  <strong>Tên miền chính thức</strong>
                  <p style="font-size:0.88rem;color:var(--lumi-cobalt);font-weight:600;">${brand.domain}</p>
                </div>
              </div>
              <div class="contact-info-item">
                <div class="contact-info-icon">${icons.shield}</div>
                <div>
                  <strong>Giờ hỗ trợ</strong>
                  <p style="font-size:0.88rem;color:var(--lumi-muted);">${brand.hours}</p>
                </div>
              </div>
            </div>

            <div class="panel-card">
              <h3>Gửi lời nhắn cho LUMI</h3>
              <form id="contact-form" class="form-grid" novalidate>
                <div class="form-group">
                  <label class="form-label" for="ct-name">Họ và tên *</label>
                  <input class="form-control" id="ct-name" required placeholder="Nhập họ tên của bạn" />
                </div>
                <div class="form-group">
                  <label class="form-label" for="ct-phone">Số điện thoại</label>
                  <input class="form-control" id="ct-phone" placeholder="09xx xxx xxx" />
                </div>
                <div class="form-group form-group--full">
                  <label class="form-label" for="ct-email">Email *</label>
                  <input class="form-control" type="email" id="ct-email" required placeholder="ban@email.com" />
                </div>
                <div class="form-group form-group--full">
                  <label class="form-label" for="ct-message">Nội dung *</label>
                  <textarea class="form-control" id="ct-message" rows="5" required placeholder="Bạn muốn hỏi về sản phẩm, chu trình dưỡng da hay hợp tác?"></textarea>
                </div>
                <div class="form-group form-group--full">
                  <button type="submit" class="btn btn--primary">Gửi lời nhắn (Bản demo)</button>
                </div>
              </form>
              <div id="contact-feedback" style="margin-top:1rem;"></div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     H. SHOPPING CART PAGE
     ------------------------------------------------------------------------ */
  function renderCartPage() {
    const t = window.LUMI_STORE.calcCartTotals();
    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Trang chủ</a>
            <span>/</span>
            <span class="current">Giỏ hàng</span>
          </div>
          <h1>Giỏ hàng của bạn</h1>
          <p>Kiểm tra số lượng, áp dụng mã ưu đãi demo và tiếp tục tới bước xem trước đơn hàng.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          ${
            t.items.length === 0
              ? `
            <div class="empty-state panel-card">
              ${icons.bag}
              <h4>Giỏ hàng đang trống</h4>
              <p>Hãy chọn những sản phẩm phù hợp với làn da của bạn từ bộ sưu tập LUMI CONCEPT VN.</p>
              <a href="#/san-pham" class="btn btn--primary">Khám phá 27 sản phẩm</a>
            </div>
          `
              : `
            <div class="checkout-grid">
              <div class="panel-card">
                <h3>Sản phẩm đã chọn (${t.itemCount})</h3>
                <table class="cart-table">
                  <thead>
                    <tr>
                      <th>Sản phẩm</th>
                      <th>Đơn giá</th>
                      <th>Số lượng</th>
                      <th>Thành tiền</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    ${t.items
                      .map(
                        (entry) => `
                      <tr>
                        <td>
                          <div class="cart-table__product">
                            <img src="${entry.product.image}" alt="${escapeHTML(entry.product.name)}" />
                            <div>
                              <a href="#/san-pham/${entry.product.slug}" style="font-weight:600;color:var(--lumi-navy);">${escapeHTML(entry.product.name)}</a>
                              <div style="font-size:0.78rem;color:var(--lumi-muted);">${escapeHTML(entry.product.volume)} · ${escapeHTML(entry.product.variantLabel)}</div>
                            </div>
                          </div>
                        </td>
                        <td>${window.LUMI_STORE.formatVND(entry.product.price)}</td>
                        <td>
                          <div class="qty-stepper">
                            <button data-action="cart-dec" data-id="${entry.product.id}" aria-label="Giảm">−</button>
                            <span>${entry.qty}</span>
                            <button data-action="cart-inc" data-id="${entry.product.id}" aria-label="Tăng">+</button>
                          </div>
                        </td>
                        <td style="font-weight:700;color:var(--lumi-navy);">${window.LUMI_STORE.formatVND(entry.lineTotal)}</td>
                        <td>
                          <button class="remove-btn" data-action="cart-remove" data-id="${entry.product.id}">Xóa</button>
                        </td>
                      </tr>
                    `
                      )
                      .join('')}
                  </tbody>
                </table>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1.25rem;flex-wrap:wrap;gap:0.75rem;">
                  <a href="#/san-pham" class="text-link">← Tiếp tục mua sắm</a>
                  <button class="remove-btn" data-action="clear-cart">Xóa toàn bộ giỏ hàng</button>
                </div>
              </div>

              <div class="panel-card">
                <h3>Tóm tắt đơn hàng</h3>
                <div class="summary-row">
                  <span>Tạm tính</span>
                  <span>${window.LUMI_STORE.formatVND(t.subtotal)}</span>
                </div>
                ${
                  t.appliedPromo
                    ? `
                  <div class="summary-row" style="color:var(--lumi-green-dark);">
                    <span>Ưu đãi (${t.appliedPromo.code})</span>
                    <span>−${window.LUMI_STORE.formatVND(t.discount)}</span>
                  </div>
                `
                    : ''
                }
                <div class="summary-row">
                  <span>Phí vận chuyển (dự kiến)</span>
                  <span>${t.shipping === 0 ? 'Miễn phí' : window.LUMI_STORE.formatVND(t.shipping)}</span>
                </div>
                <div class="summary-row summary-row--total">
                  <span>Tổng cộng</span>
                  <span>${window.LUMI_STORE.formatVND(t.total)}</span>
                </div>

                <form id="promo-form" class="promo-row">
                  <input class="form-control" id="promo-input" placeholder="Mã ưu đãi (vd: LUMI10)" value="${escapeHTML(window.LUMI_STORE.getState().promoCode)}" />
                  <button type="submit" class="btn btn--outline btn--sm">Áp dụng</button>
                </form>
                <div id="promo-feedback" style="font-size:0.78rem;margin-top:0.45rem;color:var(--lumi-muted);"></div>

                <div style="margin-top:1.5rem;">
                  <a href="#/thanh-toan" class="btn btn--primary btn--full">Tiến hành xem trước thanh toán</a>
                </div>
              </div>
            </div>
          `
          }
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     I. CHECKOUT PAGE (Honest Frontend Demo Preview — No Fake Real Payments)
     ------------------------------------------------------------------------ */
  function renderCheckoutPage() {
    const t = window.LUMI_STORE.calcCartTotals();
    const user = window.LUMI_STORE.getState().user;

    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Trang chủ</a>
            <span>/</span>
            <a href="#/gio-hang">Giỏ hàng</a>
            <span>/</span>
            <span class="current">Thanh toán</span>
          </div>
          <h1>Thông tin giao hàng & xem trước đơn</h1>
          <p>Kiểm tra lại thông tin giao nhận và phương thức thanh toán mong muốn.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="notice-banner" style="margin-bottom:2rem;">
            ${icons.info}
            <span><strong>Lưu ý bản demo Frontend:</strong> Website chưa tích hợp cổng thanh toán hay hệ thống xử lý đơn hàng thật. Khi nhấn "Tạo bản xem trước đơn hàng", hệ thống chỉ lưu bản nháp cục bộ trong trình duyệt (localStorage) và <strong>không thực hiện giao dịch hay trừ tiền thật</strong>.</span>
          </div>

          ${
            t.items.length === 0
              ? `
            <div class="empty-state panel-card">
              ${icons.bag}
              <h4>Chưa có sản phẩm để thanh toán</h4>
              <p>Vui lòng thêm ít nhất một sản phẩm vào giỏ hàng trước khi tiếp tục.</p>
              <a href="#/san-pham" class="btn btn--primary">Quay lại chọn sản phẩm</a>
            </div>
          `
              : `
            <form id="checkout-form" class="checkout-grid" novalidate>
              <div>
                <div class="panel-card">
                  <h3>1. Thông tin người nhận</h3>
                  <div class="form-grid">
                    <div class="form-group">
                      <label class="form-label" for="co-name">Họ và tên *</label>
                      <input class="form-control" id="co-name" required value="${escapeHTML(user.name)}" placeholder="Nguyễn Minh Anh" />
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="co-phone">Số điện thoại *</label>
                      <input class="form-control" id="co-phone" required value="${escapeHTML(user.phone)}" placeholder="09xx xxx xxx" />
                    </div>
                    <div class="form-group form-group--full">
                      <label class="form-label" for="co-email">Email nhận thông báo</label>
                      <input class="form-control" type="email" id="co-email" value="${escapeHTML(user.email)}" placeholder="ban@email.com" />
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="co-city">Tỉnh / Thành phố *</label>
                      <select class="form-control" id="co-city" required>
                        <option value="">Chọn tỉnh / thành phố</option>
                        <option>TP. Hồ Chí Minh</option>
                        <option>Hà Nội</option>
                        <option>Đà Nẵng</option>
                        <option>Cần Thơ</option>
                        <option>Hải Phòng</option>
                        <option>Bình Dương</option>
                        <option>Đồng Nai</option>
                        <option>Khác</option>
                      </select>
                    </div>
                    <div class="form-group">
                      <label class="form-label" for="co-district">Quận / Huyện *</label>
                      <input class="form-control" id="co-district" required placeholder="Quận 1..." />
                    </div>
                    <div class="form-group form-group--full">
                      <label class="form-label" for="co-address">Địa chỉ chi tiết *</label>
                      <input class="form-control" id="co-address" required value="${escapeHTML(user.address)}" placeholder="Số nhà, tên đường, phường/xã..." />
                    </div>
                    <div class="form-group form-group--full">
                      <label class="form-label" for="co-note">Ghi chú giao hàng</label>
                      <textarea class="form-control" id="co-note" rows="3" placeholder="Ví dụ: Giao giờ hành chính..."></textarea>
                    </div>
                  </div>
                </div>

                <div class="panel-card">
                  <h3>2. Phương thức thanh toán (Lựa chọn mô phỏng)</h3>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="COD" checked />
                    <div>
                      <strong>Thanh toán khi nhận hàng (COD)</strong>
                      <span>Kiểm tra hàng và thanh toán tiền mặt khi nhận.</span>
                    </div>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="BANK" />
                    <div>
                      <strong>Chuyển khoản ngân hàng</strong>
                      <span>Thông tin tài khoản chính thức sẽ hiển thị khi tích hợp backend.</span>
                    </div>
                  </label>
                  <label class="payment-option">
                    <input type="radio" name="payment" value="EWALLET" />
                    <div>
                      <strong>Ví điện tử (MoMo / ZaloPay / VNPay)</strong>
                      <span>Tùy chọn dự kiến cho phiên bản thương mại điện tử hoàn chỉnh.</span>
                    </div>
                  </label>
                </div>
              </div>

              <div class="panel-card" style="position:sticky;top:calc(var(--header-height) + 20px);">
                <h3>Đơn hàng của bạn (${t.itemCount})</h3>
                <div style="max-height:300px;overflow-y:auto;margin-bottom:1rem;">
                  ${t.items
                    .map(
                      (entry) => `
                    <div style="display:flex;align-items:center;gap:0.75rem;padding-block:0.65rem;border-bottom:1px solid var(--lumi-border);">
                      <img src="${entry.product.image}" alt="${escapeHTML(entry.product.name)}" style="width:52px;height:60px;object-fit:contain;background:var(--lumi-cream);border-radius:6px;padding:4px;" />
                      <div style="flex:1;min-width:0;">
                        <div style="font-size:0.84rem;font-weight:600;color:var(--lumi-navy);">${escapeHTML(entry.product.name)}</div>
                        <div style="font-size:0.76rem;color:var(--lumi-muted);">SL: ${entry.qty} × ${window.LUMI_STORE.formatVND(entry.product.price)}</div>
                      </div>
                      <strong style="font-size:0.86rem;">${window.LUMI_STORE.formatVND(entry.lineTotal)}</strong>
                    </div>
                  `
                    )
                    .join('')}
                </div>

                <div class="summary-row">
                  <span>Tạm tính</span>
                  <span>${window.LUMI_STORE.formatVND(t.subtotal)}</span>
                </div>
                ${
                  t.appliedPromo
                    ? `
                  <div class="summary-row" style="color:var(--lumi-green-dark);">
                    <span>Mã ưu đãi (${t.appliedPromo.code})</span>
                    <span>−${window.LUMI_STORE.formatVND(t.discount)}</span>
                  </div>
                `
                    : ''
                }
                <div class="summary-row">
                  <span>Phí vận chuyển (dự kiến)</span>
                  <span>${t.shipping === 0 ? 'Miễn phí' : window.LUMI_STORE.formatVND(t.shipping)}</span>
                </div>
                <div class="summary-row summary-row--total">
                  <span>Tổng tạm tính</span>
                  <span>${window.LUMI_STORE.formatVND(t.total)}</span>
                </div>

                <div id="checkout-error" class="form-error" style="margin-top:0.75rem;"></div>

                <button type="submit" class="btn btn--primary btn--full" style="margin-top:1.1rem;">
                  Tạo bản xem trước đơn hàng (Demo)
                </button>
                <p style="font-size:0.75rem;color:var(--lumi-subtle);text-align:center;margin-top:0.65rem;">
                  Không phát sinh thanh toán thật. Bạn vẫn giữ nguyên giỏ hàng nếu cần chỉnh sửa.
                </p>
              </div>
            </form>
          `
          }
        </div>
      </section>
    `;
  }

  return {
    renderHome,
    renderCatalog,
    renderProductDetail,
    renderAbout,
    renderIngredients,
    renderBlog,
    renderContact,
    renderCartPage,
    renderCheckoutPage
  };
})();
