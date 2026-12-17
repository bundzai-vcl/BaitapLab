# Lab 5 · Student Manager và Git Flow

**Sinh viên** Đỗ Mạnh Hùng · dtc235180085

Ứng dụng quản lý danh sách sinh viên trong bộ nhớ. Chạy `python src/main.py` bằng Python 3.10 trở lên. Màn hình in danh sách sau khi thêm SV004, sau đó tìm theo tên. Hàm thêm kiểm tra mã trùng. Hàm tìm hỗ trợ tên, lớp và mã sinh viên, bỏ qua khác biệt hoa thường.

## Lịch sử Git

```powershell
git clone student-manager.bundle lab5-history
git -C lab5-history log --oneline --graph --all
git -C lab5-history branch -a
```

Hai vai Dev A và Dev B được mô phỏng bằng hai bản clone, cùng push và pull qua một remote Git cục bộ. Bundle giữ nhánh `main`, `develop`, các nhánh `feature/*` và tag `v1.0.0`. File `minh-chung-git.txt` ghi thao tác, conflict thật trên README, lịch sử sau khi giải quyết và đầu ra Python.

## Nội dung cho hai PR

| PR | Nhánh nguồn → đích | Nội dung review |
|---|---|---|
| Thêm sinh viên | `feature/add-student` → `develop` | Thêm sinh viên hợp lệ, kiểm tra mã trùng và kiểm tra danh sách cũ được giữ nguyên |
| Tìm sinh viên | `feature/search-student` → `develop` | Tìm bằng mã, tên, lớp và từ khóa có khoảng trắng. Kiểm tra truy vấn không có kết quả |

Để lấy minh chứng GitHub theo đề, hai thành viên sử dụng repo nhóm và tài khoản riêng. Khi phát lại PR, đẩy `develop` ở commit gốc chung của hai nhánh feature và đẩy các feature tương ứng. Sau khi reviewer kiểm tra và hai PR được merge, tái hiện hai nhánh README từ Bước 6 rồi merge vào `main`. Chụp PR, nhận xét review, ảnh conflict, ảnh sau resolve, log, danh sách nhánh và đầu ra Python.
