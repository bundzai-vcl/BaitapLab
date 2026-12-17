# Lab 1 · Quy trình DevOps từ commit đến triển khai

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

`index.html` là portfolio cá nhân. Mở file này bằng trình duyệt để xem bản chạy cục bộ. Workflow triển khai đặt tại `.github/workflows/deploy.yml`. Workflow kiểm tra HTML rồi đóng gói riêng trang web thành artifact để GitHub Pages phát hành. [Cấu hình nguồn xuất bản trên GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

```mermaid
flowchart LR
    A["Sửa index.html"] --> B["Commit và push lên main"]
    B --> C["GitHub Actions kiểm tra HTML"]
    C --> D["Đóng gói Pages artifact"]
    D --> E["Triển khai lên GitHub Pages"]
    E --> F["Mở URL và kiểm tra phiên bản"]
    F --> A
```

| Tiêu chí | Triển khai thủ công | Pipeline GitHub Actions |
|---|---|---|
| Cách triển khai | Chọn bản build, tải file và cập nhật máy chủ bằng tay | Push lên `main`, workflow kiểm tra và xuất bản artifact |
| Thời gian | Gồm thời gian thao tác, chuyển file và kiểm tra sau deploy | Gồm thời gian xếp hàng, kiểm tra, đóng gói và xuất bản |
| Ai thao tác | Người vận hành | Runner GitHub Actions |
| Sai sót | Có thể chọn nhầm phiên bản hoặc bỏ sót bước | Mỗi lần chạy theo cùng cấu hình, lỗi bước kiểm tra làm pipeline dừng |
| Rollback | Khôi phục bản sao lưu rồi kiểm tra lại URL | Tạo commit đảo thay đổi bằng `git revert` và push |
| Xác nhận kết quả | Mở URL và đối chiếu phiên bản | Xem trạng thái Actions và kiểm tra URL thực tế |

1. Workflow tự động checkout, kiểm tra file HTML, đóng gói, tải artifact và triển khai.
2. Nếu bản cập nhật lỗi, xác định commit gây lỗi, chạy `git revert <commit>`, push commit đảo thay đổi và xác nhận bản triển khai mới.
3. Có thể đo bằng chênh lệch giữa thời gian thao tác thủ công và thời gian người dùng phải thao tác với workflow. Thời gian runner là chỉ số riêng. Cần cặp phép đo thực tế để tính số phút tiết kiệm.

## Chạy trên GitHub

1. Tạo repo công khai `devops-lab1-portfolio` thuộc tài khoản của sinh viên. Đưa `index.html`, `README.md` và `.github/workflows/deploy.yml` vào thư mục gốc.
2. Chọn **Settings → Pages → Source → GitHub Actions**. Chạy **Actions → Publish portfolio → Run workflow** nếu lần push đầu diễn ra trước khi bật Pages.
3. Mở URL ghi ở bước Deploy. Sửa dòng phiên bản thành `1.1`, commit và push để xác nhận lần triển khai thứ hai.
4. Lưu ảnh repo, Actions đang chạy, Actions thành công, website online, lần chạy sau cập nhật và bảng so sánh vào `screenshots/`.
