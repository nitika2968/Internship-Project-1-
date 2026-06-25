from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import relationship
from datetime import datetime, timezone
from database import Base


class Mood(Base):
    __tablename__ = "moods"

    id = Column(Integer, primary_key=True, index=True)
    emoji = Column(String(10), nullable=False)
    label = Column(String(50), nullable=False)
    value = Column(String(50), unique=True, nullable=False)
    color = Column(String(20), nullable=False)


class Language(Base):
    __tablename__ = "languages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50), unique=True, nullable=False)


class Era(Base):
    __tablename__ = "eras"

    id = Column(Integer, primary_key=True, index=True)
    emoji = Column(String(10), nullable=False)
    label = Column(String(100), nullable=False)
    value = Column(String(50), unique=True, nullable=False)
    years = Column(String(50), nullable=False)


class Artist(Base):
    __tablename__ = "artists"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False)


class Playlist(Base):
    __tablename__ = "playlists"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    mood = Column(String(50), nullable=False)
    languages = Column(String(500), nullable=False)
    era = Column(String(50), nullable=False)
    artists = Column(Text, nullable=True)
    song_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    songs = relationship("Song", back_populates="playlist", cascade="all, delete-orphan")


class Song(Base):
    __tablename__ = "songs"

    id = Column(Integer, primary_key=True, index=True)
    playlist_id = Column(Integer, ForeignKey("playlists.id", ondelete="CASCADE"), nullable=False)
    title = Column(String(200), nullable=False)
    artist = Column(String(200), nullable=False)
    cover = Column(String(500), nullable=True)
    language = Column(String(50), nullable=False)
    year = Column(Integer, nullable=False)
    mood_match = Column(Integer, nullable=False)

    playlist = relationship("Playlist", back_populates="songs")
