from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql+psycopg://shebuggin:shebuggin@localhost:5432/shebuggin"

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(bind=engine)

def get_db():
  db = SessionLocal()
  try:
    yield db
  finally:
    db.close()