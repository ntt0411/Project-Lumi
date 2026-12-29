/* ==========================================================================
   LUMI CONCEPT VN — Structured Catalog Data (27 Products / 9 Categories)
   All image paths point directly to LUMI_27_San_Pham/*.png
   Note: Product names, formulations, prices, and ratings are illustrative
   sample data designed for easy editing before official launch.
   ========================================================================== */

window.LUMI_DATA = window.LUMI_DATA || {};

window.LUMI_DATA.CATEGORIES = [
  {
    id: 'nuoc-tay-trang',
    step: 'Bước 01',
    name: 'Nước tẩy trang',
    englishName: 'Micellar Cleansing Water',
    description: 'Làm sạch nhẹ dịu lớp trang điểm và bụi bẩn mỗi ngày với chiết xuất Nấm sữa chàm.',
    featuredImage: 'LUMI_27_San_Pham/01_NuocTayTrang_DaDau.png'
  },
  {
    id: 'sua-rua-mat',
    step: 'Bước 02',
    name: 'Sữa rửa mặt',
    englishName: 'Gentle Facial Cleanser',
    description: 'Công thức tạo bọt mịn giúp làm sạch thông thoáng mà vẫn giữ cảm giác ẩm mượt tự nhiên.',
    featuredImage: 'LUMI_27_San_Pham/04_SuaRuaMat_DaDau.png'
  },
  {
    id: 'tay-te-bao-chet',
    step: 'Bước 03',
    name: 'Tẩy tế bào chết',
    englishName: 'Exfoliating Scrub',
    description: 'Hỗ trợ loại bỏ tế bào sừng nhẹ nhàng, mang lại bề mặt da mịn màng tươi sáng.',
    featuredImage: 'LUMI_27_San_Pham/16_TayTeBaoChet_DaDau.png'
  },
  {
    id: 'toner',
    step: 'Bước 04',
    name: 'Nước cân bằng da',
    englishName: 'Botanical Toner',
    description: 'Giúp cân bằng độ ẩm sau bước làm sạch và chuẩn bị nền da mềm mại cho bước dưỡng.',
    featuredImage: 'LUMI_27_San_Pham/07_Toner_CapAm.png'
  },
  {
    id: 'mat-na',
    step: 'Bước 05',
    name: 'Mặt nạ',
    englishName: 'Sheet Mask',
    description: 'Thư giãn cùng lớp tinh chất mát dịu chiết xuất Nấm sữa chàm và thảo mộc xanh.',
    featuredImage: 'LUMI_27_San_Pham/10_MatNa_CapAm.png'
  },
  {
    id: 'serum',
    step: 'Bước 06',
    name: 'Tinh chất (Serum)',
    englishName: 'Concentrated Serum',
    description: 'Kết cấu mỏng nhẹ thấm nhanh, tập trung cấp ẩm, làm dịu hoặc hỗ trợ kiểm soát dầu thừa.',
    featuredImage: 'LUMI_27_San_Pham/13_Serum_CapAm.png'
  },
  {
    id: 'kem-duong',
    step: 'Bước 07',
    name: 'Kem dưỡng',
    englishName: 'Moisturizing Cream',
    description: 'Khóa ẩm êm ái với kết cấu thiết kế riêng cho từng nền da Việt Nam.',
    featuredImage: 'LUMI_27_San_Pham/19_KemDuong_DaDau.png'
  },
  {
    id: 'xit-khoang',
    step: 'Bước 08',
    name: 'Xịt khoáng',
    englishName: 'Facial Mist',
    description: 'Tia sương siêu mịn tiếp thêm độ ẩm tức thì, mang lại cảm giác tươi mát suốt ngày dài.',
    featuredImage: 'LUMI_27_San_Pham/22_XitKhoang_CapAm.png'
  },
  {
    id: 'kem-chong-nang',
    step: 'Bước 09',
    name: 'Kem chống nắng',
    englishName: 'Daily UV Sunscreen',
    description: 'Lớp bảo vệ hằng ngày SPF 50+ PA++++ mỏng nhẹ, dễ chịu dưới khí hậu nhiệt đới.',
    featuredImage: 'LUMI_27_San_Pham/25_KemChongNang_DaDau.png'
  }
];

window.LUMI_DATA.SKIN_LINES = [
  { id: 'oil', label: 'Da dầu & Kiềm dầu', shortLabel: 'Oil Control', badgeClass: 'pill--oil' },
  { id: 'hydrate', label: 'Da khô & Cấp ẩm', shortLabel: 'Hydrating', badgeClass: 'pill--hydrate' },
  { id: 'soothe', label: 'Nhạy cảm / Làm dịu / Cân bằng', shortLabel: 'Sensitive & Soothing', badgeClass: 'pill--soothe' },
  { id: 'repair', label: 'Phục hồi chuyên sâu', shortLabel: 'Repairing', badgeClass: 'pill--repair' }
];

