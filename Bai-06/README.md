# Lab 6 · Kiểm thử API và đánh giá bảo mật

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

API Node.js chạy cục bộ với dữ liệu sinh viên mẫu trong bộ nhớ. API kiểm tra trường đầu vào, mã trùng và kiểu nội dung, trả kết quả tìm kiếm dưới dạng JSON và hạn chế thông tin phản hồi. `Student-API-Tests.json` kiểm tra 5 thao tác list, get, create, update và delete. `newman-report.json` là đầu ra Newman của lần chạy kiểm chứng thật.

```powershell
npm install -g newman@6.2.1
node --test
node server.js
```

Từ terminal thứ hai, chạy:

```powershell
newman run Student-API-Tests.json --reporters cli,json --reporter-json-export newman-report.json
```

Dừng API giữa các lượt chạy độc lập để đặt lại dữ liệu. Trên Git Bash, Linux hoặc WSL, `bash ci-test.sh` thực hiện kiểm tra tĩnh, khởi động API, chạy Newman và xác nhận chính sách phản hồi qua một yêu cầu HTTP thông thường. Để thêm SAST trên SonarQube, cấu hình project `devops-lab6`, cài SonarScanner CLI, đặt biến `SONAR_HOST_URL` và `SONAR_TOKEN` rồi chạy script. Chụp dashboard và issues từ chính lần phân tích của project.

| Tiêu chí | Postman/Newman | OWASP ZAP | SonarQube |
|---|---|---|---|
| Mục tiêu | Kiểm tra hợp đồng API | Quan sát thuộc tính bảo mật trong phản hồi HTTP | Phân tích chất lượng và rủi ro trong mã nguồn |
| Dữ liệu đầu vào | API đang chạy và collection | Lưu lượng HTTP của API đang chạy | Mã JavaScript |
| Giai đoạn | Sau khi khởi động API | Sau khi khởi động API | Trước đóng gói |
| Kết quả | 5 request, 15 assertions, 0 lỗi | 1 cảnh báo mức thấp trong lần quan sát thụ động | Quality Gate OK, 3 code smells, 0 bugs |

Phép kiểm tra HTTP cục bộ xác nhận Content-Type JSON, nosniff, no-store và chỉ thị frame-ancestors. Bốn lớp kiểm thử bổ sung cho nhau. Unit test kiểm tra hành vi nhỏ, Newman kiểm tra hợp đồng, phân tích tĩnh tìm vấn đề trong mã, còn kiểm tra runtime xác nhận thuộc tính của phản hồi thực tế.

## Trạng thái kiểm chứng

ZAP thụ động trên API cục bộ ghi nhận 1 cảnh báo mức thấp. Có báo cáo HTML. SonarQube đạt Quality Gate, ghi nhận 3 code smells và 0 bugs. Bài nộp theo rubric cần đối chiếu riêng phần quét chủ động. [Tài liệu ZAP về kiểm tra thụ động](https://www.zaproxy.org/docs/desktop/addons/passive-scanner/)
