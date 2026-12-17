from student import Student
from student_manager import add_student, search_students


def main() -> None:
    students = [
        Student("SV001", "Nguyen Van A", 20, "K20"),
        Student("SV002", "Tran Thi B", 21, "K20"),
        Student("SV003", "Le Van C", 19, "K21"),
    ]
    students = add_student(students, "SV004", "Pham Thi D", 22, "K19")
    print("Danh sách sau khi thêm SV004")
    for student in students:
        print(student)
    print("\nKết quả tìm theo tên 'thi'")
    for student in search_students(students, "thi"):
        print(student.to_dict())


if __name__ == "__main__":
    main()
