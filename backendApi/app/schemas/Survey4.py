from pydantic import BaseModel
from typing import Optional

class Survey4(BaseModel):
    QD01: int
    QD02: int
    QD03: int
    QD04: int
    QD05: Optional[dict] = {"website" : 0, "Other websites" : 0, \
                            "Whatsapp":0, "Other WhatsApp":0, \
                            "Announcements":0, "Television":0, \
                            "radio":0, "public relations":0, \
                            "language":0, "billboard":0, \
                            "Events":0, "Courses":0, \
                            "exhibitions":0, "sampling": 0}
