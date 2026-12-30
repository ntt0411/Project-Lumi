# LUMI CONCEPT VN — E-Commerce Website (`LumiconceptVN`)

Website thương mại điện tử mẫu hoàn chỉnh cho thương hiệu mỹ phẩm thiên nhiên Việt Nam **LUMI CONCEPT VN** (*Green Cosmetics*), sử dụng trực tiếp **logo chính thức** và **27 ảnh sản phẩm** từ thư mục `LUMI_27_San_Pham/`.

## Cách mở website ngay

- **Cách 1 (Đơn giản nhất):** Nhấn đúp trực tiếp vào tệp [`index.html`](index.html) để mở bằng trình duyệt (Chrome, Edge, Safari, Firefox).
- **Cách 2 (Local server):** Nếu bạn có VS Code Live Server hoặc Python, chạy `python -m http.server 8000` tại thư mục dự án và truy cập `http://localhost:8000`.

## Nhận diện thương hiệu (Design System)

Bảng màu và typography được lấy cảm hứng trực tiếp từ sắc xanh của **Nấm sữa chàm (*Lactarius indigo*)** trên logo và bao bì **LUMI CONCEPT VN**, theo phong cách **High-Tech Derm-Lab**:

| Vai trò | Màu sắc | Mã Hex |
| --- | --- | --- |
| Màu chủ đạo (trích trực tiếp từ *Lactarius indigo*) | Deep Indigo Mushroom | `#124285` |
| Sắc đậm (Footer / Rãnh nấm) | Deep Gill Indigo | `#082654` |
| Sắc trung & điểm nhấn | Mid Gill Cobalt | `#205EA3` / `#4C7CC4` |
| Sắc sương sáng | Milky Stem Mist | `#A2B9DB` / `#E9EFF7` |
| Điểm nhấn phụ từ logo | Olive Green & Warm Gold | `#5B6D24` & `#C6A14C` |

- **Typography:** **`Playfair Display`** cho toàn bộ tiêu đề chính và phụ mục (`h1–h5`, `.section-title`, `.eyebrow`, `.footer-heading`, tên danh mục/sản phẩm); **`Be Vietnam Pro`** cho văn bản nhỏ, nội dung, giá bán, nút bấm và giao diện UI.

## Cấu trúc dự án

```text
Lumi/
├── index.html                  # Khung ứng dụng chính & modals/drawers
├── css/
│   ├── tokens.css              # Design tokens (màu, chữ, spacing, shadows)
│   ├── main.css                # Layout, header, footer, cards, modals, responsive
│   └── pages.css               # Hero, danh mục, catalog, PDP, giỏ hàng, thanh toán
├── js/
│   ├── data/
│   │   ├── products.js         # 9 danh mục & toàn bộ 27 sản phẩm Nấm sữa chàm
│   │   └── content.js          # Câu chuyện thương hiệu, nguyên liệu, reviews, blog, chính sách
│   ├── store.js                # State & localStorage (giỏ hàng, yêu thích, mã demo, bản nháp)
│   ├── components.js           # Header, Footer, Product Card, Cart Drawer, Search, Account
│   ├── pages.js                # Toàn bộ trang Home, Catalog, PDP, About, Ingredients, Blog, Contact, Cart, Checkout
│   └── app.js                  # Hash router, event delegation, validation & scroll reveal
├── assets/images/              # Ảnh editorial hero, brand story & nguyên liệu
└── LUMI_27_San_Pham/           # Logo chính thức + 27 ảnh sản phẩm gốc
```

## Các trang & tính năng đã hoàn thiện

1. **Trang chủ (`#/`):** Hero Banner thương hiệu **LUMI CONCEPT VN** kèm sân khấu trưng bày logo chính thức và 3 sản phẩm thật (*Serum Cấp ẩm, Toner Cấp ẩm, Xịt khoáng Cấp ẩm*), Thanh giá trị, 9 danh mục sản phẩm thật, Bộ chọn nhanh theo nền da, Sản phẩm bán chạy, Câu chuyện thương hiệu, Thành phần thiên nhiên (Nấm sữa chàm & thảo mộc Việt), Đánh giá khách hàng, Blog & Đăng ký bản tin có validation.
2. **Danh sách sản phẩm (`#/san-pham`):** Toàn bộ **27 sản phẩm**, lọc theo danh mục / loại da / khoảng giá / bán chạy / giảm giá, tìm kiếm trực tiếp, sắp xếp 6 tiêu chí, drawer lọc trên mobile.
3. **Chi tiết sản phẩm (`#/san-pham/:slug`):** Gallery chuyển đổi phiên bản cùng dòng, số lượng, Thêm vào giỏ / Mua ngay / Yêu thích, tabs Thành phần – Công dụng – Hướng dẫn sử dụng, Sản phẩm liên quan.
4. **Câu chuyện thương hiệu (`#/cau-chuyen`):** Nguồn cảm hứng, triết lý Green Cosmetics, 4 cam kết minh bạch.
5. **Thành phần thiên nhiên (`#/thanh-phan`):** Nấm sữa chàm, Rau má, Trà xanh, Cúc la mã, Chiết xuất gạo, Hoa sen.
6. **Blog (`#/blog`):** Bài viết mở đọc trực tiếp trong modal.
7. **Liên hệ (`#/lien-he`):** Thông tin thương hiệu LumiconceptVN & form liên hệ có validation.
8. **Giỏ hàng & Xem trước thanh toán (`#/gio-hang`, `#/thanh-toan`):** Slide-over Cart Drawer + trang giỏ hàng chi tiết, tự động tính tạm tính/giảm giá/phí ship, mã demo `LUMI10` (giảm 10%) và `GREEN15` (giảm 15% đơn từ 600.000₫), lưu `localStorage`.

> **Lưu ý minh bạch:** Tên sản phẩm, công thức, giá bán và đánh giá mang tính minh họa (dễ dàng chỉnh sửa tại `js/data/products.js`). Phần thanh toán là **bản xem trước Frontend** lưu bản nháp cục bộ — không thực hiện giao dịch hay trừ tiền thật khi chưa tích hợp cổng thanh toán/backend.
