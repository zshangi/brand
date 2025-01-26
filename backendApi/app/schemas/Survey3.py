from pydantic import BaseModel
from typing import Dict
from typing import Optional


class Survey3(BaseModel):
    QC01: int
    QC02: int
    QC03: int
    QC04: int
    QC05: int
    QC06: int
    QC07: int
    QC08: int # THIS QUESTION IS NOT USED DIRECTLY IN THE CHARTS BUT YOU CAN SEE ITS USE IN THE Performance of communication channels CHART WHICH IS ONLY USED TO GIVE THE LIST OF CHANNELS AND DEPENDANT ANSWERED VALUES
    # THEREFORE THIS IS ONLY COMMENTED FOR MAPPING PURPOSES
    # QC08: Optional[dict] = {"website" : 0, "Other websites" : 0, \
    #                         "Whatsapp":0, "Other WhatsApp":0, \
    #                         "Announcements":0, "Television":0, \
    #                         "radio":0, "public relations":0, \
    #                         "language":0, "billboard":0, \
    #                         "Events":0, "Courses":0, \
    #                         "exhibitions":0, "sampling": 0}
    QC09: int
    QC10: int
    QC11: int
    QC12: int
    QC13: int
