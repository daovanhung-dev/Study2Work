from typing import Literal

from pydantic import BaseModel, Field


class CodeRunRequest(BaseModel):
    language: Literal["c", "cpp", "python"]
    source_code: str = Field(min_length=1, max_length=20_000)
    stdin: str = Field(default="", max_length=4_000)
