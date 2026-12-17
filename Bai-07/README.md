# Lab 7 · CI với Jenkins, Nexus và SonarQube

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

```powershell
mvn -B -f sample-java-app/pom.xml clean verify
java -jar sample-java-app/target/ci-demo-1.0.0-SNAPSHOT.jar
docker compose up -d
docker compose ps
```

Jenkins ở `http://127.0.0.1:8080`, Nexus ở cổng 8081, SonarQube ở 9000. Dùng `docker compose exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword` và `docker compose exec nexus cat /nexus-data/admin.password` trong terminal riêng khi cấu hình lần đầu. Chụp màn hình khi các mật khẩu này đã được che.

1. Đưa Jenkinsfile, Compose và thư mục `sample-java-app/` lên repo sinh viên. Tạo Jenkins **Pipeline script from SCM**, trỏ vào nhánh `main`, Script Path `Jenkinsfile`.
2. Cài các plugin Pipeline, Git, JUnit, Credentials Binding và SonarQube Scanner. Đăng ký Maven tool có tên `M3`.
3. Trong Nexus, dùng hosted repo `maven-snapshots`, policy Snapshot, cấp quyền deploy cho tài khoản lab và lưu Jenkins credential kiểu Username/Password với ID `nexus-maven`. Tên phiên bản trong POM là `1.0.0-SNAPSHOT`.
4. Nếu chạy phân tích, thêm SonarQube installation tên `SonarQube`, URL `http://sonarqube:9000` và token. Chọn `RUN_SONAR` khi chạy job.
5. Sau khi chạy job, kiểm tra console, 6 test JUnit, JAR đã archive và snapshot trong Nexus. Chụp ảnh Docker stack, dashboard Jenkins, stages, console, test, artifacts và Nexus, thêm SonarQube khi đã cấu hình.
6. Kết thúc bằng `docker compose down` rồi kiểm tra `docker compose ps`.

Bản build cục bộ và log Maven nằm trong `minh-chung/`. Console Jenkins và Nexus cần lấy từ lần chạy toàn bộ stack.