window.LUMI_DATA.PRODUCTS = [
  // 1. NƯỚC TẨY TRANG (300 ml)
  {
    id: 'lumi-01',
    slug: 'nuoc-tay-trang-da-dau-nam-sua-cham',
    sku: 'LM-MCW-01',
    name: 'Nước tẩy trang Da dầu — Nấm sữa chàm',
    englishName: 'Micellar Cleansing Water — Oil Control',
    categoryId: 'nuoc-tay-trang',
    categoryName: 'Nước tẩy trang',
    lineId: 'oil',
    variantLabel: 'Da dầu · Kiềm dầu',
    badgeClass: 'pill--oil',
    image: 'LUMI_27_San_Pham/01_NuocTayTrang_DaDau.png',
    price: 185000,
    originalPrice: 220000,
    volume: '300 ml',
    inStock: true,
    stockCount: 42,
    rating: 4.9,
    reviewCount: 128,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    shortDesc: 'Làm sạch bụi bẩn, dầu thừa và lớp trang điểm nhẹ nhàng với cảm giác khô thoáng.',
    description: 'Nước tẩy trang LUMI CONCEPT VN dành cho da dầu kết hợp công nghệ hạt Micellar dịu nhẹ cùng chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom) và lá trà xanh. Sản phẩm giúp lấy đi bã nhờn, bụi mịn và lớp trang điểm thường ngày mà không gây cảm giác nhờn rít khó chịu.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ cấp ẩm cân bằng và làm dịu cảm giác khô căng sau khi lau.',
      'Chiết xuất Trà xanh Việt Nam: Hỗ trợ kiểm soát dầu thừa và mang lại cảm giác tươi mát.',
      'Glycerin thực vật: Giúp duy trì độ mềm mại tự nhiên trên bề mặt da.',
      'Hệ làm sạch Micellar dịu nhẹ: Cuốn trôi bụi bẩn hiệu quả.'
    ],
    benefits: [
      'Hỗ trợ làm sạch lớp kem chống nắng, bụi bẩn và lớp trang điểm hằng ngày.',
      'Hỗ trợ hạn chế bóng dầu sau bước làm sạch đầu tiên.',
      'Kết cấu lỏng nhẹ như nước, dễ chịu cho vùng da dễ bí bách.'
    ],
    usageInstructions: [
      'Thấm một lượng vừa đủ ra bông tẩy trang sạch.',
      'Nhẹ nhàng lau khắp mặt theo chiều từ trong ra ngoài và từ dưới lên trên.',
      'Lặp lại ở vùng chữ T hoặc vùng trang điểm đến khi miếng bông sạch.',
      'Tiếp tục rửa lại bằng Sữa rửa mặt LUMI để hoàn thiện bước làm sạch.'
    ]
  },
  {
    id: 'lumi-02',
    slug: 'nuoc-tay-trang-da-kho-nam-sua-cham',
    sku: 'LM-MCW-02',
    name: 'Nước tẩy trang Da khô — Nấm sữa chàm',
    englishName: 'Micellar Cleansing Water — Hydrating',
    categoryId: 'nuoc-tay-trang',
    categoryName: 'Nước tẩy trang',
    lineId: 'hydrate',
    variantLabel: 'Da khô · Cấp ẩm',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/02_NuocTayTrang_DaKho.png',
    price: 185000,
    originalPrice: null,
    volume: '300 ml',
    inStock: true,
    stockCount: 36,
    rating: 4.8,
    reviewCount: 74,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Làm sạch êm ái, giữ lại độ ẩm mềm mại cho làn da dễ khô căng.',
    description: 'Phiên bản cấp ẩm dịu nhẹ dành cho da khô và da thiếu nước. Nhờ chiết xuất Nấm sữa chàm hòa quyện cùng dưỡng chất thực vật giữ ẩm, sản phẩm nhẹ nhàng hòa tan tạp chất mà vẫn để lại làn da mềm mượt, thoải mái.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ giữ ẩm và nâng niu bề mặt da.',
      'Nước gạo lên men dịu nhẹ: Mang lại cảm giác mềm mịn sau khi lau.',
      'Propanediol nguồn gốc thực vật: Hỗ trợ duy trì độ ẩm tự nhiên.',
      'Panthenol (Vitamin B5): Hỗ trợ làm dịu và giảm cảm giác căng rát.'
    ],
    benefits: [
      'Làm sạch nhẹ nhàng bụi bẩn mà không làm da thô ráp.',
      'Lưu lại lớp ẩm mỏng dễ chịu ngay sau bước tẩy trang.',
      'Phù hợp cho chu trình tối giản hằng ngày của da khô.'
    ],
    usageInstructions: [
      'Thấm ẩm miếng bông tẩy trang bằng sản phẩm.',
      'Áp nhẹ lên vùng má và mắt vài giây trước khi lau nhẹ.',
      'Lau đều toàn bộ khuôn mặt rồi tiếp tục với sữa rửa mặt dịu nhẹ.'
    ]
  },
  {
    id: 'lumi-03',
    slug: 'nuoc-tay-trang-da-nhay-cam-nam-sua-cham',
    sku: 'LM-MCW-03',
    name: 'Nước tẩy trang Da nhạy cảm — Nấm sữa chàm',
    englishName: 'Micellar Cleansing Water — Sensitive',
    categoryId: 'nuoc-tay-trang',
    categoryName: 'Nước tẩy trang',
    lineId: 'soothe',
    variantLabel: 'Da nhạy cảm · Dịu nhẹ',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/03_NuocTayTrang_DaNhayCam.png',
    price: 195000,
    originalPrice: null,
    volume: '300 ml',
    inStock: true,
    stockCount: 29,
    rating: 4.9,
    reviewCount: 91,
    isBestSeller: false,
    isFeatured: true,
    isNew: true,
    shortDesc: 'Công thức tối giản, hỗ trợ làm sạch dịu êm cho nền da nhạy cảm.',
    description: 'Thiết kế theo tinh thần tối giản cho làn da dễ kích ứng với thời tiết và khói bụi. Chiết xuất Nấm sữa chàm phối hợp cùng rau má và cúc la mã hỗ trợ làm dịu nhẹ nhàng trong từng lần chạm bông.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ cân bằng và làm dịu làn da.',
      'Chiết xuất Rau má (Centella Asiatica): Làm dịu cảm giác ửng nhẹ do môi trường.',
      'Chiết xuất Hoa cúc La Mã: Mang lại trải nghiệm thư giãn, dễ chịu.',
      'Allantoin: Hỗ trợ bảo vệ độ êm mượt của da.'
    ],
    benefits: [
      'Làm sạch bụi bẩn hằng ngày với thao tác nhẹ nhàng.',
      'Hạn chế cảm giác châm chích, khô căng.',
      'Phù hợp cho người ưa chuộng mỹ phẩm thiên nhiên tối giản.'
    ],
    usageInstructions: [
      'Dùng bông tẩy trang mềm thấm sản phẩm vừa đủ.',
      'Lau nhẹ một chiều, tránh chà xát mạnh trên vùng da nhạy cảm.',
      'Rửa lại với nước mát hoặc sữa rửa mặt dịu nhẹ.'
    ]
  },

  // 2. SỮA RỬA MẶT (150 ml)
  {
    id: 'lumi-04',
    slug: 'sua-rua-mat-da-dau-nam-sua-cham',
    sku: 'LM-GFC-04',
    name: 'Sữa rửa mặt Da dầu — Nấm sữa chàm',
    englishName: 'Gentle Facial Cleanser — Oil Control',
    categoryId: 'sua-rua-mat',
    categoryName: 'Sữa rửa mặt',
    lineId: 'oil',
    variantLabel: 'Da dầu · Kiềm dầu',
    badgeClass: 'pill--oil',
    image: 'LUMI_27_San_Pham/04_SuaRuaMat_DaDau.png',
    price: 165000,
    originalPrice: 190000,
    volume: '150 ml',
    inStock: true,
    stockCount: 54,
    rating: 4.8,
    reviewCount: 112,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    shortDesc: 'Tạo bọt mịn nhẹ, hỗ trợ làm sạch sâu bã nhờn mà không gây khô căng.',
    description: 'Sữa rửa mặt tạo bọt mịn cho da dầu giúp cuốn trôi dầu thừa và cặn bẩn tích tụ trong ngày. Chiết xuất Nấm sữa chàm kết hợp cùng trà xanh giữ cho làn da cảm giác thoáng sạch, mềm mịn và tràn đầy sức sống.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ giữ cân bằng ẩm sau rửa mặt.',
      'Chiết xuất Trà xanh Thái Nguyên: Hỗ trợ thanh lọc và hạn chế nhờn bóng.',
      'Chất tạo bọt từ dừa (Coco-Glucoside): Êm ái hơn với bề mặt da.',
      'Glycerin thực vật: Duy trì cảm giác mềm mượt.'
    ],
    benefits: [
      'Hỗ trợ loại bỏ dầu thừa vùng trán, mũi, cằm.',
      'Bọt mịn dễ rửa trôi, không để lại màng nhờn.',
      'Giữ bề mặt da dễ chịu cho bước toner tiếp theo.'
    ],
    usageInstructions: [
      'Làm ướt mặt bằng nước sạch.',
      'Lấy lượng kem bằng hạt đậu, tạo bọt kỹ với nước trên lòng bàn tay.',
      'Massage nhẹ nhàng 30–60 giây theo chuyển động tròn.',
      'Rửa sạch lại bằng nước và thấm khô bằng khăn mềm.'
    ]
  },
  {
    id: 'lumi-05',
    slug: 'sua-rua-mat-da-kho-nam-sua-cham',
    sku: 'LM-GFC-05',
    name: 'Sữa rửa mặt Da khô — Nấm sữa chàm',
    englishName: 'Gentle Facial Cleanser — Hydrating',
    categoryId: 'sua-rua-mat',
    categoryName: 'Sữa rửa mặt',
    lineId: 'hydrate',
    variantLabel: 'Da khô · Cấp ẩm',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/05_SuaRuaMat_DaKho.png',
    price: 165000,
    originalPrice: null,
    volume: '150 ml',
    inStock: true,
    stockCount: 38,
    rating: 4.8,
    reviewCount: 64,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Kết cấu kem mịn dịu nhẹ, nâng niu và giữ ẩm cho làn da khô.',
    description: 'Được phát triển dành riêng cho làn da dễ khô ráp sau khi rửa mặt. Sự hòa quyện giữa Nấm sữa chàm và chiết xuất gạo mang lại lớp bọt êm ái, giúp làm sạch bụi bẩn trong khi lưu giữ độ mềm mại tự nhiên.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Cung cấp cảm giác ẩm mượt dịu nhẹ.',
      'Chiết xuất Gạo lứt: Hỗ trợ làm mềm và nuôi dưỡng bề mặt da.',
      'Glycerin & Betaine tự nhiên: Giữ ẩm nhẹ nhàng.',
      'Dầu jojoba lượng nhỏ: Hạn chế cảm giác khô căng.'
    ],
    benefits: [
      'Làm sạch dịu dàng vào buổi sáng lẫn buổi tối.',
      'Mang lại làn da ẩm mịn ngay sau khi thấm khô.',
      'Hương thơm thảo mộc nhẹ nhàng, thư giãn.'
    ],
    usageInstructions: [
      'Làm ẩm khuôn mặt với nước mát.',
      'Tạo bọt nhẹ cùng một lượng sữa rửa mặt vừa đủ.',
      'Massage êm ái khắp mặt rồi rửa lại thật sạch.'
    ]
  },
  {
    id: 'lumi-06',
    slug: 'sua-rua-mat-da-hon-hop-nam-sua-cham',
    sku: 'LM-GFC-06',
    name: 'Sữa rửa mặt Da hỗn hợp — Nấm sữa chàm',
    englishName: 'Gentle Facial Cleanser — Balancing',
    categoryId: 'sua-rua-mat',
    categoryName: 'Sữa rửa mặt',
    lineId: 'soothe',
    variantLabel: 'Da hỗn hợp · Cân bằng',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/06_SuaRuaMat_DaHonHop.png',
    price: 165000,
    originalPrice: null,
    volume: '150 ml',
    inStock: true,
    stockCount: 41,
    rating: 4.7,
    reviewCount: 58,
    isBestSeller: false,
    isFeatured: false,
    isNew: true,
    shortDesc: 'Cân bằng vùng chữ T và vùng má khô nhờ chiết xuất thảo mộc xanh.',
    description: 'Lựa chọn lý tưởng cho nền da hỗn hợp khó chiều: vừa hỗ trợ làm sạch vùng mũi, trán tiết dầu, vừa dịu êm với hai bên má. Kết cấu kem mịn dễ tạo bọt, phù hợp dùng mỗi ngày.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ cân bằng độ ẩm tổng thể.',
      'Chiết xuất Rau má: Mang lại cảm giác tươi dịu.',
      'Chiết xuất Hoa sen: Hỗ trợ làm sạch nhẹ nhàng và mềm da.',
      'Hệ làm sạch thực vật dịu nhẹ.'
    ],
    benefits: [
      'Hỗ trợ cân bằng cảm giác khô — dầu trên cùng một khuôn mặt.',
      'Rửa sạch nhanh, để lại làn da thoáng mịn.',
      'Phù hợp dùng sáng và tối.'
    ],
    usageInstructions: [
      'Tạo bọt cùng nước trên lòng bàn tay.',
      'Ưu tiên massage kỹ hơn ở vùng chữ T rồi tán đều sang hai má.',
      'Rửa sạch lại bằng nước mát.'
    ]
  },

  // 3. TONER (200 ml)
  {
    id: 'lumi-07',
    slug: 'toner-cap-am-nam-sua-cham',
    sku: 'LM-TNR-07',
    name: 'Toner Cấp ẩm — Nấm sữa chàm',
    englishName: 'Botanical Toner — Hydrating',
    categoryId: 'toner',
    categoryName: 'Nước cân bằng da',
    lineId: 'hydrate',
    variantLabel: 'Cấp ẩm · Hydrating',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/07_Toner_CapAm.png',
    price: 235000,
    originalPrice: 270000,
    volume: '200 ml',
    inStock: true,
    stockCount: 33,
    rating: 4.9,
    reviewCount: 105,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    shortDesc: 'Cân bằng độ ẩm tức thì với kết cấu lỏng trong nhẹ, thẩm thấu nhanh.',
    description: 'Nước cân bằng da cấp ẩm chứa chiết xuất Nấm sữa chàm cùng Hyaluronic Acid thực vật giúp làm dịu ngay sau khi rửa mặt. Thiết kế vòi nhấn tiện lợi giúp kiểm soát lượng dùng sạch sẽ và tiết kiệm.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ cấp ẩm và duy trì vẻ tươi tắn.',
      'Hyaluronic Acid nguồn gốc lên men: Giúp giữ nước trên bề mặt da.',
      'Nước hoa sen thanh khiết: Mang lại cảm giác dịu mát.',
      'Panthenol (B5): Hỗ trợ làm mềm nền da.'
    ],
    benefits: [
      'Giúp da mềm mượt và sẵn sàng đón nhận tinh chất.',
      'Hỗ trợ giảm cảm giác căng khô sau rửa mặt.',
      'Có thể dùng như lotion mask nhanh trong 3–5 phút.'
    ],
    usageInstructions: [
      'Nhấn 1–2 lần ra tay sạch hoặc bông tẩy trang.',
      'Thoa đều khắp mặt và cổ, vỗ nhẹ để dưỡng chất thấm đều.',
      'Sử dụng sáng và tối sau bước sữa rửa mặt.'
    ]
  },
  {
    id: 'lumi-08',
    slug: 'toner-kiem-dau-nam-sua-cham',
    sku: 'LM-TNR-08',
    name: 'Toner Kiềm dầu — Nấm sữa chàm',
    englishName: 'Botanical Toner — Oil Control',
    categoryId: 'toner',
    categoryName: 'Nước cân bằng da',
    lineId: 'oil',
    variantLabel: 'Kiềm dầu · Oil Control',
    badgeClass: 'pill--oil',
    image: 'LUMI_27_San_Pham/08_Toner_KiemDau.png',
    price: 235000,
    originalPrice: null,
    volume: '200 ml',
    inStock: true,
    stockCount: 44,
    rating: 4.8,
    reviewCount: 83,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Hỗ trợ cân bằng bã nhờn, mang lại cảm giác thoáng nhẹ cho da dầu.',
    description: 'Toner xanh tươi mát kết hợp Nấm sữa chàm cùng chiết xuất trà xanh và tràm trà giúp làm sạch cặn bụi còn sót lại, hỗ trợ kiểm soát lượng dầu thừa và giữ bề mặt da ráo mịn.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Cấp ẩm nhẹ nhàng không gây nặng mặt.',
      'Chiết xuất Trà xanh: Hỗ trợ làm dịu và kiềm dầu.',
      'Niacinamide nồng độ dịu nhẹ: Hỗ trợ cải thiện bề mặt da bóng dầu.',
      'Nước cây phỉ dịu nhẹ: Mang lại cảm giác săn thoáng.'
    ],
    benefits: [
      'Hỗ trợ se thoáng cảm giác lỗ chân lông bí bách.',
      'Thẩm thấu nhanh, không dính rít trong thời tiết nóng ẩm.',
      'Phù hợp cho da dầu và da hỗn hợp thiên dầu.'
    ],
    usageInstructions: [
      'Thấm toner ra bông hoặc đổ trực tiếp ra lòng bàn tay.',
      'Lau nhẹ vùng chữ T rồi vỗ đều lên toàn bộ khuôn mặt.',
      'Tiếp tục với Serum hoặc Kem dưỡng LUMI.'
    ]
  },
  {
    id: 'lumi-09',
    slug: 'toner-lam-diu-nam-sua-cham',
    sku: 'LM-TNR-09',
    name: 'Toner Làm dịu — Nấm sữa chàm',
    englishName: 'Botanical Toner — Soothing',
    categoryId: 'toner',
    categoryName: 'Nước cân bằng da',
    lineId: 'soothe',
    variantLabel: 'Làm dịu · Soothing',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/09_Toner_LamDiu.png',
    price: 245000,
    originalPrice: null,
    volume: '200 ml',
    inStock: true,
    stockCount: 27,
    rating: 4.9,
    reviewCount: 79,
    isBestSeller: false,
    isFeatured: true,
    isNew: true,
    shortDesc: 'Vỗ về nền da mệt mỏi nhờ Nấm sữa chàm, rau má và hoa cúc.',
    description: 'Chai toner sắc tím thanh nhã mang đến cảm giác dễ chịu tức thì cho làn da nhạy cảm hoặc vừa tiếp xúc nắng gió. Kết cấu ẩm mát giúp xoa dịu làn da một cách nhẹ nhàng và an toàn trong chu trình hằng ngày.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ phục hồi độ ẩm dịu êm.',
      'Chiết xuất Rau má: Làm dịu làn da nhạy cảm.',
      'Chiết xuất Hoa cúc La Mã: Thư giãn và giảm cảm giác căng khó chịu.',
      'Beta-Glucan: Hỗ trợ nuôi dưỡng hàng rào ẩm tự nhiên.'
    ],
    benefits: [
      'Cảm giác mát dịu ngay khi vỗ lên da.',
      'Hỗ trợ cân bằng lại độ ẩm cho da dễ ửng.',
      'Phù hợp dùng làm lớp nền ẩm trước serum phục hồi.'
    ],
    usageInstructions: [
      'Nhấn 1–2 lần sản phẩm lên tay sạch.',
      'Áp nhẹ hai lòng bàn tay lên má, trán và cằm.',
      'Dùng đều đặn sáng và tối.'
    ]
  },

  // 4. MẶT NẠ (25 g)
  {
    id: 'lumi-10',
    slug: 'mat-na-cap-am-nam-sua-cham',
    sku: 'LM-MSK-10',
    name: 'Mặt nạ Cấp ẩm — Nấm sữa chàm',
    englishName: 'Sheet Mask — Hydrating',
    categoryId: 'mat-na',
    categoryName: 'Mặt nạ',
    lineId: 'hydrate',
    variantLabel: 'Cấp ẩm · Hydrating',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/10_MatNa_CapAm.png',
    price: 39000,
    originalPrice: 45000,
    volume: '25 g',
    inStock: true,
    stockCount: 120,
    rating: 4.9,
    reviewCount: 146,
    isBestSeller: true,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Mặt nạ giấy mềm ôm khít, bổ sung độ ẩm mướt mịn trong 15 phút.',
    description: 'Mỗi gói mặt nạ 25 g đẫm tinh chất dịu mát từ chiết xuất Nấm sữa chàm giúp nạp ẩm nhanh chóng cho làn da mệt mỏi, thiếu nước hoặc vừa đi ngoài trời nắng. Phôi giấy mỏng nhẹ giúp tinh chất phân bố đều.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Cấp ẩm sâu và tạo cảm giác mịn mướt.',
      'Sodium Hyaluronate: Hỗ trợ ngậm nước trên da.',
      'Chiết xuất Lô hội: Làm mát nhẹ nhàng.',
      'Glycerin thực vật: Duy trì độ đàn hồi dễ chịu.'
    ],
    benefits: [
      'Hỗ trợ làm mềm và rạng rỡ nền da tức thì.',
      'Lý tưởng dùng trước những dịp cần trang điểm mượt.',
      'Tiện lợi mang theo khi đi du lịch hoặc công tác.'
    ],
    usageInstructions: [
      'Sau bước rửa mặt và toner, lấy mặt nạ ra và đắp đều lên khuôn mặt.',
      'Thư giãn trong 15–20 phút.',
      'Gỡ mặt nạ và vỗ nhẹ phần tinh chất còn lại (không cần rửa lại).'
    ]
  },
  {
    id: 'lumi-11',
    slug: 'mat-na-lam-diu-nam-sua-cham',
    sku: 'LM-MSK-11',
    name: 'Mặt nạ Làm dịu — Nấm sữa chàm',
    englishName: 'Sheet Mask — Soothing',
    categoryId: 'mat-na',
    categoryName: 'Mặt nạ',
    lineId: 'soothe',
    variantLabel: 'Làm dịu · Soothing',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/11_MatNa_LamDiu.png',
    price: 39000,
    originalPrice: null,
    volume: '25 g',
    inStock: true,
    stockCount: 95,
    rating: 4.8,
    reviewCount: 88,
    isBestSeller: false,
    isFeatured: false,
    isNew: true,
    shortDesc: 'Giải pháp thư giãn dịu mát cuối ngày cho làn da nhạy cảm.',
    description: 'Chiếc mặt nạ dịu nhẹ với nguồn dưỡng chất xanh từ Nấm sữa chàm, rau má và hoa cúc mang lại khoảnh khắc nghỉ ngơi thuần khiết cho làn da sau một ngày dài đối mặt khói bụi đô thị.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Nâng niu và cân bằng độ ẩm.',
      'Chiết xuất Rau má (Centella): Hỗ trợ làm dịu da nhạy cảm.',
      'Chiết xuất Cúc la mã: Giảm cảm giác nóng rát nhẹ.',
      'Allantoin: Làm mềm mượt da.'
    ],
    benefits: [
      'Thư giãn dễ chịu sau ngày dài làm việc.',
      'Hỗ trợ giảm cảm giác khô căng trên vùng má.',
      'Có thể bảo quản ngăn mát tủ lạnh để tăng độ sảng khoái.'
    ],
    usageInstructions: [
      'Đắp mặt nạ lên nền da đã làm sạch và cân bằng.',
      'Để yên trong 15 phút rồi nhẹ nhàng gỡ bỏ.',
      'Vỗ nhẹ để tinh chất thấm đều trước bước kem dưỡng.'
    ]
  },
  {
    id: 'lumi-12',
    slug: 'mat-na-thanh-loc-nam-sua-cham',
    sku: 'LM-MSK-12',
    name: 'Mặt nạ Thanh lọc — Nấm sữa chàm',
    englishName: 'Sheet Mask — Purifying',
    categoryId: 'mat-na',
    categoryName: 'Mặt nạ',
    lineId: 'soothe',
    variantLabel: 'Thanh lọc · Purifying',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/12_MatNa_ThanhLoc.png',
    price: 42000,
    originalPrice: null,
    volume: '25 g',
    inStock: true,
    stockCount: 84,
    rating: 4.8,
    reviewCount: 71,
    isBestSeller: false,
    isFeatured: false,
    isNew: true,
    shortDesc: 'Hỗ trợ thanh lọc bề mặt da và mang lại cảm giác thoáng sạch rạng ngời.',
    description: 'Dành cho những ngày làn da cảm thấy xỉn màu, bí bách. Chiết xuất Nấm sữa chàm kết hợp cùng hoa sen và trà xanh mang lại lớp dưỡng chất nhẹ thoáng, giúp làn da trông tươi mới hơn.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ cân bằng ẩm.',
      'Chiết xuất Trà xanh & Hoa sen: Hỗ trợ thanh lọc bề mặt da.',
      'Niacinamide dịu nhẹ: Hỗ trợ làm đều sắc da trông tươi sáng.',
      'Tinh chất thảo mộc tự nhiên.'
    ],
    benefits: [
      'Hỗ trợ mang lại vẻ ngoài thông thoáng, tươi tắn.',
      'Không gây nhờn dính sau khi tháo mặt nạ.',
      'Sử dụng đều đặn 2–3 lần mỗi tuần.'
    ],
    usageInstructions: [
      'Làm sạch da và thoa toner trước khi đắp.',
      'Điều chỉnh mặt nạ ôm sát các đường nét khuôn mặt.',
      'Thư giãn 15 phút rồi vỗ nhẹ tinh chất.'
    ]
  },

  // 5. SERUM / TINH CHẤT (30 ml)
  {
    id: 'lumi-13',
    slug: 'serum-cap-am-nam-sua-cham',
    sku: 'LM-SRM-13',
    name: 'Serum Cấp ẩm — Nấm sữa chàm',
    englishName: 'Concentrated Serum — Hydrating',
    categoryId: 'serum',
    categoryName: 'Tinh chất (Serum)',
    lineId: 'hydrate',
    variantLabel: 'Cấp ẩm · Hydrating',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/13_Serum_CapAm.png',
    price: 345000,
    originalPrice: 395000,
    volume: '30 ml',
    inStock: true,
    stockCount: 31,
    rating: 5.0,
    reviewCount: 164,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    shortDesc: 'Tinh chất trong suốt thấm nhanh, giữ làn da căng mướt dài lâu.',
    description: 'Dòng tinh chất biểu tượng của LUMI CONCEPT VN với ống nhỏ giọt nắp vàng sang trọng. Kết cấu lỏng mượt chứa hàm lượng chiết xuất Nấm sữa chàm cùng phức hợp HA đa tầng giúp cấp ẩm sâu và mang lại cảm giác căng đầy dễ chịu.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Điểm nhấn độc đáo hỗ trợ giữ ẩm và bảo vệ độ tươi tắn.',
      'Phức hợp Hyaluronic Acid đa phân tử: Hỗ trợ giữ nước ở nhiều lớp bề mặt.',
      'Vitamin B5 (Panthenol): Hỗ trợ làm mềm và dịu da.',
      'Glycerin thực vật tinh khiết.'
    ],
    benefits: [
      'Cảm giác ẩm mướt nhanh chóng mà không nặng mặt.',
      'Hỗ trợ giảm tình trạng khô mốc khi trang điểm.',
      'Phù hợp dùng sáng và tối quanh năm.'
    ],
    usageInstructions: [
      'Sau bước toner, lấy 2–3 giọt serum ra lòng bàn tay.',
      'Chấm đều lên trán, hai má và cằm rồi vỗ nhẹ.',
      'Khóa ẩm bằng Kem dưỡng LUMI để đạt hiệu quả chăm sóc tối ưu.'
    ]
  },
  {
    id: 'lumi-14',
    slug: 'serum-phuc-hoi-nam-sua-cham',
    sku: 'LM-SRM-14',
    name: 'Serum Phục hồi — Nấm sữa chàm',
    englishName: 'Concentrated Serum — Repairing',
    categoryId: 'serum',
    categoryName: 'Tinh chất (Serum)',
    lineId: 'repair',
    variantLabel: 'Phục hồi · Repairing',
    badgeClass: 'pill--repair',
    image: 'LUMI_27_San_Pham/14_Serum_PhucHoi.png',
    price: 365000,
    originalPrice: 420000,
    volume: '30 ml',
    inStock: true,
    stockCount: 24,
    rating: 4.9,
    reviewCount: 118,
    isBestSeller: true,
    isFeatured: true,
    isNew: true,
    shortDesc: 'Chăm sóc êm ái cho nền da mệt mỏi, thiếu sức sống với sắc vàng ấm.',
    description: 'Chai serum sắc vàng hổ phách tượng trưng cho nguồn năng lượng phục hồi dịu lành từ thiên nhiên. Kết hợp Nấm sữa chàm cùng Ceramide thực vật, rau má và Vitamin B5 hỗ trợ củng cố hàng rào ẩm tự nhiên của làn da.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ nuôi dưỡng và làm dịu nền da.',
      'Panthenol (Vitamin B5): Hỗ trợ chăm sóc vùng da yếu, khô căng.',
      'Chiết xuất Rau má: Dịu nhẹ với làn da nhạy cảm.',
      'Ceramide nguồn gốc thực vật: Hỗ trợ củng cố lớp màng ẩm.'
    ],
    benefits: [
      'Hỗ trợ phục hồi cảm giác mềm mại cho làn da chịu áp lực môi trường.',
      'Kết cấu sánh nhẹ, dễ tán và thấm gọn.',
      'Đồng hành lý tưởng trong chu trình dưỡng tối.'
    ],
    usageInstructions: [
      'Nhỏ 2–3 giọt lên da sau bước toner.',
      'Tán đều và áp nhẹ lòng bàn tay để tăng cảm giác thư giãn.',
      'Tiếp tục với kem dưỡng ẩm phù hợp loại da.'
    ]
  },
  {
    id: 'lumi-15',
    slug: 'serum-kiem-soat-dau-nam-sua-cham',
    sku: 'LM-SRM-15',
    name: 'Serum Kiểm soát dầu — Nấm sữa chàm',
    englishName: 'Concentrated Serum — Oil Control',
    categoryId: 'serum',
    categoryName: 'Tinh chất (Serum)',
    lineId: 'oil',
    variantLabel: 'Kiềm dầu · Oil Control',
    badgeClass: 'pill--oil',
    image: 'LUMI_27_San_Pham/15_Serum_KiemSoatDau.png',
    price: 335000,
    originalPrice: null,
    volume: '30 ml',
    inStock: true,
    stockCount: 37,
    rating: 4.8,
    reviewCount: 92,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Hỗ trợ điều tiết lượng dầu thừa và giữ làn da thông thoáng.',
    description: 'Tinh chất xanh mát được nghiên cứu cho khí hậu nhiệt đới ẩm tại Việt Nam. Chiết xuất Nấm sữa chàm hòa cùng trà xanh và Niacinamide hỗ trợ giảm bóng dầu mà vẫn giữ độ ẩm cần thiết để da không bị khô ngược.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Cấp ẩm mỏng nhẹ cân bằng.',
      'Chiết xuất Trà xanh Việt Nam: Hỗ trợ làm dịu vùng da dễ tiết dầu.',
      'Niacinamide: Hỗ trợ điều tiết bề mặt da bóng nhờn.',
      'Kẽm PCA dịu nhẹ.'
    ],
    benefits: [
      'Hỗ trợ hạn chế bóng dầu vùng chữ T.',
      'Cảm giác mỏng nhẹ, khô thoáng nhanh sau vài giây.',
      'Dễ dàng kết hợp cùng kem chống nắng ban ngày.'
    ],
    usageInstructions: [
      'Dùng 2–3 giọt mỗi lần vào buổi sáng và tối.',
      'Tập trung vỗ nhẹ vùng trán, mũi, cằm rồi lan đều toàn mặt.',
      'Đợi 30 giây trước khi thoa kem dưỡng hoặc chống nắng.'
    ]
  },

  // 6. TẨY TẾ BÀO CHẾT (120 ml)
  {
    id: 'lumi-16',
    slug: 'tay-te-bao-chet-da-dau-nam-sua-cham',
    sku: 'LM-EXF-16',
    name: 'Tẩy tế bào chết Da dầu — Nấm sữa chàm',
    englishName: 'Exfoliating Scrub — Oil Control',
    categoryId: 'tay-te-bao-chet',
    categoryName: 'Tẩy tế bào chết',
    lineId: 'oil',
    variantLabel: 'Da dầu · Kiềm dầu',
    badgeClass: 'pill--oil',
    image: 'LUMI_27_San_Pham/16_TayTeBaoChet_DaDau.png',
    price: 195000,
    originalPrice: null,
    volume: '120 ml',
    inStock: true,
    stockCount: 35,
    rating: 4.8,
    reviewCount: 67,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Hỗ trợ làm sạch lớp sừng già và bã nhờn, giúp da thoáng mịn hơn.',
    description: 'Gel tẩy tế bào chết với hạt mịn tự nhiên dành cho da dầu giúp cuốn trôi lớp da chết xỉn màu và cặn bẩn bám sâu. Chiết xuất Nấm sữa chàm kết hợp cùng lá trà xanh giữ cho làn da mượt mà, không khô căng sau khi xả nước.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ làm dịu bề mặt da.',
      'Hạt cám gạo & cellulose thực vật siêu mịn: Làm sạch cơ học dịu êm.',
      'Chiết xuất Trà xanh: Hỗ trợ làm sạch vùng dầu thừa.',
      'Glycerin thực vật.'
    ],
    benefits: [
      'Giúp bề mặt da mịn màng và dễ hấp thu dưỡng chất.',
      'Hỗ trợ giảm cảm giác sần sùi vùng mũi, cằm.',
      'Nên dùng 1–2 lần mỗi tuần.'
    ],
    usageInstructions: [
      'Làm sạch mặt trước khi sử dụng.',
      'Lấy lượng vừa đủ, massage nhẹ nhàng trên da ẩm khoảng 1 phút.',
      'Tránh vùng mắt và môi, sau đó rửa lại kỹ bằng nước sạch.'
    ]
  },
  {
    id: 'lumi-17',
    slug: 'tay-te-bao-chet-da-kho-nam-sua-cham',
    sku: 'LM-EXF-17',
    name: 'Tẩy tế bào chết Da khô — Nấm sữa chàm',
    englishName: 'Exfoliating Scrub — Hydrating',
    categoryId: 'tay-te-bao-chet',
    categoryName: 'Tẩy tế bào chết',
    lineId: 'hydrate',
    variantLabel: 'Da khô · Cấp ẩm',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/17_TayTeBaoChet_DaKho.png',
    price: 195000,
    originalPrice: null,
    volume: '120 ml',
    inStock: true,
    stockCount: 28,
    rating: 4.7,
    reviewCount: 49,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Loại bỏ lớp da chết bong tróc nhẹ nhàng, lưu lại độ ẩm mềm.',
    description: 'Dành cho nền da khô dễ xuất hiện vảy sần nhẹ, sản phẩm kết hợp hạt mịn dịu nhẹ cùng chiết xuất gạo và Nấm sữa chàm giúp làm mới bề mặt da một cách êm ái mà không lấy đi lớp ẩm tự nhiên.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Giữ cảm giác ẩm mượt.',
      'Bột gạo mịn tự nhiên: Hỗ trợ lấy đi tế bào sừng dịu dàng.',
      'Dầu jojoba dưỡng ẩm: Giảm ma sát khi massage.',
      'Panthenol (Vitamin B5).'
    ],
    benefits: [
      'Giúp da mềm hơn khi thoa kem dưỡng hoặc trang điểm.',
      'Không gây rát hay khô căng sau khi sử dụng.',
      'Khuyến nghị 1 lần/tuần đối với da khô.'
    ],
    usageInstructions: [
      'Thoa lên da mặt ẩm sau bước làm sạch.',
      'Massage theo vòng tròn thật nhẹ trong 45–60 giây.',
      'Rửa sạch bằng nước mát và tiếp tục bước toner cấp ẩm.'
    ]
  },
  {
    id: 'lumi-18',
    slug: 'tay-te-bao-chet-da-nhay-cam-nam-sua-cham',
    sku: 'LM-EXF-18',
    name: 'Tẩy tế bào chết Da nhạy cảm — Nấm sữa chàm',
    englishName: 'Exfoliating Scrub — Sensitive',
    categoryId: 'tay-te-bao-chet',
    categoryName: 'Tẩy tế bào chết',
    lineId: 'soothe',
    variantLabel: 'Da nhạy cảm · Dịu nhẹ',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/18_TayTeBaoChet_DaNhayCam.png',
    price: 205000,
    originalPrice: null,
    volume: '120 ml',
    inStock: true,
    stockCount: 22,
    rating: 4.8,
    reviewCount: 53,
    isBestSeller: false,
    isFeatured: false,
    isNew: true,
    shortDesc: 'Kết cấu êm ái tối đa, hỗ trợ làm mới làn da nhạy cảm an toàn.',
    description: 'Phiên bản dịu nhẹ nhất trong bộ tẩy tế bào chết của LUMI. Nhờ chiết xuất Nấm sữa chàm phối hợp cùng rau má và cúc la mã, sản phẩm giúp làm sạch tế bào chết bề mặt mà vẫn giữ cảm giác êm dịu cho nền da mỏng manh.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ làm dịu da.',
      'Cellulose thực vật siêu mềm: Hạn chế trầy xước cơ học.',
      'Chiết xuất Rau má & Cúc la mã: Giảm cảm giác khó chịu.',
      'Allantoin dưỡng ẩm dịu.'
    ],
    benefits: [
      'Giúp bề mặt da thông thoáng, mịn hơn nhẹ nhàng.',
      'Công thức dịu nhẹ hạn chế ma sát mạnh.',
      'Phù hợp dùng 1 lần mỗi 7–10 ngày.'
    ],
    usageInstructions: [
      'Thử trên vùng nhỏ trước khi dùng toàn mặt nếu da rất nhạy cảm.',
      'Massage cực nhẹ trên da ẩm trong 30–45 giây.',
      'Rửa sạch với nước mát và thoa ngay toner làm dịu.'
    ]
  },

  // 7. KEM DƯỠNG (50 g)
  {
    id: 'lumi-19',
    slug: 'kem-duong-da-dau-nam-sua-cham',
    sku: 'LM-CRM-19',
    name: 'Kem dưỡng Da dầu — Nấm sữa chàm',
    englishName: 'Moisturizing Cream — Oil Control',
    categoryId: 'kem-duong',
    categoryName: 'Kem dưỡng',
    lineId: 'oil',
    variantLabel: 'Da dầu · Kiềm dầu',
    badgeClass: 'pill--oil',
    image: 'LUMI_27_San_Pham/19_KemDuong_DaDau.png',
    price: 295000,
    originalPrice: 340000,
    volume: '50 g',
    inStock: true,
    stockCount: 30,
    rating: 4.9,
    reviewCount: 98,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    shortDesc: 'Kết cấu kem-gel mỏng thoáng, khóa ẩm êm ái mà không gây bí da.',
    description: 'Hũ kem dưỡng trắng viền vàng sang trọng với chất kem mỏng nhẹ tan nhanh trên da. Công thức Nấm sữa chàm và chiết xuất trà xanh hỗ trợ khóa ẩm vừa đủ cho da dầu, để lại lớp finish mịn ráo dễ chịu.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ cân bằng ẩm tự nhiên.',
      'Chiết xuất Trà xanh: Hỗ trợ làm dịu và giảm cảm giác nhờn.',
      'Niacinamide: Hỗ trợ giữ bề mặt da ráo mịn.',
      'Squalane thực vật nhẹ thoáng.'
    ],
    benefits: [
      'Cung cấp độ ẩm cần thiết mà không gây nặng mặt.',
      'Phù hợp dùng cả sáng và tối trong khí hậu Việt Nam.',
      'Tạo nền mịn trước khi thoa kem chống nắng.'
    ],
    usageInstructions: [
      'Lấy lượng kem bằng hạt bắp sau bước serum.',
      'Chấm đều 5 điểm trên khuôn mặt và tán nhẹ.',
      'Vỗ nhẹ cho đến khi kem thẩm thấu hoàn toàn.'
    ]
  },
  {
    id: 'lumi-20',
    slug: 'kem-duong-da-kho-nam-sua-cham',
    sku: 'LM-CRM-20',
    name: 'Kem dưỡng Da khô — Nấm sữa chàm',
    englishName: 'Moisturizing Cream — Hydrating',
    categoryId: 'kem-duong',
    categoryName: 'Kem dưỡng',
    lineId: 'hydrate',
    variantLabel: 'Da khô · Cấp ẩm',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/20_KemDuong_DaKho.png',
    price: 295000,
    originalPrice: null,
    volume: '50 g',
    inStock: true,
    stockCount: 26,
    rating: 4.9,
    reviewCount: 82,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Kết cấu kem mịn giàu ẩm, nuôi dưỡng làn da mềm mượt suốt đêm.',
    description: 'Được thiết kế riêng cho làn da khô hoặc thường xuyên ngồi phòng điều hòa. Chất kem mịn mượt ôm lấy bề mặt da, khóa chặt dưỡng chất từ Nấm sữa chàm, Ceramide thực vật và Vitamin B5.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ nuôi dưỡng độ ẩm dài lâu.',
      'Ceramide thực vật: Giúp duy trì hàng rào ẩm mềm mại.',
      'Panthenol (B5) & Dầu jojoba: Giảm tình trạng khô căng.',
      'Bơ hạt mỡ tinh chế lượng dịu nhẹ.'
    ],
    benefits: [
      'Cảm giác ẩm mượt, mịn màng suốt nhiều giờ.',
      'Lý tưởng cho chu trình dưỡng da buổi tối.',
      'Hạn chế cảm giác nứt nẻ, sần khô do gió lạnh hoặc máy lạnh.'
    ],
    usageInstructions: [
      'Thoa sau bước tinh chất ở cả chu trình sáng và tối.',
      'Massage nhẹ nhàng vùng má và cổ theo hướng đi lên.',
      'Có thể thoa dày hơn một chút vào buổi tối khi da rất khô.'
    ]
  },
  {
    id: 'lumi-21',
    slug: 'kem-duong-da-hon-hop-nam-sua-cham',
    sku: 'LM-CRM-21',
    name: 'Kem dưỡng Da hỗn hợp — Nấm sữa chàm',
    englishName: 'Moisturizing Cream — Balancing',
    categoryId: 'kem-duong',
    categoryName: 'Kem dưỡng',
    lineId: 'soothe',
    variantLabel: 'Da hỗn hợp · Cân bằng',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/21_KemDuong_DaHonHop.png',
    price: 295000,
    originalPrice: null,
    volume: '50 g',
    inStock: true,
    stockCount: 34,
    rating: 4.8,
    reviewCount: 61,
    isBestSeller: false,
    isFeatured: false,
    isNew: true,
    shortDesc: 'Cân bằng hoàn hảo giữa ẩm mượt vùng má và thoáng nhẹ vùng chữ T.',
    description: 'Một hũ kem dưỡng linh hoạt cho làn da hỗn hợp. Chiết xuất Nấm sữa chàm phối hợp cùng hoa sen và rau má mang đến độ ẩm vừa vặn, tan mềm ngay khi chạm da.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Cân bằng độ ẩm toàn diện.',
      'Chiết xuất Hoa sen & Rau má: Hỗ trợ làm dịu nhẹ nhàng.',
      'Hyaluronic Acid & Squalane thực vật.',
      'Glycerin giữ ẩm dịu.'
    ],
    benefits: [
      'Thích ứng tốt với thời tiết chuyển mùa tại Việt Nam.',
      'Kết cấu êm mịn, dễ thấm.',
      'Phù hợp dùng sáng và tối.'
    ],
    usageInstructions: [
      'Lấy lượng vừa đủ và tán đều khắp mặt.',
      'Có thể thoa lớp mỏng hơn tại vùng chữ T và dày hơn vùng má.',
      'Sử dụng đều đặn mỗi ngày.'
    ]
  },

  // 8. XỊT KHOÁNG (100 ml)
  {
    id: 'lumi-22',
    slug: 'xit-khoang-cap-am-nam-sua-cham',
    sku: 'LM-MST-22',
    name: 'Xịt khoáng Cấp ẩm — Nấm sữa chàm',
    englishName: 'Facial Mist — Hydrating',
    categoryId: 'xit-khoang',
    categoryName: 'Xịt khoáng',
    lineId: 'hydrate',
    variantLabel: 'Cấp ẩm · Hydrating',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/22_XitKhoang_CapAm.png',
    price: 175000,
    originalPrice: 205000,
    volume: '100 ml',
    inStock: true,
    stockCount: 48,
    rating: 4.9,
    reviewCount: 109,
    isBestSeller: true,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Tia sương siêu mịn tiếp nước tức thì cho làn da rạng rỡ mọi lúc.',
    description: 'Chai xịt khoáng nhỏ gọn dễ bỏ túi xách với đầu phun sương tinh tế. Một làn sương Nấm sữa chàm dịu mát giúp làm tươi tỉnh làn da nơi công sở, sau khi đi nắng hoặc giúp lớp trang điểm trông tự nhiên hơn.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Cấp ẩm nhẹ và tạo cảm giác mượt mà.',
      'Nước khoáng tinh khiết.',
      'Hyaluronic Acid dạng lỏng dịu nhẹ.',
      'Glycerin thực vật.'
    ],
    benefits: [
      'Đánh thức làn da mệt mỏi ngay lập tức.',
      'Hạt sương mịn không làm nhòe lớp trang điểm.',
      'Tiện lợi dùng tại văn phòng hoặc khi di chuyển.'
    ],
    usageInstructions: [
      'Giữ chai cách khuôn mặt khoảng 20–25 cm.',
      'Nhắm mắt và xịt đều 2–3 lần theo chuyển động tròn.',
      'Để khô tự nhiên hoặc vỗ nhẹ bằng tay sạch.'
    ]
  },
  {
    id: 'lumi-23',
    slug: 'xit-khoang-lam-diu-nam-sua-cham',
    sku: 'LM-MST-23',
    name: 'Xịt khoáng Làm dịu — Nấm sữa chàm',
    englishName: 'Facial Mist — Soothing',
    categoryId: 'xit-khoang',
    categoryName: 'Xịt khoáng',
    lineId: 'soothe',
    variantLabel: 'Làm dịu · Soothing',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/23_XitKhoang_LamDiu.png',
    price: 175000,
    originalPrice: null,
    volume: '100 ml',
    inStock: true,
    stockCount: 39,
    rating: 4.8,
    reviewCount: 66,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Làm mát dịu tức thì khi da vừa tiếp xúc nắng gió hoặc khói bụi.',
    description: 'Mang theo tinh túy từ Nấm sữa chàm, rau má và hoa cúc trong chai xịt 100 ml thanh lịch. Mỗi lần xịt là một làn gió ẩm dịu êm giúp xoa dịu cảm giác nóng rát nhẹ trên da.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Cân bằng độ ẩm.',
      'Chiết xuất Rau má: Làm dịu làn da nhạy cảm.',
      'Chiết xuất Cúc la mã: Thư giãn dịu nhẹ.',
      'Allantoin.'
    ],
    benefits: [
      'Cảm giác mát dịu nhẹ nhàng ngay tức khắc.',
      'Phù hợp cho người thường xuyên di chuyển ngoài trời.',
      'Có thể xịt nhiều lần trong ngày.'
    ],
    usageInstructions: [
      'Lắc nhẹ trước khi dùng.',
      'Xịt cách mặt 20–25 cm bất cứ khi nào da thấy khô nóng.',
      'Thấm nhẹ phần nước dư bằng khăn giấy mềm nếu cần.'
    ]
  },
  {
    id: 'lumi-24',
    slug: 'xit-khoang-phuc-hoi-nam-sua-cham',
    sku: 'LM-MST-24',
    name: 'Xịt khoáng Phục hồi — Nấm sữa chàm',
    englishName: 'Facial Mist — Repairing',
    categoryId: 'xit-khoang',
    categoryName: 'Xịt khoáng',
    lineId: 'oil',
    variantLabel: 'Phục hồi · Repairing',
    badgeClass: 'pill--oil',
    image: 'LUMI_27_San_Pham/24_XitKhoang_PhucHoi.png',
    price: 185000,
    originalPrice: null,
    volume: '100 ml',
    inStock: true,
    stockCount: 32,
    rating: 4.8,
    reviewCount: 57,
    isBestSeller: false,
    isFeatured: false,
    isNew: true,
    shortDesc: 'Bổ sung độ ẩm dịu lành và hỗ trợ nền da trông tươi tắn hơn.',
    description: 'Sắc xanh dịu mắt cùng công thức bổ sung Vitamin B5, chiết xuất Nấm sữa chàm và rau má giúp tiếp thêm sức sống cho nền da thiếu ngủ, xỉn màu hoặc ngồi điều hòa cả ngày.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ giữ ẩm và tươi tắn.',
      'Panthenol (Vitamin B5): Hỗ trợ chăm sóc và làm mềm da.',
      'Chiết xuất Trà xanh & Rau má.',
      'Beta-Glucan dịu nhẹ.'
    ],
    benefits: [
      'Hỗ trợ làn da trông mềm mịn và đầy sức sống.',
      'Kết cấu sương thoáng nhẹ, không bết dính.',
      'Dùng linh hoạt trước hoặc sau bước dưỡng da.'
    ],
    usageInstructions: [
      'Giữ khoảng cách 20–25 cm và nhấn xịt nhẹ nhàng.',
      'Sử dụng vào buổi sáng, giữa ngày hoặc sau khi rửa mặt.',
      'Bảo quản nơi thoáng mát, tránh ánh nắng trực tiếp.'
    ]
  },

  // 9. KEM CHỐNG NẮNG (50 ml)
  {
    id: 'lumi-25',
    slug: 'kem-chong-nang-da-dau-spf50',
    sku: 'LM-SUN-25',
    name: 'Kem chống nắng Da dầu SPF 50+ PA++++',
    englishName: 'Daily UV Sunscreen — Oil Control',
    categoryId: 'kem-chong-nang',
    categoryName: 'Kem chống nắng',
    lineId: 'oil',
    variantLabel: 'Da dầu · Kiềm dầu',
    badgeClass: 'pill--oil',
    image: 'LUMI_27_San_Pham/25_KemChongNang_DaDau.png',
    price: 265000,
    originalPrice: 310000,
    volume: '50 ml',
    inStock: true,
    stockCount: 52,
    rating: 4.9,
    reviewCount: 151,
    isBestSeller: true,
    isFeatured: true,
    isNew: false,
    shortDesc: 'Chống nắng hằng ngày mỏng nhẹ, khô ráo và hạn chế bóng dầu.',
    description: 'Kem chống nắng SPF 50+ PA++++ thiết kế cho nhịp sống năng động và khí hậu nắng ẩm tại Việt Nam. Chiết xuất Nấm sữa chàm kết hợp lá trà xanh giúp lớp chống nắng tệp da tự nhiên, ráo mịn và thoải mái cả ngày.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ giữ ẩm dịu nhẹ dưới nắng.',
      'Chiết xuất Trà xanh: Hỗ trợ làm dịu bề mặt da.',
      'Hệ màng lọc tia UV phổ rộng SPF 50+ PA++++ (minh họa).',
      'Bột khoáng kiểm soát dầu mịn nhẹ.'
    ],
    benefits: [
      'Kết cấu mỏng nhẹ, dễ tán, ít để lại vệt trắng.',
      'Hỗ trợ giữ vùng chữ T khô ráo hơn trong ngày.',
      'Dễ làm sạch cùng nước tẩy trang cuối ngày.'
    ],
    usageInstructions: [
      'Thoa ở bước cuối cùng của chu trình dưỡng da buổi sáng.',
      'Lấy lượng vừa đủ (khoảng 2 đốt ngón tay) tán đều mặt và cổ.',
      'Thoa lại sau mỗi 2–3 giờ nếu hoạt động nhiều ngoài trời.'
    ]
  },
  {
    id: 'lumi-26',
    slug: 'kem-chong-nang-da-kho-spf50',
    sku: 'LM-SUN-26',
    name: 'Kem chống nắng Da khô SPF 50+ PA++++',
    englishName: 'Daily UV Sunscreen — Hydrating',
    categoryId: 'kem-chong-nang',
    categoryName: 'Kem chống nắng',
    lineId: 'hydrate',
    variantLabel: 'Da khô · Cấp ẩm',
    badgeClass: 'pill--hydrate',
    image: 'LUMI_27_San_Pham/26_KemChongNang_DaKho.png',
    price: 265000,
    originalPrice: null,
    volume: '50 ml',
    inStock: true,
    stockCount: 40,
    rating: 4.8,
    reviewCount: 77,
    isBestSeller: false,
    isFeatured: false,
    isNew: false,
    shortDesc: 'Vừa chống nắng hằng ngày vừa cấp ẩm êm ái, không gây mốc nền.',
    description: 'Lựa chọn dễ chịu cho làn da khô và người làm việc trong phòng máy lạnh. Kết cấu sữa kem ẩm mịn chứa Nấm sữa chàm và Hyaluronic Acid mang lại hiệu ứng căng bóng nhẹ tự nhiên.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Hỗ trợ duy trì độ ẩm dưới nắng.',
      'Hyaluronic Acid & Panthenol (B5): Giữ da mềm mịn suốt ngày dài.',
      'Hệ màng lọc UV phổ rộng SPF 50+ PA++++ (minh họa).',
      'Dầu thực vật nhẹ thoáng.'
    ],
    benefits: [
      'Không làm khô căng hay đọng rãnh vùng khóe miệng.',
      'Thích hợp làm lớp lót ẩm trước trang điểm.',
      'Mùi hương thảo mộc dịu nhẹ.'
    ],
    usageInstructions: [
      'Sử dụng mỗi sáng trước khi ra ngoài 15–20 phút.',
      'Tán đều khắp mặt, cổ và vùng da tiếp xúc ánh nắng.',
      'Tẩy trang kỹ vào cuối ngày.'
    ]
  },
  {
    id: 'lumi-27',
    slug: 'kem-chong-nang-da-hon-hop-spf50',
    sku: 'LM-SUN-27',
    name: 'Kem chống nắng Da hỗn hợp SPF 50+ PA++++',
    englishName: 'Daily UV Sunscreen — Balancing',
    categoryId: 'kem-chong-nang',
    categoryName: 'Kem chống nắng',
    lineId: 'soothe',
    variantLabel: 'Da hỗn hợp · Cân bằng',
    badgeClass: 'pill--soothe',
    image: 'LUMI_27_San_Pham/27_KemChongNang_DaHonHop.png',
    price: 270000,
    originalPrice: null,
    volume: '50 ml',
    inStock: true,
    stockCount: 38,
    rating: 4.9,
    reviewCount: 84,
    isBestSeller: false,
    isFeatured: false,
    isNew: true,
    shortDesc: 'Cân bằng ẩm — ráo hài hòa, bảo vệ dịu nhẹ cho làn da hỗn hợp.',
    description: 'Phiên bản chống nắng cân bằng dành cho nền da hỗn hợp muốn một lớp finish tự nhiên không quá lì cũng không bóng dầu. Chiết xuất Nấm sữa chàm kết hợp rau má hỗ trợ làm dịu êm ái suốt cả ngày.',
    mainIngredients: [
      'Chiết xuất Nấm sữa chàm (Milkcap Blue Mushroom): Cấp ẩm cân bằng nhẹ.',
      'Chiết xuất Rau má & Hoa sen: Hỗ trợ làm dịu da.',
      'Hệ màng lọc UV phổ rộng SPF 50+ PA++++ (minh họa).',
      'Glycerin thực vật.'
    ],
    benefits: [
      'Cảm giác nhẹ tênh, tệp màu da tự nhiên.',
      'Hài hòa trên cả vùng má khô lẫn vùng chữ T.',
      'Dễ dàng thoa lại trong ngày.'
    ],
    usageInstructions: [
      'Lấy lượng vừa đủ thoa đều khắp khuôn mặt và cổ mỗi sáng.',
      'Vỗ nhẹ để lớp chống nắng ổn định trên da.',
      'Thoa lại khi hoạt động ngoài trời lâu hoặc sau khi ra mồ hôi nhiều.'
    ]
  }
];
