from typing import Optional
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from database import get_db
from models import Artist
from schemas import ArtistSchema
from songs_db import SONGS_DB
from routes.recommendations import ERA_RANGES

router = APIRouter(prefix="/api/artists", tags=["Artists"])


def _filter_songs(mood: Optional[str], languages: Optional[set[str]], era: Optional[str]) -> set[str]:
    """Return unique artist names from SONGS_DB matching all given filters."""
    candidates = SONGS_DB[:]

    if languages:
        candidates = [s for s in candidates if s["language"] in languages]
    if era and era in ERA_RANGES:
        lo, hi = ERA_RANGES[era]
        candidates = [s for s in candidates if lo <= s["year"] <= hi]
    if mood:
        candidates = [s for s in candidates if mood in s.get("moods", [])]

    return {s["artist"].strip() for s in candidates}


@router.get("", response_model=list[ArtistSchema])
def get_artists(
    languages: str = Query(None, description="Comma-separated language filter"),
    mood: str = Query(None, description="Mood value filter"),
    era: str = Query(None, description="Era value filter"),
    db: Session = Depends(get_db),
):
    selected_langs = set(l.strip() for l in languages.split(",")) if languages else None
    artist_names = _filter_songs(mood, selected_langs, era)

    if not artist_names:
        return db.query(Artist).all() if not languages and not mood and not era else []

    db_artists_by_name: dict[str, Artist] = {}
    for a in db.query(Artist).all():
        db_artists_by_name[a.name.strip().lower()] = a

    result: list[ArtistSchema] = []
    seen: set[str] = set()

    for name in sorted(artist_names):
        key = name.lower()
        if key in seen:
            continue
        seen.add(key)

        db_artist = db_artists_by_name.get(key)
        result.append(ArtistSchema(
            id=db_artist.id if db_artist else len(result) + 1,
            name=name,
            category=db_artist.category if db_artist else "Other",
        ))

    return result
