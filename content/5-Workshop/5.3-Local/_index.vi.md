---
title: "Triển khai local"
date: 2026-12-01T00:00:00+07:00
weight: 3
chapter: false
pre: " <b> 5.3. </b> "
---

### 1. Chuẩn bị source và chạy kiểm tra

Phần này dùng repo dự án độc lập [Match-JD-CV](https://github.com/HauTrungThanh/Match-JD-CV), revision `d350ca3a4cb40bd83214fe92adc490ac27f6a663`. Chạy trong PowerShell tại thư mục cha:

```powershell
git clone https://github.com/HauTrungThanh/Match-JD-CV.git Match-JD-CV
Set-Location Match-JD-CV
git switch --detach d350ca3a4cb40bd83214fe92adc490ac27f6a663
node --version
npm.cmd ci --ignore-scripts
npm.cmd run check
npm.cmd run demo
```

Mở [http://127.0.0.1:4175/](http://127.0.0.1:4175/). Lệnh `check` chạy lint, type check, tests và build tại revision vừa checkout. Ghi lại đúng kết quả thực tế; không dùng số test của revision khác. Demo tạo dữ liệu và tài khoản giả trên máy nhận, lưu trong `.local/`; không dùng CV thật hoặc dữ liệu người khác. Không cần AWS credentials để chạy mục này.

### 2. Kiểm tra luồng ứng dụng

1. **Khách:** tìm việc, lọc theo địa điểm/kinh nghiệm và mở chi tiết công ty. Kiểm tra payload công khai không lộ rubric hoặc dữ liệu ứng viên.
2. **Ứng viên giả:** xem hồ sơ, mở thư viện CV riêng, chọn PDF giả và nộp vào JD. Ghi application ID thử nghiệm; không đưa ID, email hay nội dung hồ sơ thật vào ảnh báo cáo.
3. **HR local:** mở đúng công ty, tin tuyển dụng và hồ sơ ứng tuyển; xác nhận màn hình chỉ hiển thị dữ liệu thuộc phạm vi tài khoản. Thử chuyển trạng thái theo quy trình và kiểm tra lịch sử sau khi tải lại trang.
4. **Đối chiếu:** xác nhận dữ liệu local nằm trong `.local/`, khác với AWS DynamoDB/S3; không giả định hai môi trường tự đồng bộ.

### 3. Thu ảnh minh chứng

Chụp cửa sổ ứng dụng ngang tại độ phân giải gốc. Cắt sát vùng chức năng đang giải thích, giữ tiêu đề và ngữ cảnh đủ nhận biết. Dùng khung viền rỗng và số thứ tự để nhấn mạnh lần lượt tên vai trò, thao tác và kết quả; không dùng hình chữ nhật tô kín. Chỉ dùng tài khoản và CV giả.

### Tài liệu tham khảo

- [README của Match-JD-CV tại revision được hướng dẫn](https://github.com/HauTrungThanh/Match-JD-CV/blob/d350ca3a4cb40bd83214fe92adc490ac27f6a663/README.md)
- [Repo dự án Match-JD-CV](https://github.com/HauTrungThanh/Match-JD-CV/tree/d350ca3a4cb40bd83214fe92adc490ac27f6a663)
