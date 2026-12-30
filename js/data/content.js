/* ==========================================================================
   LUMI CONCEPT VN — Brand Storytelling, Ingredients, Reviews, Blog & Policies
   Domain: LumiconceptVN
   Note: Sample editorial & review content for frontend showcase.
   ========================================================================== */

window.LUMI_DATA = window.LUMI_DATA || {};

window.LUMI_DATA.BRAND = {
  name: 'LUMI CONCEPT VN',
  slogan: 'Green Cosmetics',
  domain: 'LumiconceptVN',
  domainUrl: 'LumiconceptVN',
  email: 'hello@LumiconceptVN',
  phone: '1900 6868 (Minh họa)',
  address: 'Quận 1, TP. Hồ Chí Minh, Việt Nam',
  hours: 'Thứ 2 – Chủ nhật: 08:30 – 20:30',
  logo: 'assets/images/lumi-logo-transparent.png'
};

window.LUMI_DATA.INGREDIENTS = [
  {
    id: 'nam-sua-cham',
    name: 'Nấm sữa chàm',
    latin: 'Lactarius indigo · Milkcap Blue Mushroom',
    origin: 'Biểu tượng cốt lõi LUMI',
    image: 'assets/images/ingredient-mushroom.jpg',
    shortDesc: 'Nguồn cảm hứng xanh lam độc đáo hiện diện xuyên suốt 27 sản phẩm LUMI CONCEPT VN.',
    benefits: 'Hỗ trợ cấp ẩm dịu nhẹ, nâng niu cảm giác mềm mại và mang đến dấu ấn thẩm mỹ thuần khiết cho từng công thức Green Cosmetics.',
    matchedLine: 'hydrate'
  },
  {
    id: 'rau-ma',
    name: 'Rau má',
    latin: 'Centella asiatica',
    origin: 'Thảo mộc Việt Nam',
    image: 'assets/images/ingredient-botanicals.jpg',
    shortDesc: 'Loài thực vật quen thuộc trong đời sống Việt, được yêu thích nhờ tính dịu lành.',
    benefits: 'Hỗ trợ làm dịu làn da nhạy cảm, giảm cảm giác khô căng sau khi tiếp xúc nắng gió đô thị.',
    matchedLine: 'soothe'
  },
  {
    id: 'tra-xanh',
    name: 'Trà xanh',
    latin: 'Camellia sinensis',
    origin: 'Vùng chè Thái Nguyên',
    image: 'assets/images/ingredient-botanicals.jpg',
    shortDesc: 'Những búp trà xanh tươi mang đến cảm giác thanh khiết và ráo thoáng dễ chịu.',
    benefits: 'Phù hợp cho dòng da dầu & kiềm dầu, hỗ trợ làm sạch nhẹ và hạn chế cảm giác bóng nhờn.',
    matchedLine: 'oil'
  },
  {
    id: 'cuc-la-ma',
    name: 'Cúc la mã',
    latin: 'Matricaria chamomilla',
    origin: 'Cảm hứng thảo mộc',
    image: 'assets/images/brand-story.jpg',
    shortDesc: 'Sắc hoa nhỏ thanh nhã thường xuất hiện trong các công thức làm dịu êm ái.',
    benefits: 'Góp phần mang lại trải nghiệm thư giãn và giảm cảm giác khó chịu trên làn da mỏng manh.',
    matchedLine: 'soothe'
  },
  {
    id: 'nuoc-gao',
    name: 'Chiết xuất gạo',
    latin: 'Oryza sativa',
    origin: 'Nông sản đồng bằng',
    image: 'assets/images/ingredient-botanicals.jpg',
    shortDesc: 'Gợi nhắc bí quyết chăm sóc da mộc mạc từ nước vo gạo của phụ nữ Việt qua nhiều thế hệ.',
    benefits: 'Hỗ trợ làm mềm bề mặt da, tạo cảm giác ẩm mịn tự nhiên cho dòng sản phẩm da khô.',
    matchedLine: 'hydrate'
  },
  {
    id: 'hoa-sen',
    name: 'Hoa sen',
    latin: 'Nelumbo nucifera',
    origin: 'Biểu tượng thuần Việt',
    image: 'assets/images/ingredient-botanicals.jpg',
    shortDesc: 'Nét thanh tao gắn liền với vẻ đẹp truyền thống và tinh thần cân bằng.',
    benefits: 'Phù hợp cho dòng da hỗn hợp và mặt nạ thanh lọc, mang lại cảm giác nhẹ thoáng rạng ngời.',
    matchedLine: 'repair'
  }
];

