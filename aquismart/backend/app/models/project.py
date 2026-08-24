from datetime import datetime

from sqlalchemy import DateTime, Float, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.database import Base


class Project(Base):
	__tablename__ = "projects"

	id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
	project_name: Mapped[str] = mapped_column(String(150), nullable=False, index=True)
	project_number: Mapped[str] = mapped_column(String(80), nullable=False, unique=True, index=True)
	state: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
	district: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
	land_required: Mapped[float] = mapped_column(Float, nullable=False)
	estimated_cost: Mapped[float] = mapped_column(Float, nullable=False)
	status: Mapped[str] = mapped_column(String(50), nullable=False, default="Proposed", index=True)
	description: Mapped[str | None] = mapped_column(Text, nullable=True)
	created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False)
	updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now(), nullable=False)
