from fastapi import Depends, HTTPException, FastAPI
from sqlalchemy.orm import Session

from backend.routers.incidents import router as incidents_router

from backend.database import get_db
from backend.models import Incident
from backend.schemas import IncidentResponse, IncidentCreate

app = FastAPI()
app.include_router(incidents_router)

@app.get("/")
async def root():
  return {"message": "SHE BUGGINNNNNNNNNN"}