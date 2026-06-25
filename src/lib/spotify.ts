const SPOTIFY_LOGIN_URL =
  "https://accounts.spotify.com/en-GB/login?continue=https%3A%2F%2Fwww.spotify.com%2Fmx%2Faccount%2Foverview%2F"

export function spotifySearchUrl(query: string): string {
  const encoded = encodeURIComponent(query)
  return `https://open.spotify.com/search/${encoded}`
}

export function openSpotifySearch(query: string) {
  window.open(spotifySearchUrl(query), "_blank")
}

export function formatSpotifyQuery(title: string, artist: string): string {
  return `track:${title} artist:${artist}`
}

export function openPlaylistInSpotify(
  songs: { title: string; artist: string }[]
) {
  if (songs.length === 0) return
  const first = songs[0]
  const query = formatSpotifyQuery(first.title, first.artist)
  openSpotifySearch(query)
}

export function getSpotifySongUrl(title: string, artist: string): string {
  const query = formatSpotifyQuery(title, artist)
  return spotifySearchUrl(query)
}
