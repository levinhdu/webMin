# Website Mừng Thôi Nôi Bé Uyên Linh (Min) 🎂

Trang web tĩnh dễ thương mừng thôi nôi bé **Uyên Linh** (tên ở nhà: **Min**), tối ưu nhẹ nhàng để triển khai trực tiếp trên **GitHub Pages**.

## Thông Tin Buổi Tiệc
- **Bé:** Uyên Linh (tên ở nhà: **Min**)
- **Ngày dương lịch:** Thứ Bảy, ngày 05 tháng 12 năm 2026
- **Ngày âm lịch:** Nhằm ngày 27 tháng 10 năm Bính Ngọ
- **Thời gian:** `10h30` (`index.html`) và `16h30` (`16h30.html`) — cả 2 link dùng chung sổ lời chúc Excel Online
- **Địa điểm:** Đã gắn sẵn bản đồ & link Google Maps (`https://maps.app.goo.gl/2e5DtMiEHSDt7Dyp9`, tọa độ `15.441676, 108.597923`)

## Cấu Trúc Thư Mục
- `index.html` — Trang mời tiệc lúc **10h30** (gồm thiệp mời, bản đồ chỉ đường, đồng hồ đếm ngược, album ảnh, lưu lịch `.ics` và sổ lời chúc)
- `16h30.html` — Trang mời tiệc lúc **16h30** (dùng chung toàn bộ ảnh, giao diện và sổ lời chúc Excel Online với `index.html`)
- `styles.css` — Giao diện pastel ấm áp, hỗ trợ responsive trên điện thoại & máy tính
- `script.js` — Đếm ngược, bộ lọc & lightbox album ảnh, tải lịch `.ics`, đồng bộ lời chúc Excel Online (Google Sheets), xuất `.csv` và hiệu ứng pháo hoa
- `google-apps-script.gs` — Mã nguồn Google Apps Script để nhận và lưu lời chúc trực tiếp vào Google Sheets (Excel Online)
- `assets/photos/` — 11 bức ảnh của bé Min đã được xoay đúng chiều và nén tối ưu cho web
- `.nojekyll` — Giúp GitHub Pages phục vụ file tĩnh nhanh và ổn định

## Hướng Dẫn Nối Sổ Lời Chúc Vào Excel Online (Google Sheets)
1. Tạo một bảng tính mới tại [Google Sheets](https://sheets.google.com) (ví dụ đặt tên: `Loi Chuc Thoi Noi Be Min`).
2. Trên thanh menu Google Sheets, chọn **Tiện ích mở rộng (Extensions) → Apps Script**.
3. Xóa code mặc định trong `Code.gs`, copy toàn bộ nội dung file `google-apps-script.gs` trong thư mục này dán vào rồi bấm **Lưu (Ctrl+S)**.
4. Chọn **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)** → chọn loại **Ứng dụng web (Web app)**:
   - **Thực thi với tư cách (Execute as):** `Tôi (Me)`
   - **Ai có quyền truy cập (Who has access):** `Bất kỳ ai (Anyone)`
   - Bấm **Triển khai (Deploy)** và cấp quyền cho script, sau đó copy đường dẫn **Web app URL** (`https://script.google.com/macros/s/.../exec`).
5. Mở file `script.js`, dán URL vừa copy vào biến `WISHES_SHEET_API_URL`:
   ```js
   const WISHES_SHEET_API_URL = 'https://script.google.com/macros/s/.../exec';
   ```
   - Từ giờ, mọi lời chúc khách gửi trên web sẽ tự động ghi thành từng dòng vào Google Sheets theo thời gian thực và hiển thị đồng bộ cho mọi người.
   - Bạn có thể tải file Excel từ Google Sheets (**Tệp → Tải xuống → Microsoft Excel (.xlsx)**) hoặc nhấn nút **Tải Excel (.csv)** ngay trên bảng lời chúc của website.

## Hướng Dẫn Deploy Lên GitHub Pages
1. Tạo một repository mới trên GitHub (ví dụ: `thoi-noi-be-min`).
2. Đẩy toàn bộ các file (`index.html`, `16h30.html`, `styles.css`, `script.js`, `.nojekyll`, `README.md`, `google-apps-script.gs` và thư mục `assets/`) lên nhánh `main`:
   ```bash
   git init
   git add index.html 16h30.html styles.css script.js .nojekyll README.md google-apps-script.gs assets
   git commit -m "Thiệp mời thôi nôi bé Uyên Linh (Min)"
   git branch -M main
   git remote add origin https://github.com/<ten-tai-khoan>/<ten-repo>.git
   git push -u origin main
   ```
   *(Lưu ý: không cần push các file ảnh gốc `HAT_*.JPG` nặng ngoài thư mục gốc vì trang web sử dụng ảnh đã tối ưu trong `assets/photos/`).*
3. Trên GitHub, vào **Settings → Pages** (lưu ý repo cần để chế độ **Public** nếu dùng GitHub Free).
4. Ở mục **Build and deployment → Source**, chọn **Deploy from a branch**.
5. Chọn nhánh **`main`** và thư mục **`/ (root)`**, sau đó nhấn **Save**.
6. Đợi khoảng 1–2 phút, bạn sẽ có **2 link dùng chung sổ lời chúc** để gửi cho 2 khung giờ khách mời:
   - **Tiệc 10h30:** `https://<ten-tai-khoan>.github.io/<ten-repo>/`
   - **Tiệc 16h30:** `https://<ten-tai-khoan>.github.io/<ten-repo>/16h30.html`
