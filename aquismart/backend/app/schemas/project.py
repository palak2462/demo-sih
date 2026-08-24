from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ProjectCreate(BaseModel):
    project_name: str = Field(min_length=3, max_length=150)
    project_number: str = Field(min_length=1, max_length=80)
    state: str = Field(min_length=2, max_length=100)
    district: str = Field(min_length=2, max_length=100)
    land_required: float = Field(gt=0)
    estimated_cost: float = Field(ge=0)
    status: str = Field(default="Proposed", min_length=2, max_length=50)
    description: str | None = Field(default=None, max_length=5000)


class ProjectResponse(ProjectCreate):
    model_config = ConfigDict(from_attributes=True)

    id: int
    created_at: datetime
    updated_at: datetime