window.LUMI_DATA.REVIEWS = [
  {
    id: 'rev-1',
    author: 'Minh Anh N.',
    city: 'TP. Hồ Chí Minh',
    skinType: 'Da dầu',
    rating: 5,
    productId: 'lumi-01',
    productName: 'Nước tẩy trang Da dầu — Nấm sữa chàm',
    productImage: 'LUMI_27_San_Pham/01_NuocTayTrang_DaDau.png',
    quote: 'Mình thích cảm giác dịu nhẹ, lau xong mặt thoáng sạch mà không bị khô căng. Thiết kế chai xanh lam nhìn trên bàn trang điểm rất thanh lịch.'
  },
  {
    id: 'rev-2',
    author: 'Thu Hà T.',
    city: 'Hà Nội',
    skinType: 'Da khô',
    rating: 5,
    productId: 'lumi-13',
    productName: 'Serum Cấp ẩm — Nấm sữa chàm',
    productImage: 'LUMI_27_San_Pham/13_Serum_CapAm.png',
    quote: 'Mùa hanh khô mình dùng Serum Cấp ẩm kết hợp Toner cùng dòng thấy bề mặt da mềm mượt hơn hẳn, thấm nhanh và không hề bị dính rít.'
  },
  {
    id: 'rev-3',
    author: 'Lan Phương Đ.',
    city: 'Đà Nẵng',
    skinType: 'Da hỗn hợp',
    rating: 5,
    productId: 'lumi-25',
    productName: 'Kem chống nắng Da dầu SPF 50+ PA++++',
    productImage: 'LUMI_27_San_Pham/25_KemChongNang_DaDau.png',
    quote: 'Chất kem chống nắng tán rất nhanh, lớp finish tự nhiên dễ chịu dưới thời tiết nắng ẩm. Tuýp nắp vàng cầm chắc tay và tinh tế.'
  }
];

window.LUMI_DATA.ARTICLES = [
  {
    id: 'art-1',
    category: 'Câu chuyện nguyên liệu',
    date: '15 Tháng 12, 2026',
    readTime: '4 phút đọc',
    title: 'Nấm sữa chàm — Nguồn cảm hứng xanh lam đằng sau LUMI CONCEPT VN',
    image: 'assets/images/ingredient-mushroom.jpg',
    excerpt: 'Khám phá lý do loài nấm mang sắc chàm xanh quý phái trở thành biểu tượng thị giác và tinh thần Green Cosmetics của thương hiệu.',
    content: [
      'Khi bắt đầu phác thảo diện mạo cho LUMI CONCEPT VN, chúng tôi tìm kiếm một biểu tượng vừa gợi lên chiều sâu sang trọng của màu xanh hải quân, vừa giữ trọn hơi thở thuần khiết của thiên nhiên.',
      'Hình ảnh Nấm sữa chàm (Milkcap Blue Mushroom) với những đường vân xanh lam tinh tế đã mở ra cảm hứng trọn vẹn cho logo, bao bì và toàn bộ 27 sản phẩm trong bộ sưu tập chăm sóc da 9 bước.',
      'Thay vì chạy theo thiết kế sặc sỡ, LUMI giữ tinh thần tối giản: phân biệt rõ từng nền da bằng sắc xanh lá (Kiềm dầu), xanh dương (Cấp ẩm), tím dịu (Nhạy cảm / Làm dịu) và vàng ấm (Phục hồi) để việc lựa chọn trở nên trực quan hơn bao giờ hết.',
      'Lưu ý: Các mô tả thành phần và công thức trên website mẫu này mang tính minh họa và định hướng ý tưởng thương hiệu.'
    ]
  },
  {
    id: 'art-2',
    category: 'Chu trình dưỡng da',
    date: '08 Tháng 12, 2026',
    readTime: '5 phút đọc',
    title: 'Gợi ý chu trình 5 bước tối giản theo khí hậu nhiệt đới Việt Nam',
    image: 'assets/images/brand-story.jpg',
    excerpt: 'Không cần quá nhiều tầng dưỡng cầu kỳ — chỉ cần chọn đúng kết cấu phù hợp da dầu, da khô hay da hỗn hợp.',
    content: [
      'Thời tiết nóng ẩm cùng khói bụi đô thị khiến làn da dễ vừa bí bách vừa thiếu ẩm. Triết lý của LUMI CONCEPT VN là quay về những bước chăm sóc căn bản nhưng tinh gọn và đồng bộ.',
      'Buổi sáng: Làm sạch dịu nhẹ với Sữa rửa mặt → Cân bằng cùng Toner → Tinh chất Serum mỏng nhẹ → Kem dưỡng khóa ẩm vừa đủ → Kem chống nắng SPF 50+ PA++++.',
      'Buổi tối: Làm sạch kỹ lớp chống nắng với Nước tẩy trang → Sữa rửa mặt → (Tẩy tế bào chết 1–2 lần/tuần hoặc Mặt nạ giấy thư giãn) → Toner → Serum → Kem dưỡng.',
      'Mẹo nhỏ: Luôn lắng nghe phản hồi của làn da theo mùa để điều chỉnh linh hoạt giữa các dòng Cấp ẩm, Kiềm dầu và Làm dịu.'
    ]
  },
  {
    id: 'art-3',
    category: 'Sống xanh',
    date: '01 Tháng 12, 2026',
    readTime: '3 phút đọc',
    title: 'Triết lý Green Cosmetics: Đẹp tối giản và trân trọng tài nguyên bản địa',
    image: 'assets/images/ingredient-botanicals.jpg',
    excerpt: 'Từ rau má, trà xanh đến nước gạo truyền thống — cách LUMI kết nối vẻ đẹp hiện đại với chất liệu thân thuộc của Việt Nam.',
    content: [
      'Green Cosmetics với LUMI không chỉ là một khẩu hiệu màu xanh trên nhãn chai, mà là sự tiết chế có chủ đích: thiết kế tối giản, bảng màu dịu mắt và định hướng ưu tiên nguyên liệu gần gũi.',
      'Những hình ảnh quen thuộc như lá rau má, búp trà xanh, hoa sen hay hạt gạo quê hương được chắt lọc lại dưới lăng kính thẩm mỹ hiện đại — sang trọng hơn, chỉn chu hơn nhưng vẫn rất gần gũi với người Việt.',
      'Mỗi bước nhỏ như sử dụng vừa đủ lượng sản phẩm, chọn chu trình tinh gọn thay vì mua sắm dư thừa cũng là cách chúng ta cùng nhau nuôi dưỡng một thói quen làm đẹp bền vững.'
    ]
  }
];

