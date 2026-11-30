---
title: "Nhật ký tuần 8"
date: 2026-11-30T00:00:00+07:00
weight: 8
chapter: false
pre: " <b> 1.8. </b> "
---

**Khoảng thời gian:** 09/11/2026–15/11/2026

**Chuyên đề:** Quy trình HR, nhiều thành viên và giao tiếp ứng tuyển

### Mục tiêu trong tuần

Hoàn thiện quy trình xử lý đơn sau khi có CV và kết quả đối chiếu. Dành hai buổi cho trạng thái một chiều và đồng bộ, hai buổi cho quyền theo công ty.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Thiết kế thanh trạng thái có các mốc thẳng hàng; hỗ trợ chuyển bước bằng một lần bấm và chặn chuyển lùi ở backend. | 09/11/2026 | 09/11/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 3 | Đồng bộ trạng thái giữa HR và ứng viên; kiểm tra cạnh tranh cập nhật và khả năng mở JD, hồ sơ chỉ xem, CV đúng đơn. | 10/11/2026 | 10/11/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 4 | Tách thông tin cá nhân HR với hồ sơ công ty; xử lý nhiều HR trong cùng công ty, lời mời và quyền truy cập dữ liệu. | 11/11/2026 | 11/11/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |
| Thứ 5 | Rà quyền HR theo công ty và theo đơn; thêm bộ lọc vị trí cho tài khoản demo nhưng giữ truy vấn tài khoản thật đúng phạm vi. | 12/11/2026 | 12/11/2026 | [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) |
| Thứ 6 | Sắp xếp đoạn chat theo bên gửi và khoảng cách; đưa thông báo tuyển dụng lên trên, rà thư viện CV và chế độ sáng/tối. | 13/11/2026 | 13/11/2026 | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Luồng HR xử lý đơn một chiều và phần theo dõi tương ứng của ứng viên.
- Ma trận quyền nhiều HR, thông tin công ty tách biệt, bộ lọc demo và checklist rà giao diện.

**Đối chiếu ngày 30/11/2026:** Các luồng nghiệp vụ có trong source đối chiếu. Hồ sơ và sáng/tối ở bản local mới hơn bản AWS được W62 ghi nhận; không coi mọi thay đổi giao diện đã lên cloud.

[Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) · [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt) · [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)

### Tài liệu tham khảo

- [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md)
- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [R55 regression results](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/verification/2026-11-30-r55-check.txt)
- [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
