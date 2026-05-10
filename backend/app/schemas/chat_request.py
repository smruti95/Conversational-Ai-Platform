from pydantic import BaseModel, Field
from typing import Optional, List

class Message(BaseModel):
    role: str # 'user' or 'assistant'
    content: str

class ChatRequest(BaseModel):
    message: str
    model: Optional[str] = "llama3"
    stream: Optional[bool] = False
    history: Optional[List[Message]] = []