window.LUMI_DATA.POLICIES = {
  'mua-hang': {
    title: 'Chính sách mua hàng — LUMICONCEPTVN',
    sections: [
      {
        heading: '1. Đặt hàng',
        items: [
          'Trực tiếp tại lumiconceptvn.myharavan.com hoặc nhắn Fanpage, Zalo OA, Hotline.'
        ]
      },
      {
        heading: '2. Thanh toán',
        items: [
          'COD (khi nhận hàng), chuyển khoản ngân hàng hoặc ví điện tử tích hợp trên web.'
        ]
      },
      {
        heading: '3. Xác nhận & hủy đơn',
        items: [
          'Shop xác nhận trong 24 giờ; hỗ trợ đổi hoặc hủy miễn phí trước khi bàn giao vận chuyển.'
        ]
      },
      {
        heading: '4. Nhận & kiểm hàng',
        items: [
          'Đóng gói chống sốc cẩn thận; vui lòng quay video mở hộp liền mạch để được hỗ trợ 1 đổi 1 nếu vỡ hỏng, giao sai hoặc thiếu (theo chính sách đổi trả 7 ngày).'
        ]
      }
    ]
  },
  'van-chuyen': {
    title: 'Chính sách đổi trả — LUMICONCEPTVN',
    sections: [
      {
        heading: '1. Thời hạn',
        items: [
          'Trong vòng 7 ngày kể từ khi nhận hàng thành công (mở rộng 14 ngày cho trường hợp kích ứng da).'
        ]
      },
      {
        heading: '2. Các trường hợp áp dụng',
        items: [
          'Đổi mới / hoàn tiền miễn phí (shop chịu ship): Nứt vỡ, rò rỉ, hỏng vòi nhấn do vận chuyển; giao sai/thiếu sản phẩm; lỗi sản xuất hoặc cận hạn sử dụng.',
          'Đổi mẫu khác (khách chịu ship): Đặt nhầm sản phẩm, yêu cầu còn nguyên seal, chưa mở nắp và nguyên vẹn bao bì.',
          'Kích ứng da: Gửi ảnh tình trạng da và sản phẩm còn từ 70% dung tích trở lên để được hỗ trợ đổi dòng phù hợp hơn hoặc hoàn voucher/tiền.'
        ]
      },
      {
        heading: '3. Điều kiện & Ngoại lệ',
        items: [
          'Có video quay liền mạch lúc mở hộp để xử lý nhanh các lỗi vận chuyển, sai hoặc thiếu hàng.',
          'Không áp dụng cho sản phẩm đã mở nắp/bóc seal (trừ lỗi sản xuất hoặc kích ứng), hư hỏng do bảo quản sai cách, quà tặng và hàng xả kho đã báo rõ.'
        ]
      },
      {
        heading: '4. Quy trình 3 bước',
        ordered: true,
        items: [
          'Nhắn mã đơn + video/ảnh lỗi qua Fanpage, Zalo OA hoặc Hotline của LumiConceptVN.',
          'Shop xác nhận phương án xử lý trong vòng 24 giờ.',
          'Shipper thu hồi/giao đổi mới tận nơi, hoặc hoàn tiền trong 1–3 ngày làm việc sau khi shop nhận lại hàng.'
        ]
      }
    ],
    items: [
      'Miễn phí vận chuyển dự kiến cho đơn hàng từ 499.000₫ trở lên.',
      'Phí vận chuyển tiêu chuẩn minh họa: 30.000₫ cho đơn dưới 499.000₫.'
    ]
  },
  'bao-mat': {
    title: 'Chính sách bảo mật thông tin',
    items: [
      'Phiên bản hiện tại hoạt động hoàn toàn ở phía trình duyệt (frontend tĩnh), không gửi dữ liệu cá nhân của bạn lên máy chủ bên ngoài.',
      'Giỏ hàng, danh sách yêu thích, email đăng ký nhận tin và bản nháp đơn hàng demo chỉ được lưu cục bộ trong localStorage của thiết bị bạn đang sử dụng.',
      'Bạn có thể xóa dữ liệu trình duyệt bất cứ lúc nào để đặt lại trạng thái ban đầu.'
    ]
  }
};
