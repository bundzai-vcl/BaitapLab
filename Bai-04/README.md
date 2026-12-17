# Lab 4 · Quản lý cấu hình với Ansible

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

Compose tạo 2 máy web và 1 máy cơ sở dữ liệu bằng Ubuntu. Controller chạy Ansible qua SSH trong mạng Docker riêng. Chỉ HTTP của hai web server được chuyển tiếp vào loopback Windows. Dùng một mật khẩu tạm cho ba container lab. Tạo file `.env` trong thư mục này với dòng `LAB4_PASSWORD=<mật khẩu tạm>`.

```powershell
docker compose up -d --build --wait web-server-1 web-server-2 db-server-1
docker compose build ansible
docker compose run --rm ansible ansible-inventory --graph
docker compose run --rm ansible ansible all -m ping
docker compose run --rm ansible ansible all -a "cat /etc/os-release"
docker compose run --rm ansible ansible all -a "df -h /"
docker compose run --rm ansible ansible all -a "free -m"
docker compose run --rm ansible ansible all -m file -a "path=/tmp/lab4-created state=touch mode=0644"
docker compose run --rm ansible ansible all -m apt -a "name=curl state=present update_cache=yes"
docker compose run --rm ansible ansible webservers -m copy -a "content=DevOpsLab4 dest=/tmp/lab4-note.txt mode=0644"
docker compose run --rm ansible ansible-playbook playbook-webserver.yml --syntax-check
docker compose run --rm ansible ansible-playbook playbook-webserver.yml
curl.exe --fail http://127.0.0.1:8081/
curl.exe --fail http://127.0.0.1:8082/
docker compose run --rm ansible ansible-playbook playbook-full.yml
docker compose run --rm ansible ansible dbservers -a "cat /opt/lab4-db/tier.env"
docker compose run --rm ansible ansible-playbook playbook-full.yml
docker compose down
docker compose ps -a
```

Chụp lần lượt ba phản hồi `pong`, lệnh ad-hoc, kết quả playbook Apache, full playbook và phần `PLAY RECAP` lần hai. Nếu chạy lại trong thời hạn cache apt và cấu hình giữ nguyên, kỳ vọng `changed=0`. Terraform quản lý tài nguyên hạ tầng, còn Ansible giữ cấu hình bên trong máy đúng với inventory và playbook.
