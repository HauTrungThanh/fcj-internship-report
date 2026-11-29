# Template preservation

Ngày30/11/2026. Baseline template: c49d6013b9339beee033cfb09bf97e6690180511.

Giữ Hugo/hugo-theme-learn/variant workshop, CSS/JS/fonts/sidebar/header/footer/logo/breadcrumb/table styling/navigation/language switcher/responsive logic và workflow gốc. Không áp dụng frontend-design để redesign.

Chỉ sửa Markdown EN/VI, metadata nội dung, thêm ảnh nội dung, author/baseURL. BaseURL công khai: https://hautrungthanh.github.io/fcj-internship-report/ .

Theme override relref chỉ nhận positional section path. Link dùng cơ chế gốc để giữ đúng ngôn ngữ/.RelPermalink. Ảnh draft dùng đường dẫn tương đối theo độ sâu để hỗ trợ Pages subpath mà không sửa render hook.

Workshop VPC/S3 mẫu thay bằng6chương theo JD Match CV, là thay đổi nội dung được phép. Không thay component navigation.

Nguồn:
- https://github.com/thienluhoan/fcj-workshop-template
- https://workshop-sample.awsfcaj.com/
- https://birdbb27.github.io/aws-fcaj-report/

Source diff các thành phần được bảo vệ phải rỗng. Visual regression NOT VERIFIED khi Hugo bị Application Control chặn. Không dùng screenshot Node cũ để nghiệm thu Hugo.

Bản đầu đã build Hugo và Pages thành công trên GitHub Actions. Bản rà nội dung giữ template, bổ sung ba sơ đồ blog nhóm và bỏ dòng hướng dẫn biên tập khỏi SVG nội dung. Xem BUILD_NOTES.md cho phạm vi xác minh.
