from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime


class MoodSchema(BaseModel):
    id: int
    emoji: str
    label: str
    value: str
    color: str

    class Config:
        from_attributes = True


class LanguageSchema(BaseModel):
    id: int
    name: str

    class Config:
        from_attributes = True


class EraSchema(BaseModel):
    id: int
    emoji: str
    label: str
    value: str
    years: str

    class Config:
        from_attributes = True


class ArtistSchema(BaseModel):
    id: int
    name: str
    category: str

    class Config:
        from_attributes = True


class SongSchema(BaseModel):
    id: int
    playlist_id: int
    title: str
    artist: str
    cover: Optional[str] = None
    language: str
    year: int
    mood_match: int

    class Config:
        from_attributes = True


class PlaylistSchema(BaseModel):
    id: int
    name: str
    mood: str
    languages: str
    era: str
    artists: Optional[str] = None
    song_count: int
    created_at: datetime
    songs: List[SongSchema] = []

    class Config:
        from_attributes = True


class PlaylistCreate(BaseModel):
    name: str
    mood: str
    languages: str
    era: str
    artists: Optional[str] = None
    songs: List[dict] = []


class RecommendationRequest(BaseModel):
    mood: str
    languages: List[str]
    era: str
    artists: List[str]


class RecommendationResponse(BaseModel):
    songs: List[dict]
    insight: str


class StatsResponse(BaseModel):
    total_playlists: int
    favorite_mood: str
    favorite_language: str
    favorite_artist: str


class DashboardData(BaseModel):
    mood_distribution: List[dict]
    language_distribution: List[dict]
    top_artists: List[dict]
    monthly_usage: List[dict]
