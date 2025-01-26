from pydantic import BaseModel
from typing import Optional

class Survey1(BaseModel):
    QA01: int
    QA02: int
    QA03: int
    QA04: int
    QA05: int
    QA06: int
    QA07: int
    QA08: int

