from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.models import project as project_model
from app.routers import projects
from app.routers import parcels
from app.routers import ai


app = FastAPI(
    title="AQUI SMART API",
    description="AI Powered Land Acquisition Platform",
    version="1.0.0"
)


@app.on_event("startup")
def create_database_tables():
    Base.metadata.create_all(bind=engine)


app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]
)


app.include_router(
    projects.router,
    prefix="/api/projects",
    tags=["Projects"]
)


app.include_router(
    parcels.router,
    prefix="/api/parcels",
    tags=["Parcels"]
)


app.include_router(
    ai.router,
    prefix="/api/ai",
    tags=["AI"]
)


@app.get("/")
def root():

    return {
        "application": "AQUI SMART",
        "status": "running",
        "version": "1.0"
    }