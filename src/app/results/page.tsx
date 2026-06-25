"use client"

import { Suspense, useState, useEffect, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Sparkles, Heart, Disc, Music } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import PlaylistCard from "@/components/PlaylistCard"
import InsightCard from "@/components/InsightCard"
import SimilarPlaylists from "@/components/SimilarPlaylists"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { api, MoodData, EraData, SongData } from "@/lib/api"
import { moods as fallbackMoods, eras as fallbackEras, sampleSongs as fallbackSongs } from "@/lib/utils"
import { openPlaylistInSpotify } from "@/lib/spotify"

function ResultsContent() {
  const searchParams = useSearchParams()
  const mood = searchParams.get("mood") || "happy"
  const languages = useMemo(() => searchParams.get("languages")?.split(",") || ["English"], [searchParams])
  const era = searchParams.get("era") || "new"
  const artists = useMemo(() => searchParams.get("artists")?.split(",") || [], [searchParams])

  const [moodsList, setMoodsList] = useState<MoodData[]>(fallbackMoods.map((m, i) => ({ id: i + 1, ...m })))
  const [erasList, setErasList] = useState<EraData[]>(fallbackEras.map((e, i) => ({ id: i + 1, ...e })))
  const [songs, setSongs] = useState<SongData[]>(fallbackSongs.map((s) => ({ mood_match: s.moodMatch, title: s.title, artist: s.artist, cover: s.cover, language: s.language, year: s.year })))
  const [insight, setInsight] = useState("")

  useEffect(() => {
    api.moods.list().then(setMoodsList).catch(() => {})
    api.eras.list().then(setErasList).catch(() => {})
    api.recommendations
      .create({ mood, languages, era, artists })
      .then((res) => {
        setSongs(res.songs)
        setInsight(res.insight)
      })
      .catch(() => {})
  }, [mood, languages, era, artists])

  const moodData = moodsList.find((m) => m.value === mood)
  const eraData = erasList.find((e) => e.value === era)

  return (
    <main className="flex-1 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Sparkles className="w-4 h-4" />
            AI-Generated Playlist
          </motion.div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Your Personalized Playlist is Ready
          </h1>
          <p className="text-lg text-text-secondary max-w-xl mx-auto">
            Created specifically for your mood and preferences
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-6">
              <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                <Disc className="w-4 h-4 text-primary" />
                Mood Summary
              </h3>
              <div className="flex flex-wrap gap-3">
                {moodData && (
                  <Badge variant="default" className="text-sm px-4 py-2">
                    {moodData.emoji} {moodData.label}
                  </Badge>
                )}
                {languages.map((lang) => (
                  <Badge key={lang} variant="secondary" className="text-sm px-4 py-2">
                    {lang}
                  </Badge>
                ))}
                {eraData && (
                  <Badge variant="purple" className="text-sm px-4 py-2">
                    {eraData.emoji} {eraData.label}
                  </Badge>
                )}
                {artists.slice(0, 3).map((artist) => (
                  <Badge key={artist} variant="blue" className="text-sm px-4 py-2">
                    {artist}
                  </Badge>
                ))}
                {artists.length > 3 && (
                  <Badge variant="secondary" className="text-sm px-4 py-2">
                    +{artists.length - 3}
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <Button
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-6 rounded-full text-lg shadow-lg shadow-green-500/25 gap-3"
            onClick={() => openPlaylistInSpotify(songs)}
          >
            <Music className="w-5 h-5" />
            Listen on Spotify
          </Button>
        </motion.div>

        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">
              Recommended Songs
            </h2>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <Heart className="w-4 h-4" />
              <span>{songs.length} tracks</span>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {songs.map((song, i) => (
              <PlaylistCard key={song.title} {...song} index={i} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <InsightCard
            text={insight}
            mood={mood}
            languages={languages}
            era={era}
            artists={artists}
          />
        </section>

        <section className="mb-12">
          <SimilarPlaylists />
        </section>

        <section>
          <h2 className="text-2xl font-bold text-white mb-6">
            Your Listening Stats
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Playlists Generated", value: "12", icon: Sparkles, color: "primary" },
              { label: "Favorite Mood", value: moodData?.label || "N/A", icon: Heart, color: "pink" },
              { label: "Top Language", value: languages[0] || "N/A", icon: Disc, color: "purple" },
              { label: "Total Tracks", value: `${songs.length}`, icon: Heart, color: "blue" },
            ].map((stat, i) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5"
                >
                  <div className={`w-10 h-10 rounded-xl bg-${stat.color}/20 text-${stat.color} flex items-center justify-center mb-3`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-text-secondary mt-1">{stat.label}</div>
                </motion.div>
              )
            })}
          </div>
        </section>
      </div>
    </main>
  )
}

export default function ResultsPage() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 pt-24 pb-16 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              <p className="text-text-secondary">Loading results...</p>
            </div>
          </main>
        }
      >
        <ResultsContent />
      </Suspense>
      <Footer />
    </>
  )
}
