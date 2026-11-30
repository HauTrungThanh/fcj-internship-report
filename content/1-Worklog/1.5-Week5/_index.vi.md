---
title: "Nhật ký tuần 5"
date: 2026-11-30T00:00:00+07:00
weight: 5
chapter: false
pre: " <b> 1.5. </b> "
---

**Khoảng thời gian:** 19/10/2026–25/10/2026

**Chuyên đề:** Tin tuyển dụng, công ty và bộ lọc

### Mục tiêu trong tuần

Xây luồng đăng tin và tra cứu trên cùng data contract. Tách thẻ tóm tắt với trang chi tiết, đồng thời dành một buổi riêng cho bộ lọc và một buổi cho kiểm tra dữ liệu công khai.

### Công việc hằng ngày

Ngày bắt đầu và kết thúc trong bảng là mốc phân bổ công việc của lịch trình 12 tuần; phần đối chiếu bên dưới ghi kết quả có nguồn riêng.

| Day | Task | Start Date | Completion Date | Reference Material |
|---|---|---|---|---|
| Thứ 2 | Làm form HR nhập vị trí, mô tả, yêu cầu, quyền lợi, địa điểm và giờ làm việc; bổ sung publishedAt và applicationDeadline. | 19/10/2026 | 19/10/2026 | [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) |
| Thứ 3 | Chuẩn bị dữ liệu demo nhiều công ty, nhiều vị trí và nhóm không yêu cầu kinh nghiệm; tách danh sách công ty khỏi trang giới thiệu chi tiết. | 20/10/2026 | 20/10/2026 | [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv) |
| Thứ 4 | Dựng Job Card gọn và trang chi tiết; giữ danh sách hai cột desktop, năm hàng mỗi trang và liên kết tới trang cuối. | 21/10/2026 | 21/10/2026 | [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) |
| Thứ 5 | Kết hợp tìm kiếm, bộ lọc vị trí/kinh nghiệm và phân trang; xử lý không có kết quả, nội dung dài và múi giờ Asia/Ho_Chi_Minh. | 22/10/2026 | 22/10/2026 | [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) |
| Thứ 6 | Rà public serializer của danh sách và chi tiết; không trả rubric, ownerId hoặc dữ liệu ứng viên; kiểm tra ngày đăng không đổi khi sửa JD. | 23/10/2026 | 23/10/2026 | [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs) |

### Đầu ra và kết quả đối chiếu

**Đầu ra cần đạt:**

- Luồng HR đăng tin, danh sách/chi tiết việc làm và danh sách/chi tiết công ty.
- Bộ lọc, phân trang và quy tắc ngày tháng dùng chung; checklist kiểm soát dữ liệu trả về cho khách.

**Đối chiếu ngày 30/11/2026:** Hợp đồng API và source hiện tại có các trường ngày và luồng công khai. W62 ghi nhận 16 kiểm tra công khai đạt ngày 30/11.

[Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md) · [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)

### Tài liệu tham khảo

- [Public job contract](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/API_DOCUMENTATION.md)
- [JD Match CV source](https://github.com/HauTrungThanh/JD-Match-Cv)
- [Application API](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/backend/api.mjs)
- [W62 AWS rollout](https://github.com/HauTrungThanh/JD-Match-Cv/blob/2390f6897a3f830c53497370ea0a9df41a280e0e/docs/AWS_ROLLOUT_2026-11-30.md)
