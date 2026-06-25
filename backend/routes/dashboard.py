from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Playlist, Song
from schemas import StatsResponse, DashboardData

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("/stats", response_model=StatsResponse)
def get_stats(db: Session = Depends(get_db)):
    playlists = db.query(Playlist).all()
    total = len(playlists)

    moods = {}
    languages = {}
    artists = {}

    for p in playlists:
        moods[p.mood] = moods.get(p.mood, 0) + 1
        for lang in p.languages.split(","):
            lang = lang.strip()
            languages[lang] = languages.get(lang, 0) + 1
        if p.artists:
            for a in p.artists.split(","):
                a = a.strip()
                artists[a] = artists.get(a, 0) + 1

    favorite_mood = max(moods, key=moods.get) if moods else "N/A"
    favorite_language = max(languages, key=languages.get) if languages else "N/A"
    favorite_artist = max(artists, key=artists.get) if artists else "N/A"

    return StatsResponse(
        total_playlists=total,
        favorite_mood=favorite_mood,
        favorite_language=favorite_language,
        favorite_artist=favorite_artist,
    )


@router.get("/analytics", response_model=DashboardData)
def get_analytics(db: Session = Depends(get_db)):
    playlists = db.query(Playlist).all()

    mood_dist = {}
    lang_dist = {}
    artist_dist = {}
    monthly = {}

    for p in playlists:
        mood_dist[p.mood] = mood_dist.get(p.mood, 0) + 1
        for lang in p.languages.split(","):
            lang = lang.strip()
            lang_dist[lang] = lang_dist.get(lang, 0) + 1
        if p.artists:
            for a in p.artists.split(","):
                a = a.strip()
                artist_dist[a] = artist_dist.get(a, 0) + 1
        month = p.created_at.strftime("%b")
        monthly[month] = monthly.get(month, 0) + 1

    return DashboardData(
        mood_distribution=[{"label": k, "value": v} for k, v in sorted(mood_dist.items(), key=lambda x: -x[1])],
        language_distribution=[{"label": k, "value": v} for k, v in sorted(lang_dist.items(), key=lambda x: -x[1])],
        top_artists=[{"name": k, "value": v} for k, v in sorted(artist_dist.items(), key=lambda x: -x[1])],
        monthly_usage=[{"month": k, "playlists": v} for k, v in sorted(monthly.items())],
    )
