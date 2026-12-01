---
title: "Chuẩn bị mã nguồn, công cụ và phiên AWS"
date: 2026-12-01T00:00:00+07:00
weight: 1
chapter: false
pre: " <b> 5.4.1. </b> "
---

### 1. Tạo thư mục làm việc và lấy mã nguồn

Hướng dẫn này dùng đúng kho mã nguồn dự án [Match-JD-CV](https://github.com/HauTrungThanh/Match-JD-CV), nhánh `main`, commit `d350ca3a4cb40bd83214fe92adc490ac27f6a663`.

- **Thư mục cha:** `D:\FCJ`
- **Đường dẫn repo sau khi clone:** `D:\FCJ\Match-JD-CV`

Mở PowerShell. Tạo thư mục cha, chuyển vào đó, rồi sao chép mã nguồn dự án về máy:

```powershell
New-Item -ItemType Directory -Path 'D:\FCJ' -Force
Set-Location 'D:\FCJ'
git clone https://github.com/HauTrungThanh/Match-JD-CV.git
Set-Location 'D:\FCJ\Match-JD-CV'
git switch --detach d350ca3a4cb40bd83214fe92adc490ac27f6a663
git status --short
git rev-parse HEAD
```

`git clone` tạo thư mục `D:\FCJ\Match-JD-CV`. Nếu thư mục này đã tồn tại, không sao chép đè; mở thư mục hiện có và kiểm tra `git status --short`. Kết quả `git rev-parse HEAD` phải khớp commit ở trên.

### 2. Ghi nhận phiên bản công cụ

Tại cùng cửa sổ PowerShell, chạy:

```powershell
git --version
node --version
npm.cmd --version
aws --version
sam --version
```

Yêu cầu dự án là Node.js `22.13.0` trở lên; npm đi kèm Node.js. AWS CLI cần phiên bản v2; SAM CLI cần cài riêng. Chỉ đánh dấu phiên bản hợp lệ sau khi đọc kết quả terminal, không thay bằng số mẫu. Nếu PowerShell không nhận lệnh `aws` hoặc `sam`, kiểm tra ứng dụng đã cài và cập nhật **Path** theo các bước: mở **Start** → tìm **Edit environment variables for your account** → chọn **Environment Variables** → trong **User variables** chọn **Path** → **Edit** → **New** → thêm đúng thư mục cài công cụ → xác nhận bằng **OK** trong từng cửa sổ. Mở cửa sổ PowerShell mới để kiểm tra lại. Không đoán đường dẫn cài đặt.

![Ảnh 5.4.1-A — revision mã nguồn và kết quả phiên bản công cụ](../../../../images/jd-match-cv/workshop/5-4-1-a-tool-versions-2026-12-01.svg)

**Ảnh 5.4.1-A — Mốc mã nguồn và phiên bản công cụ.** Các giá trị có khung viền được lấy từ output lệnh ngày 01/12/2026. Shell dùng để kiểm tra chưa nhận tên lệnh `aws` và `sam`, nên phiên bản được đọc trực tiếp từ file cài đặt. Đây là bản trình bày vector từ output thực tế, không phải ảnh chụp cửa sổ PowerShell. Nếu PowerShell của bạn không nhận hai lệnh này, cập nhật **Path** rồi mở cửa sổ mới trước khi tiếp tục.

### 3. Xác nhận AWS Console trước thao tác

1. Mở AWS Console cùng người lớn chịu trách nhiệm về tài khoản/chi phí hoặc người hướng dẫn được ủy quyền. Không chia sẻ mật khẩu hoặc mã MFA trong báo cáo.
2. Ở bộ chọn khu vực AWS góc trên bên phải, chọn **Asia Pacific (Singapore)**. Xác nhận mã khu vực là `ap-southeast-1`.
3. Tìm **CloudFormation**, mở **Stacks** và đối chiếu các stack hiện có. Ảnh hiện trạng ngày **29/11/2026** cho thấy `jd-match-cv-demo` ở `UPDATE_COMPLETE` và `jd-match-cv-artifacts` ở `CREATE_COMPLETE`; đây là hai stack đã có, không phải môi trường thực hành mới.

![Ảnh 5.4.1-B — khu vực Singapore và hai stack đã có, chụp 29/11/2026](../../../../images/jd-match-cv/workshop/5-4-1-b-stacks-landscape-annotated.png)

**Cách đọc ảnh:** (1) khu vực `Asia Pacific (Singapore)`; (2) tên và trạng thái stack ứng dụng; (3) tên và trạng thái stack chứa gói triển khai. Khung và số thứ tự là nét viền rỗng, không che nội dung.

### 4. Điều kiện dừng

Chỉ tiếp tục các trang sau khi đã xác nhận commit, công cụ, tài khoản, khu vực AWS, quyền triển khai và phạm vi thay đổi cùng người lớn chịu trách nhiệm về tài khoản/chi phí hoặc người hướng dẫn. Nếu cần cập nhật stack đang phục vụ website, dừng và đối chiếu change set theo trang 5.4.4; không tạo stack thực hành hoặc thay đổi môi trường đang chạy theo suy đoán. Trang này không đăng nhập, không tạo tài nguyên và không thay đổi AWS.

### Tài liệu tham khảo

- [Kho mã nguồn dự án Match-JD-CV](https://github.com/HauTrungThanh/Match-JD-CV/tree/d350ca3a4cb40bd83214fe92adc490ac27f6a663)
- [AWS CLI — CloudJourney](https://000011.awsfcaj.com/vi/)
- [Cài AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)
- [Cài AWS SAM CLI](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/install-sam-cli.html)
- [Đăng nhập AWS CLI bằng phiên tạm thời](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sign-in.html)
