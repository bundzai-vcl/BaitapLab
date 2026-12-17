# Lab 3 · Terraform và AWS

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

`terraform-aws-lab/` khai báo EC2, security group, S3, hậu tố ngẫu nhiên, versioning và mã hóa AES256. Cấu hình đòi AMI Amazon Linux 2023 x86_64 hợp lệ trong khu vực đã chọn và giới hạn SSH theo CIDR đã khai báo. Với cấu hình theo đề, tài khoản cần có default VPC, default subnet và EC2 Key Pair trong khu vực này.

## Kiểm thử cấu hình cục bộ

```powershell
cd terraform-aws-lab
terraform init -backend=false
terraform fmt -check -recursive
terraform validate
terraform test
```

`tests/infra.tftest.hcl` dùng AWS provider giả lập để kiểm tra tên bucket, versioning và giới hạn SSH. Kết quả nằm trong `minh-chung-terraform.txt`. [Terraform provider mocking](https://developer.hashicorp.com/terraform/language/tests/mocking)

## Kiểm chứng trên tài khoản AWS của sinh viên

Đăng nhập AWS CLI với tài khoản lab. Chép `terraform.tfvars.example` thành `terraform.tfvars`, thay AMI, key pair và IP công cộng được phép SSH. Chạy theo thứ tự sau sau khi chọn đúng tài khoản và khu vực. Kiểm tra plan và chi phí của loại máy trước apply.

```powershell
aws sts get-caller-identity
terraform init
terraform plan -out lab3.tfplan
terraform apply lab3.tfplan
terraform output
terraform state list
terraform destroy
terraform state list
```

Giữa apply và destroy, mở EC2 và S3 Console, đối chiếu ID máy và tên bucket với output. Ảnh theo đề gồm Terraform version, init, plan, apply, EC2, S3, output và destroy. Sau destroy, chụp `terraform state list` rỗng. Nếu đã tự tải đối tượng vào bucket, xóa các phiên bản đối tượng của đúng bucket lab trước khi destroy.
