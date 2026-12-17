# Lab 9 · Kubernetes và hệ thống sinh viên

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

Frontend truy cập API bằng đường dẫn cùng origin `/api/students`. Nginx mới gọi Service `api-svc:3000` trong cluster, nên trình duyệt có thể dùng NodePort hoặc port-forward.

```powershell
minikube start -p lab9 --driver=docker
kubectl --context lab9 get nodes
kubectl --context lab9 apply -f deployment-nginx.yaml
kubectl --context lab9 rollout status deployment/nginx-deployment
kubectl --context lab9 get pods -l app=nginx
$pod = kubectl --context lab9 get pods -l app=nginx -o jsonpath='{.items[0].metadata.name}'
kubectl --context lab9 delete pod $pod
kubectl --context lab9 get pods -l app=nginx
minikube -p lab9 service nginx-service-np --url
```

Mở URL NodePort do Minikube in ra. Có thể cần giữ cửa sổ lệnh mở trên Windows. Áp dụng API trước, đợi rollout rồi áp dụng frontend.

```powershell
kubectl --context lab9 apply -f student-api.yaml
kubectl --context lab9 rollout status deployment/student-api
kubectl --context lab9 apply -f student-frontend.yaml
kubectl --context lab9 rollout status deployment/student-frontend
kubectl --context lab9 get all
kubectl --context lab9 port-forward service/frontend-svc 8089:80
```

Giữ port-forward và mở `http://127.0.0.1:8089`. Từ terminal khác, gọi `curl.exe --fail http://127.0.0.1:8089/api/students`.

```powershell
kubectl --context lab9 scale deployment/student-api --replicas=5
kubectl --context lab9 rollout status deployment/student-api
kubectl --context lab9 get pods -l app=student-api
kubectl --context lab9 scale deployment/student-api --replicas=2
kubectl --context lab9 set image deployment/student-api api=node:24-alpine
kubectl --context lab9 rollout status deployment/student-api
kubectl --context lab9 rollout history deployment/student-api
kubectl --context lab9 rollout undo deployment/student-api
kubectl --context lab9 rollout status deployment/student-api
kubectl --context lab9 logs deployment/student-api
kubectl --context lab9 exec deployment/student-api -- node --version
kubectl --context lab9 describe deployment student-api
kubectl --context lab9 get events --sort-by=.lastTimestamp
minikube -p lab9 addons enable metrics-server
kubectl --context lab9 top pods
```

Chụp node Ready, 3 Pod nginx, Pod mới sau self-healing, `get all`, frontend, scale + update và sơ đồ pipeline. Dừng port-forward rồi xóa đúng cluster lab bằng `minikube delete -p lab9`. [Kubernetes rolling update và rollback](https://kubernetes.io/docs/tasks/run-application/update-deployment-rolling/)

| Loại Service | Đường truy cập |
|---|---|
| ClusterIP | Workload bên trong cluster gọi DNS nội bộ |
| NodePort | Client dùng cổng được cấp trên node, hoặc URL do Minikube cung cấp |
| LoadBalancer | Client dùng địa chỉ do cloud provider hoặc `minikube tunnel` cung cấp |

`port` là cổng Service, `targetPort` là cổng ứng dụng trong Pod, còn `nodePort` là cổng trên node. Readiness probe giúp Service gửi lưu lượng tới Pod sẵn sàng. Với `maxUnavailable: 0` và `maxSurge: 1`, Deployment có thể chờ Pod mới sẵn sàng trước khi giảm các Pod cũ.

## Tổng ôn 9 bài

```mermaid
flowchart LR
    A["Plan · chia đầu việc"] --> B["Code · Git và review"]
    B --> C["Build · Maven và Docker"]
    C --> D["Test · JUnit, Newman, SonarQube"]
    D --> E["Release · Nexus và Docker Hub"]
    E --> F["Deploy · Jenkins, Pages, Kubernetes"]
    F --> G["Operate · Ansible và kubectl"]
    G --> H["Monitor · log, metrics, phản hồi"]
    H --> A
```

| Bài | Công cụ | Kỹ năng |
|---|---|---|
| 1 | GitHub Actions, Pages | Workflow tự động xuất bản website |
| 2 | VS Code, Git, Docker | Chuẩn hóa môi trường, đo lường và CALMS |
| 3 | Terraform, AWS | Khai báo EC2/S3 và quản lý vòng đời hạ tầng |
| 4 | Ansible, SSH | Inventory, ad-hoc, playbook và idempotency |
| 5 | Git, GitHub | Tách nhánh, review và giải quyết conflict |
| 6 | Newman, SonarQube, OWASP ZAP | Kiểm thử hợp đồng, phân tích tĩnh và quan sát runtime |
| 7 | Jenkins, Maven, Nexus | Build, test, archive và publish JAR |
| 8 | Docker, Jenkins, Docker Hub | Đóng gói image, phát hành và triển khai |
| 9 | Kubernetes, Minikube | Service, self-healing, scale, update và rollback |

1. Terraform quản lý vòng đời tài nguyên như EC2 và S3. Ansible cài gói, cập nhật cấu hình và khởi động dịch vụ trên tài nguyên đã có.
2. CI tự động tích hợp, build và kiểm thử thay đổi. CD chuyển bản qua kiểm thử thành bản có thể phát hành hoặc triển khai tự động.
3. SAST đọc mã nguồn hoặc artifact đã biên dịch. DAST quan sát hoặc đánh giá ứng dụng từ bên ngoài khi đang chạy.
4. Docker đóng gói và chạy container. Kubernetes điều phối các container theo trạng thái mong muốn, thay thế Pod lỗi và phân phối lưu lượng qua Service.
5. Chu trình gồm Plan, Code, Build, Test, Release, Deploy, Operate và Monitor. Kết quả giám sát cung cấp dữ liệu cho lần lập kế hoạch tiếp theo.
