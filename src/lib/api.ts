const API_BASE = "/api"

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

export interface MoodData {
  id: number
  emoji: string
  label: string
  value: string
  color: string
}

export interface LanguageData {
  id: number
  name: string
}

export interface EraData {
  id: number
  emoji: string
  label: string
  value: string
  years: string
}

export interface ArtistData {
  id: number
  name: string
  category: string
}

export interface SongData {
  title: string
  artist: string
  cover: string
  language: string
  year: number
  mood_match: number
}

export interface PlaylistData {
  id: number
  name: string
  mood: string
  languages: string
  era: string
  artists: string | null
  song_count: number
  created_at: string
  songs: SongData[]
}

export interface RecommendationResponse {
  songs: SongData[]
  insight: string
}

export interface StatsData {
  total_playlists: number
  favorite_mood: string
  favorite_language: string
  favorite_artist: string
}

export interface DashboardData {
  mood_distribution: { label: string; value: number }[]
  language_distribution: { label: string; value: number }[]
  top_artists: { name: string; value: number }[]
  monthly_usage: { month: string; playlists: number }[]
}

export const api = {
  moods: {
    list: () => fetchAPI<MoodData[]>("/moods"),
  },
  languages: {
    list: () => fetchAPI<LanguageData[]>("/languages"),
  },
  eras: {
    list: () => fetchAPI<EraData[]>("/eras"),
  },
  artists: {
    list: (languages?: string[], mood?: string, era?: string) => {
      const params = new URLSearchParams()
      if (languages?.length) params.set("languages", languages.join(","))
      if (mood) params.set("mood", mood)
      if (era) params.set("era", era)
      const qs = params.toString()
      return fetchAPI<ArtistData[]>(`/artists${qs ? `?${qs}` : ""}`)
    },
  },
  recommendations: {
    create: (data: { mood: string; languages: string[]; era: string; artists: string[] }) =>
      fetchAPI<RecommendationResponse>("/recommendations", {
        method: "POST",
        body: JSON.stringify(data),
      }),
  },
  playlists: {
    list: () => fetchAPI<PlaylistData[]>("/playlists"),
    get: (id: number) => fetchAPI<PlaylistData>(`/playlists/${id}`),
    create: (data: { name: string; mood: string; languages: string; era: string; artists?: string; songs: SongData[] }) =>
      fetchAPI<PlaylistData>("/playlists", {
        method: "POST",
        body: JSON.stringify(data),
      }),
    delete: (id: number) =>
      fetchAPI<{ message: string }>(`/playlists/${id}`, { method: "DELETE" }),
  },
  dashboard: {
    stats: () => fetchAPI<StatsData>("/dashboard/stats"),
    analytics: () => fetchAPI<DashboardData>("/dashboard/analytics"),
  },
}
