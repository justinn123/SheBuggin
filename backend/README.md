# FastAPI Backend

## Running Backend
1. Start the FastAPI backend with:
```bash
uv run fastapi dev .\src\backend\main.py
```
2. Start the docker postgres database by running
```bash
docker compose up -d
```
3. Run alembic migrations
```bash
uv run alembic ugprade head
```

Note: This will be improved once the project is fully dockerized