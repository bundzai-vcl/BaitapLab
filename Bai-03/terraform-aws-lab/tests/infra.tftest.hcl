mock_provider "aws" {}

variables {
  ami_id           = "ami-0123456789abcdef0"
  key_name         = "lab3-test"
  ssh_cidr         = "203.0.113.15/32"
  s3_bucket_prefix = "lab3-dtc235180085"
}

run "configuration" {
  command = apply

  assert {
    condition     = startswith(output.s3_bucket_name, "lab3-dtc235180085-")
    error_message = "Tên bucket phải gồm tiền tố đã chọn và hậu tố ngẫu nhiên."
  }
  assert {
    condition     = aws_s3_bucket_versioning.lab_bucket_versioning.versioning_configuration[0].status == "Enabled"
    error_message = "S3 versioning phải bật."
  }
  assert {
    condition     = anytrue([for rule in aws_security_group.lab_sg.ingress : rule.from_port == 22 && contains(rule.cidr_blocks, var.ssh_cidr)])
    error_message = "SSH phải giới hạn vào CIDR đã khai báo."
  }
}
