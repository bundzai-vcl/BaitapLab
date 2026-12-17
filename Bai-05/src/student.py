from dataclasses import asdict, dataclass


@dataclass(frozen=True)
class Student:
    student_id: str
    name: str
    age: int
    grade: str

    def to_dict(self) -> dict:
        return asdict(self)
