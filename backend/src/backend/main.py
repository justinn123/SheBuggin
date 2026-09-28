from fastapi import Depends, HTTPException, FastAPI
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

@app.get("/incidents", response_model=list[IncidentResponse])
async def get_incidents(db: Session = Depends(get_db)):
  incidents = db.query(Incident).all()
  
  return incidents

@app.get("/incidents/{incident_id}", response_model=IncidentResponse)
async def get_incident(incident_id: int, db: Session = Depends(get_db)):
    incident = db.query(Incident).filter(Incident.id == incident_id).first()
    
    if incident is None:
      raise HTTPException(status_code=404, detail="Incident not found")
    
    return incident
  
@app.put("/incidents/{incident_id}", response_model=IncidentResponse)
async def edit_incident(incident_id: int, incident: IncidentCreate, db: Session = Depends(get_db)):
  db_incident = db.query(Incident).filter(Incident.id == incident_id).first()
  
  if db_incident is None:
    raise HTTPException(status_code=404, detail="Incident not found")
  
  db_incident.title = incident.title
  db_incident.error_message = incident.error_message
  db_incident.description = incident.description
  db_incident.root_cause = incident.root_cause
  db_incident.solution = incident.solution
  db_incident.environment = incident.environment
  db_incident.service = incident.service
  
  db.commit()
  db.refresh(db_incident)
  
  return db_incident

@app.delete("/incidents/{incident_id}")
async def delete_incident(incident_id: int, db: Session = Depends(get_db)):
  db_incident = db.query(Incident).filter(Incident.id == incident_id).first()
  
  if db_incident is None:
    raise HTTPException(status_code=404, detail="Incident not found")
  
  db.delete(db_incident)
  db.commit()
  
  return {"message": "Incident deleted"}