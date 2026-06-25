import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, Base
from seed import seed
from routes import moods, languages, eras, artists, recommendations, playlists, dashboard

Base.metadata.create_all(bind=engine)
seed()

app = FastAPI(
    title="Moodify API",
    description="AI-Powered Music Recommendation API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(moods.router)
app.include_router(languages.router)
app.include_router(eras.router)
app.include_router(artists.router)
app.include_router(recommendations.router)
app.include_router(playlists.router)
app.include_router(dashboard.router)


@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "Moodify API"}
