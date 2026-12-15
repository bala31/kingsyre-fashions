from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.core.database import engine

app = FastAPI(
    title=settings.APP_NAME,
    description="KINGSYRE FASHIONS e-commerce API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.get("/", tags=["General"])
def root():
    return {
        "message": "Welcome to KINGSYRE FASHIONS API",
        "status": "running",
        "environment": settings.APP_ENV,
    }


@app.get("/api/v1/health", tags=["Health"])
def health_check():
    return {"application": settings.APP_NAME, "status": "healthy"}


@app.get("/api/v1/health/db", tags=["Health"])
def database_health_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
        return {"database": "MySQL", "status": "connected"}
    except SQLAlchemyError:
        # Do not expose database credentials or internal exception details.
        raise HTTPException(
            status_code=503,
            detail={"database": "MySQL", "status": "disconnected"},
        )
