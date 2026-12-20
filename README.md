# chrismart — Merry Christmas (Giô-na-than)

Website thiệp Giáng sinh & album kỷ niệm 3D tĩnh (HTML/CSS/JS thuần, không cần build), sẵn sàng đẩy lên GitHub và triển khai lên Vercel.

## Cấu trúc thư mục
- `index.html` — 5 trang tương tác toàn màn hình (`Merry Christmas` → `Christmas Gifts for You` → `Message` → `Memories` → `Gallery 3D`).
- `style.css` — Giao diện Gradient Art, font `DynaPuff` (tiếng Anh) + `Baloo 2` / `Quicksand` (tiếng Việt đủ dấu), tuyết rơi, hiệu ứng xa gần và lightbox phóng to.
- `script.js` — Toàn bộ dữ liệu chữ & ảnh dễ chỉnh sửa (`QUARTERS`, `PHOTOS`, `WISHES`).
- `images/` — Ảnh nền, bông tuyết, 12 sticker, 4 ảnh quý (`q1.jpg`–`q4.jpg`) và 20 ảnh Gallery (`gallery/g01.jpg`–`g20.jpg`).
- `vercel.json` — Cấu hình deploy tĩnh cho Vercel.

## Cách chỉnh sửa nhanh
- **Thay ảnh #16 bị trùng:** Ghi đè file `images/gallery/g16.jpg` bằng ảnh đúng là xong.
- **Sửa lời chúc / chú thích:** Mở `script.js`, sửa mảng `QUARTERS`, `PHOTOS` hoặc `WISHES`.
- **Sửa thư ở Slide 3:** Mở `index.html`, tìm `<!-- Slide 3: Message -->`.

## Cách triển khai lên GitHub & Vercel
1. Giải nén và push toàn bộ file lên repository GitHub của bạn:
   ```bash
   git init
   git add .
   git commit -m "Update chrismart Christmas site"
   git branch -M main
   git remote add origin <URL-repo-cua-ban>
   git push -u origin main
   ```
2. Trên Vercel, kết nối repo (nếu đã kết nối sẵn thì Vercel tự deploy ngay khi push) — không cần cấu hình build command.
