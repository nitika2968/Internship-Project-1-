import random
from fastapi import APIRouter
from schemas import RecommendationRequest, RecommendationResponse
from songs_db import SONGS_DB

router = APIRouter(prefix="/api/recommendations", tags=["Recommendations"])

ERA_RANGES = {
    "classics":  (1950, 1979),
    "old-hits": (1980, 1999),
    "2000s":    (2000, 2009),
    "2010s":    (2010, 2019),
    "new":      (2020, 2026),
    "trending": (2024, 2026),
}


def artist_matches(song_artist: str, selected_artists: list[str]) -> bool:
    if not selected_artists:
        return True
    song_lower = song_artist.lower()
    for a in selected_artists:
        if a.lower() in song_lower:
            return True
    return False


def get_recommendations_strict(mood: str, languages: list[str], era: str, artists: list[str]) -> list[dict]:
    """Filter songs strictly by all selected preferences."""
    candidates = SONGS_DB[:]

    # 1. Filter by artist (strict: artist name must appear in song's artist)
    if artists:
        candidates = [s for s in candidates if artist_matches(s["artist"], artists)]

    if not candidates:
        return []

    # 2. Filter by language
    if languages:
        candidates = [s for s in candidates if s["language"] in languages]

    if not candidates:
        return []

    # 3. Filter by era
    if era and era in ERA_RANGES:
        lo, hi = ERA_RANGES[era]
        candidates = [s for s in candidates if lo <= s["year"] <= hi]

    if not candidates:
        return []

    # 4. Filter by mood
    if mood:
        candidates = [s for s in candidates if mood in s.get("moods", [])]

    if not candidates:
        return []

    return candidates


@router.post("", response_model=RecommendationResponse)
def get_recommendations(req: RecommendationRequest):
    # When artists are selected, NEVER drop them — only relax other filters
    if req.artists:
        filtered = get_recommendations_strict(req.mood, req.languages, req.era, req.artists)
        # Drop mood
        if len(filtered) < 6:
            filtered = get_recommendations_strict("", req.languages, req.era, req.artists)
        # Drop mood + era
        if len(filtered) < 6:
            filtered = get_recommendations_strict("", req.languages, "", req.artists)
        # Drop mood + era + language — keep only artist filter
        if len(filtered) < 6:
            filtered = get_recommendations_strict("", [], "", req.artists)
    else:
        # No artists selected — fall back normally
        filtered = get_recommendations_strict(req.mood, req.languages, req.era, [])
        # Drop mood
        if len(filtered) < 6:
            filtered = get_recommendations_strict("", req.languages, req.era, [])
        # Drop mood + era
        if len(filtered) < 6:
            filtered = get_recommendations_strict("", req.languages, "", [])
        # Drop mood + era + language
        if len(filtered) < 6:
            filtered = get_recommendations_strict(req.mood, [], "", [])
        # Everything
        if len(filtered) < 6:
            filtered = SONGS_DB[:]

    random.shuffle(filtered)
    selected = filtered[:12]

    # Compute match percentage based on how many filters matched
    max_score = 0
    if req.artists:
        max_score += 25
    if req.languages:
        max_score += 35
    if req.era:
        max_score += 20
    if req.mood:
        max_score += 20

    output = []
    for song in selected:
        score = 0
        if req.artists and artist_matches(song["artist"], req.artists):
            score += 25
        if req.languages and song["language"] in req.languages:
            score += 35
        if req.era and req.era in ERA_RANGES:
            lo, hi = ERA_RANGES[req.era]
            if lo <= song["year"] <= hi:
                score += 20
        if req.mood and req.mood in song.get("moods", []):
            score += 20

        match_pct = int(60 + (score / max_score * 35)) if max_score > 0 else 85
        match_pct = min(99, max(55, match_pct))

        # Small random flip so same query gives slight variety
        match_pct += random.randint(-2, 3)
        match_pct = min(99, max(55, match_pct))

        output.append({
            "title": song["title"],
            "artist": song["artist"],
            "cover": song["cover"],
            "language": song["language"],
            "year": song["year"],
            "mood_match": match_pct,
        })

    mood_text = f"a{'n' if req.mood in ['energetic', 'anxious'] else ''} {req.mood} mood" if req.mood else "your mood"
    lang_text = ", ".join(req.languages) if req.languages else "various languages"
    artist_text = f"artists like {', '.join(req.artists[:3])}" if req.artists else "your favorite artists"
    era_text = f" from the {req.era} era" if req.era else ""
    count_high = sum(1 for s in output if s["mood_match"] >= 85)

    insight = (
        f"We selected {len(output)} songs for {mood_text}{era_text} in {lang_text}, "
        f"featuring {artist_text}. "
        f"{count_high} of these tracks are an excellent match, "
        f"ensuring a personalized listening experience."
    )

    return RecommendationResponse(songs=output, insight=insight)
