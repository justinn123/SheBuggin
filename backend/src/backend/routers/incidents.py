from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select, or_
from sqlalchemy.orm import Session, selectinload

from backend.database import get_db
from backend.models import Incident, IncidentHistory
from backend.schemas import IncidentResponse, IncidentCreate, IncidentHistoryResponse

router = APIRouter()

@router.get("/incidents", response_model=list[IncidentResponse])
async def get_incidents(environment: str | None = None, 
                  service: str | None = None, 
                  search: str | None = None, 
                  limit: int = 10, 
                  offset: int = 0, 
                  db: Session = Depends(get_db)):
  query = select(Incident).where(Incident.deleted_at.is_(None))
  
  if (search):
    search_pattern = f"%{search}%"
    
    query = query.where(or_(Incident.title.ilike(search_pattern),
                             Incident.error_message.ilike(search_pattern),
                             Incident.description.ilike(search_pattern),
                             Incident.root_cause.ilike(search_pattern),
                             Incident.solution.ilike(search_pattern)
                             ))
  
  if (environment):
    query = query.where(Incident.environment == environment)
  
  if (service):
    query = query.where(Incident.service == service)
    
  if (limit <= 0 or offset < 0):
    raise HTTPException(status_code=400, detail="Bad Request")
  
  query = (query.order_by(Incident.created_at.desc()).limit(limit).offset(offset))
  
  incidents = db.scalars(query).all()
  return incidents

@router.get("/incidents/{incident_id}", response_model=IncidentResponse)
async def get_incident(incident_id: int, db: Session = Depends(get_db)):
    incident = db.scalars(select(Incident).where(Incident.deleted_at.is_(None), Incident.id == incident_id)).one_or_none()
    
    if incident is None:
      raise HTTPException(status_code=404, detail="Incident not found")
    
    return incident
  
@router.get("/incidents/{incident_id}/history", response_model=list[IncidentHistoryResponse])
async def get_incident_history(
  incident_id: int, db: Session = Depends(get_db)
):
  incident_history = db.scalars(select(IncidentHistory).where(IncidentHistory.incident_id==incident_id).order_by(IncidentHistory.version.desc())).all()
  return incident_history

@router.get("/incidents/{incident_id}/history/{version}", response_model=IncidentHistoryResponse)
async def get_incident_history_version(
  incident_id: int, version: int, db: Session = Depends(get_db)
):
  incident_version = db.scalars(select(IncidentHistory).where(IncidentHistory.incident_id==incident_id, IncidentHistory.version==version)).one_or_none()
  
  if (incident_version is None):
    raise HTTPException(status_code=404, detail="Incident version not found")
  
  return incident_version
  
@router.post("/incidents", response_model=IncidentResponse)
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
  
@router.put("/incidents/{incident_id}", response_model=IncidentResponse)
async def edit_incident(incident_id: int, incident: IncidentCreate, db: Session = Depends(get_db)):
  db_incident = db.scalars(
    select(Incident).where(Incident.deleted_at.is_(None), Incident.id == incident_id)
  ).one_or_none()
  
  if db_incident is None:
    raise HTTPException(status_code=404, detail="Incident not found")

  with db.begin():
    history = IncidentHistory(
      incident_id=db_incident.id,
      title=db_incident.title,
      error_message=db_incident.error_message,
      description=db_incident.description,
      root_cause=db_incident.root_cause,
      solution=db_incident.solution,
      environment=db_incident.environment,
      service=db_incident.service,
      version=db_incident.version,
  )
    db.add(history)
    
    db_incident.title = incident.title
    db_incident.error_message = incident.error_message
    db_incident.description = incident.description
    db_incident.root_cause = incident.root_cause
    db_incident.solution = incident.solution
    db_incident.environment = incident.environment
    db_incident.service = incident.service
    db_incident.version += 1
  return db_incident

@router.delete("/incidents/{incident_id}")
async def delete_incident(incident_id: int, db: Session = Depends(get_db)):
  db_incident = db.scalars(select(Incident).where(Incident.deleted_at.is_(None), Incident.id == incident_id)).one_or_none()
  
  if db_incident is None:
    raise HTTPException(status_code=404, detail="Incident not found")
  
  db_incident.deleted_at = datetime.now(timezone.utc)
  
  db.commit()
  return {"message": "Incident deleted"}