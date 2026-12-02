# Shelfie Club – bộ logo

## Màu thương hiệu

| Tên | Mã | Dùng cho |
|---|---|---|
| Plum (mận) | #7a2e4a | Màu chính: nền icon, chữ "Club", nút bấm |
| Plum light | #9c3f63 | Hover, điểm nhấn phụ |
| Gold (vàng) | #c8a24a | Kệ, ngọn lửa, chữ "Club" trên nền tối |
| Cream (kem) | #faf6f1 | Nền sáng, hình sản phẩm trong icon |
| Ink (mực) | #241d1a | Chữ "Shelfie", nền tối |

Chữ: **Playfair Display 700** (tên thương hiệu), **Be Vietnam Pro 600** (dòng mô tả).
Cả hai là Google Fonts, giấy phép OFL, đã nhúng sẵn trong file SVG nên mở ở đâu cũng đúng font.

## Ý nghĩa icon

Ba sản phẩm trên một chiếc kệ: lọ nước hoa, hũ kem, nến thơm – đúng 3 chuyên mục của site
(Fragrance, Beauty, Home scents). Kệ và ngọn lửa màu vàng là điểm nhấn.
"Shelfie" = shelf + selfie: khoe kệ mỹ phẩm của mình.

## File nào dùng ở đâu

| Việc | File |
|---|---|
| Header website, tài liệu, chữ ký email | `svg/logo-primary.svg` / `png/logo-primary.png` |
| Nền tối (footer, video) | `logo-primary-dark`, `logo-stacked-dark` |
| Nền mận (banner, bao bì) | `logo-primary-on-plum`, `logo-stacked-on-plum` |
| Ảnh đại diện Facebook, Instagram, TikTok, YouTube | `png/social-avatar-1024.png` |
| Ảnh bìa / ảnh chia sẻ link (OG image) | `png/social-cover-1200x630.png` (bản nét: 2400x1260) |
| Favicon trình duyệt | `svg/favicon.svg`, `png/favicon-32.png`, `favicon-192.png`, `favicon-512.png` |
| Icon khi lưu web lên màn hình iPhone | `png/apple-touch-icon-180.png` |
| In 1 màu, dập nổi, khắc laser | `logo-icon-mono-plum`, `logo-primary-mono-plum`, `logo-primary-mono-white` |
| Watermark ảnh review | `logo-icon-mono-white` (đặt opacity 60–70%) |

## Quy tắc dùng

- Khoảng trống quanh logo tối thiểu bằng chiều cao chữ "S".
- Không đổi màu, không kéo giãn, không thêm bóng đổ hay viền.
- Kích thước nhỏ nhất của logo ngang: 120 px chiều rộng (dòng mô tả bỏ đi nếu dưới 160 px); dưới 48 px dùng `favicon.svg`.
- Trên nền ảnh phức tạp dùng bản 1 màu trắng.

## Sửa lại

Toàn bộ logo sinh từ `make-logos.js` (chạy `node make-logos.js 537.4 2662.1`), muốn đổi màu hay dòng mô tả thì sửa trong file đó rồi chạy lại; xuất PNG bằng `export-server.js` + `export.html`.
