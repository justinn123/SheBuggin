from datetime import datetime

from sqlalchemy import ForeignKey
from sqlalchemy import DateTime, String, Text, func
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship

class Base(DeclarativeBase):
  pass

class Incident(Base):
    __tablename__ = "incidents"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(200))
    error_message: Mapped[str] = mapped_column(Text)
    description: Mapped[str] = mapped_column(Text)
    root_cause: Mapped[str] = mapped_column(Text)
    solution: Mapped[str] = mapped_column(Text)
    environment: Mapped[str] = mapped_column(String(50))
    service: Mapped[str] = mapped_column(String(100))
    version: Mapped[int] = mapped_column(default=1, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True),server_default=func.now(), nullable=False)
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
    children: Mapped[list["IncidentHistory"]] = relationship()
    
class IncidentHistory(Base):
  __tablename__ = "incident_history"
  
  id: Mapped[int] = mapped_column(primary_key=True)
  incident_id: Mapped[int] = mapped_column(ForeignKey("incidents.id"))
  title: Mapped[str] = mapped_column(String(200))
  error_message: Mapped[str] = mapped_column(Text)
  description: Mapped[str] = mapped_column(Text)
  root_cause: Mapped[str] = mapped_column(Text)
  solution: Mapped[str] = mapped_column(Text)
  environment: Mapped[str] = mapped_column(String(50))
  service: Mapped[str] = mapped_column(String(100))
  version: Mapped[int] = mapped_column(default=1, nullable=False)
  created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), nullable=False)
  deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True), nullable=True)
  