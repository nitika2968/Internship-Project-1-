from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from database import get_db
from models import Playlist, Song
from schemas import PlaylistSchema, PlaylistCreate

router = APIRouter(prefix="/api/playlists", tags=["Playlists"])


@router.get("", response_model=list[PlaylistSchema])
def get_playlists(db: Session = Depends(get_db)):
    return (
        db.query(Playlist)
        .order_by(Playlist.created_at.desc())
        .all()
    )


@router.get("/{playlist_id}", response_model=PlaylistSchema)
def get_playlist(playlist_id: int, db: Session = Depends(get_db)):
    playlist = db.query(Playlist).filter(Playlist.id == playlist_id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    return playlist


@router.post("", response_model=PlaylistSchema)
def create_playlist(data: PlaylistCreate, db: Session = Depends(get_db)):
    playlist = Playlist(
        name=data.name,
        mood=data.mood,
        languages=data.languages,
        era=data.era,
        artists=data.artists,
        song_count=len(data.songs),
    )
    db.add(playlist)
    db.flush()

    for s in data.songs:
        db.add(Song(playlist_id=playlist.id, **s))

    db.commit()
    db.refresh(playlist)
    return playlist


@router.delete("/{playlist_id}")
def delete_playlist(playlist_id: int, db: Session = Depends(get_db)):
    playlist = db.query(Playlist).filter(Playlist.id == playlist_id).first()
    if not playlist:
        raise HTTPException(status_code=404, detail="Playlist not found")
    db.delete(playlist)
    db.commit()
    return {"message": "Playlist deleted successfully"}
