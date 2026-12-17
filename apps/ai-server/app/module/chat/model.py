from typing import Literal

from pydantic import BaseModel, Field

class ChatLogRequest(BaseModel):
    prompt: str


class SowiChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class SowiChatRequest(BaseModel):
    messages: list[SowiChatMessage] = Field(min_length=1)
