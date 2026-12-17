# Lab 2 · Thiết lập môi trường DevOps và CALMS

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

## Kiểm tra toolchain và chạy ứng dụng

```powershell
code --version
git --version
docker version
node --version
.\setup-dev-env.ps1 -ProjectPath .utomation-demo
Get-ChildItem -Force .utomation-demo
docker build -t devops-lab2:1.0 .
docker run -d --name devops-lab2 -p 127.0.0.1:3000:3000 devops-lab2:1.0
curl.exe --fail http://127.0.0.1:3000/
docker rm -f devops-lab2
```

Trên Linux hoặc Git Bash, dùng `bash setup-dev-env.sh ./automation-demo`. Script có thể chạy lại và giữ nguyên `.gitignore` đã tồn tại. Dockerfile chọn phiên bản Node và lệnh chạy chung cho nhóm, nhờ đó các thành viên dùng cùng môi trường. Kiểm tra ứng dụng trực tiếp ngoài container bằng `node server.js`.

## Bản đồ toolchain

```mermaid
flowchart LR
    A["Plan · GitHub Projects"] --> B["Code · VS Code, Git, GitHub"]
    B --> C["Build · Maven, Docker"]
    C --> D["Test · JUnit, Postman, Newman, SonarQube"]
    D --> E["Release · Jenkins, Nexus, Docker Hub"]
    E --> F["Deploy · GitHub Actions, Terraform, AWS, Kubernetes"]
    F --> G["Operate · Ansible, kubectl"]
    G --> H["Monitor · metrics-server, Jenkins reports"]
    H --> A
```

| Giai đoạn | Công cụ | Bài | Mục đích |
|---|---|---|---|
| Plan | GitHub Projects | Bản đồ | Theo dõi đầu việc |
| Code | VS Code, Git, GitHub | 1, 2, 5 | Soạn mã, quản lý phiên bản, review |
| Build | Docker, Maven | 2, 7, 8 | Đóng gói image và JAR |
| Test | JUnit, Postman, Newman, SonarQube, OWASP ZAP | 6, 7 | Kiểm thử đơn vị, API, mã nguồn và quan sát bảo mật runtime |
| Release | Jenkins, Nexus, Docker Hub | 7, 8 | Điều phối job và lưu phiên bản artifact |
| Deploy | GitHub Actions, Terraform, AWS, Kubernetes | 1, 3, 9 | Xuất bản web, khai báo hạ tầng và điều phối Pod |
| Operate | Ansible, kubectl | 4, 9 | Quản lý cấu hình và kiểm tra workload |
| Monitor | metrics-server, Jenkins reports | 7, 9 | Theo dõi CPU, RAM, kết quả và thời lượng build |

## Đánh giá CALMS

Điểm dưới đây là tự đánh giá minh họa dựa trên quy trình của bộ lab. Sinh viên có thể điều chỉnh theo cách nhóm thực tế làm việc.

| Nguyên tắc | Áp dụng | Điểm |
|---|---|---:|
| Culture | Chia vai phát triển và đánh giá thay đổi trên từng nhánh | 3/5 |
| Automation | Chuẩn hóa cây thư mục, chạy Git init và tạo cấu hình bằng script | 4/5 |
| Lean | Dùng Dockerfile cho môi trường chạy, Terraform khai báo hạ tầng | 4/5 |
| Measurement | Newman và Maven tạo báo cáo, theo dõi thời lượng các lần chạy | 3/5 |
| Sharing | Ghi tiêu chí review, sơ đồ toolchain và lệnh tái hiện | 3/5 |
| Tổng | | **17/25** |

1. Dùng quy tắc review trước merge và đưa checklist kiểm thử vào mô tả PR.
2. Theo dõi thời gian build trung vị và tỉ lệ pipeline lỗi theo tuần.
3. Chạy thử hướng dẫn trên một môi trường mới, ghi lại các bước còn phụ thuộc thao tác thủ công.

Theo đề, ảnh cần có gồm phiên bản toolchain, script thành công, build Docker, JSON qua Docker, bản đồ toolchain và bảng CALMS.
