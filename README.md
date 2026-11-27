# アンニエン（An Nhiên）— Landing page

![アンニエン — showcase](docs/showcase.jpg)

Xem trang: https://rk-hoangnh196.github.io/soyogi-an/

Landing page tiếng Nhật cho một cơ sở chăm sóc người cao tuổi (高齢者医療・シニアケア). Đây là **dự án concept**: tên thương hiệu, nội dung và hình ảnh đều mang tính minh hoạ (コンセプトデザインです。掲載内容・画像はイメージです。).

- Dựng bằng HTML/CSS/JS thuần, không cần build.
- Bố cục và cỡ chữ bám theo bản thiết kế Figma khổ desktop 1440px. Trên điện thoại, các phần được xếp lại thành một cột.
- Animation: khi tải trang, hero hiện dần theo thứ tự; các section bên dưới hiện lên một lần khi cuộn tới. Animation tắt khi người dùng bật chế độ giảm chuyển động (`prefers-reduced-motion`).
- Phông chữ: Zen Maru Gothic (phông tiếng Nhật bo tròn trên Google Fonts) — nội dung 500, tiêu đề và chữ nhấn 700, chọn để dễ đọc và ấm áp với người lớn tuổi.

## Các section

Hero → Cam kết chăm sóc → Về An Nhiên → Con số → Dịch vụ → Cơ sở vật chất → Môi trường sống → Một ngày (tab) → Quy trình 4 bước → Bảng giá → Lời nhắn gia đình và cảm nhận → FAQ (accordion) → Lời mời tư vấn → Form đăng ký tham quan / nhận tài liệu → Footer.

Các phần Hero, Cam kết, Về An Nhiên, Dịch vụ, Môi trường sống, Quy trình, Lời nhắn gia đình, FAQ và Lời mời tư vấn bám theo Figma. Các phần còn lại được thêm sau, theo cùng phong cách.

## Form đăng ký

Form kiểm tra dữ liệu ngay trên trình duyệt, nhưng chưa gửi đi đâu. Để nhận đăng ký thật, điền URL của một dịch vụ nhận form (ví dụ Formspree) vào thuộc tính `data-endpoint` của `<form id="register-form">` trong `index.html`.

## Hình ảnh

Ảnh trong hero, phần Môi trường sống và icon lấy từ file Figma. Ảnh ở phần Con số, Cơ sở vật chất và Một ngày lấy từ Unsplash (Unsplash License, dùng miễn phí), đã chỉnh màu cho ấm như ảnh gốc; tên tác giả ghi ở cuối trang.

## Cấu trúc

```
index.html
favicon.svg
assets/
  styles.css   giao diện và responsive
  main.js      animation hiện dần
  img/         ảnh minh hoạ
  icons/       icon SVG
```

## Chạy trên máy

```bash
python3 -m http.server 8000
```

Sau đó mở http://localhost:8000.
