from datetime import datetime

from pydantic import BaseModel

class IncidentCreate(BaseModel):
  title: str
  error_message: str
  description: str
  root_cause: str
  solution: str
  environment: str
  service: str
    
class IncidentResponse(BaseModel):
  id: int
  title: str
  error_message: str
  description: str
  root_cause: str
  solution: str
  environment: str
  service: str
  created_at: datetime