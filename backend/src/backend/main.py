from fastapi import Depends, FastAPI
from sqlalchemy.orm import Session

from backend.database import get_db
from backend.models import Incident
from backend.schemas import IncidentResponse, IncidentCreate

from backend.schemas import IncidentResponse, IncidentCreate

app = FastAPI()

@app.get("/")
async def root():
  return {"message": "SHE BUGGINNNNNNNNNN"}

@app.post("/incidents", response_model=IncidentResponse)
async def create_incident(
  incident: IncidentCreate, 
  db: Session = Depends(get_db)
):
  db_incident = Incident(
      title=incident.title,
      error_message=incident.error_message,
      description=incident.description,
      root_cause=incident.root_cause,
      solution=incident.solution,
      environment=incident.environment,
      service=incident.service,
  )
  
  db.add(db_incident)
  db.commit()
  db.refresh(db_incident)
  
  return db_incident