# Lab 8 · CD với Docker và Jenkins

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

```powershell
docker build -t devops-lab8-app:1.0 .
docker build -f Dockerfile.single-stage -t devops-lab8-app:single .
docker image ls devops-lab8-app
docker compose up -d --build --wait
docker compose ps
curl.exe --fail http://127.0.0.1:3000/health
curl.exe --fail http://127.0.0.1:3000/
curl.exe --fail http://127.0.0.1:3000/
docker compose down
```

Compose chạy Nginx → Node.js → Redis. Hai lần gọi `/` qua Nginx phải cho giá trị `visits` tăng. So sánh kích thước image từ `docker image ls`. Kích thước phụ thuộc dependencies và base image của lần build.

## Docker Hub và Jenkins

1. Tạo repo Docker Hub `devops-lab8-app` trong namespace của sinh viên. Dùng `docker login`, `docker tag devops-lab8-app:1.0 <namespace>/devops-lab8-app:1.0` và `docker push <namespace>/devops-lab8-app:1.0`.
2. Cấu hình job Jenkins **Pipeline script from SCM** trỏ tới repo Lab 8. Agent Linux mang nhãn `docker` cần có Docker CLI kết nối Docker Engine cục bộ và có curl. Ứng dụng CD độc lập chạy trên chính engine này. Dừng stack Compose trước lần deploy để cổng 3000 sẵn sàng.
3. Thêm credential Username/Password ID `dockerhub` với Docker Hub token ở ô password. Chạy job với tham số `DOCKERHUB_USER` là namespace đích. Pipeline thực hiện checkout, build, smoke test, push, deploy và kiểm tra.
4. Chụp ảnh build, kích thước image, Compose, Docker Hub, Stage View, phản hồi HTTP và bảng CI/CD. Sau khi thu minh chứng, dừng container CD bằng `docker rm -f lab8-cd-production` trên agent.

| Tiêu chí | CI · Lab 7 | CD · Lab 8 |
|---|---|---|
| Mục tiêu | Tích hợp thay đổi và phát hiện lỗi sớm | Phát hành bản chạy được đến môi trường đích |
| Đầu vào | Commit | Bản đã qua kiểm thử |
| Đầu ra | Test report và JAR được lưu vào Nexus | Tag image trong registry và container hoạt động |
| Công cụ | Jenkins, Maven, JUnit, Nexus | Jenkins, Docker, Docker Hub, curl |
| Tiêu chí qua | Compile, test và package thành công | Push thành công và endpoint health trả 200 |
