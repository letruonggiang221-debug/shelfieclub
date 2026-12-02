# Shelfie Club – shelfieclub.store

Trang review mỹ phẩm, nước hoa và sáp thơm. Site tĩnh, sinh bằng Node, chạy trên GitHub Pages.

## Cấu trúc

- `src/data.js` – toàn bộ nội dung: thông tin site, chuyên mục và các bài review (tiêu đề, điểm, ưu nhược điểm, ảnh, video YouTube...).
- `src/build.js` – script sinh HTML, CSS, JS, sitemap vào thư mục `dist/`.
- `assets/img/` – ảnh dùng trong bài (ảnh minh hoạ từ Unsplash, giấy phép Unsplash).
- `.github/workflows/deploy.yml` – mỗi lần push lên `main`, GitHub tự build và đưa lên Pages.

## Thêm hoặc sửa bài review

1. Mở `src/data.js` trên GitHub (nút bút chì) hoặc trên máy.
2. Thêm một object mới vào mảng `reviews` theo mẫu các bài có sẵn:
   - `slug`: đường dẫn bài, chữ thường, nối bằng dấu gạch ngang.
   - `category`: `my-pham`, `nuoc-hoa` hoặc `sap-thom`.
   - `rating`: 0–5, được chấm nửa điểm (4.5).
   - `hero`, `gallery`: tên file ảnh trong `assets/img/`.
   - `videos`: ID video YouTube (phần sau `v=` trong link).
3. Commit. Sau 1–2 phút site tự cập nhật.

## Thêm ảnh hoặc video của riêng bạn

- Ảnh: tải lên thư mục `assets/img/` (nén dưới 300 KB mỗi ảnh để trang tải nhanh), rồi ghi tên file vào bài.
- Video tự quay: đăng lên YouTube (có thể để "không công khai"), lấy ID video và thêm vào mảng `videos`.

## Chạy thử trên máy

```
node src/build.js
```

Kết quả nằm trong `dist/`. Mở `dist/index.html` bằng một server tĩnh bất kỳ (ví dụ `npx serve dist`).

## Tên miền

File `CNAME` được sinh tự động với giá trị `shelfieclub.store`. DNS trỏ về GitHub Pages:

- A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME `www` → `letruonggiang221-debug.github.io`
