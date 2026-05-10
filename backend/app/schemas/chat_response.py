from pydantic import BaseModel
from typing import Optional

class ChatResponse(BaseModel):
    response: str
    model: str
    done: bool
    context: Optional[list] = None
    total_duration: Optional[int] = None
