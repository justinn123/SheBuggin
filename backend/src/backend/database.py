from collections.abc import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

DATABASE_URL = "postgresql+psycopg://shebuggin:shebuggin@localhost:5432/shebuggin"

engine = create_engine(DATABASE_URL, echo=True)

SessionLocal = sessionmaker(bind=engine)

def get_db() -> Generator[Session, None, None]:
  with SessionLocal() as db:
    yield db