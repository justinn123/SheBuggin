from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routers.incidents import router as incidents_router

app = FastAPI()

app.add_middleware(
  CORSMiddleware,
  allow_origins=["http://localhost:3000"],
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"]
)

app.include_router(incidents_router)

@app.get("/")
async def root():
  return {"message": "SHE BUGGINNNNNNNNNN"}