"""Platform module catalog schemas."""

from typing import Literal

from pydantic import BaseModel


class ModuleSummary(BaseModel):
    id: str
    slug: str
    name: str
    short_description: str
    phase: str
    status: Literal["foundation", "planned"]
    route: str
    capabilities: list[str]


class ModuleListResponse(BaseModel):
    total: int
    modules: list[ModuleSummary]
