from datetime import datetime

from pydantic import BaseModel, Field

class IncidentCreate(BaseModel):
  title: str = Field(min_length=1, max_length=200)
  error_message: str
  description: str
  root_cause: str
  solution: str
  environment: str = Field(min_length=1, max_length=50)
  service: str = Field(min_length=1, max_length=100)
    
class IncidentResponse(BaseModel):
  id: int
  title: str
  error_message: str
  description: str
  root_cause: str
  solution: str
  environment: str
  service: str

class IncidentHistoryResponse(BaseModel):
  id: int
  incident_id: str
  title: str
  error_message: str
  description: str
  root_cause: str
  solution: str
  environment: str
  service: str
  version: int
  created_at: datetime