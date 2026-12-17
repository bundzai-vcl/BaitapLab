from student import Student


def add_student(students: list[Student], student_id: str, name: str,
                age: int, grade: str) -> list[Student]:
    if any(student.student_id == student_id for student in students):
        raise ValueError(f"Trùng mã sinh viên: {student_id}")
    if not student_id.strip() or not name.strip() or not grade.strip() or age <= 0:
        raise ValueError("Mã, tên, lớp và tuổi dương là bắt buộc.")
    return [*students, Student(student_id, name, age, grade)]


def search_students(students: list[Student], keyword: str) -> list[Student]:
    query = keyword.strip().casefold()
    return [
        student for student in students
        if query in student.name.casefold()
        or query in student.student_id.casefold()
        or query in student.grade.casefold()
    ]
