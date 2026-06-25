"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Play, Clock, Music, Trash2, Sparkles } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import SimilarPlaylists from "@/components/SimilarPlaylists"
import { api, PlaylistData } from "@/lib/api"

const moodEmojis: Record<string, string> = {
  happy: "😊", sad: "😔", angry: "😠", energetic: "⚡", romantic: "❤️",
  stressed: "😣", anxious: "😰", excited: "🎉", confident: "💪",
  lonely: "🌙", tired: "😴", nervous: "😬",
}

export default function PlaylistsPage() {
  const [playlists, setPlaylists] = useState<PlaylistData[]>([])

  useEffect(() => {
    api.playlists
      .list()
      .then(setPlaylists)
      .catch(() => {})
  }, [])

  const handleDelete = (id: number) => {
    api.playlists.delete(id).then(() => {
      setPlaylists((prev) => prev.filter((p) => p.id !== id))
    }).catch(() => {})
  }
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white">
                  Your Playlists
                </h1>
                <p className="text-text-secondary mt-2">
                  All your generated playlists in one place
                </p>
              </div>
              <Button className="group w-fit">
                <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                Create New Playlist
              </Button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {playlists.map((pl, i) => (
              <motion.div
                key={pl.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden hover:border-primary/30 transition-all duration-500"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-purple/20 flex items-center justify-center text-2xl">
                      {moodEmojis[pl.mood] || "🎵"}
                    </div>
                    <button
                      onClick={() => handleDelete(pl.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-2 rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="font-semibold text-white mb-2 group-hover:text-primary transition-colors">
                    {pl.name}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-text-secondary mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(pl.created_at).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Music className="w-3 h-3" />
                      {pl.song_count} songs
                    </span>
                  </div>
                  <Badge variant="default" className="text-xs">
                    {pl.mood.charAt(0).toUpperCase() + pl.mood.slice(1)}
                  </Badge>
                </div>
                <div className="px-6 pb-6 pt-0">
                  <Button variant="secondary" size="sm" className="w-full group/btn">
                    <Play className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform" />
                    Play All
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          <SimilarPlaylists />
        </div>
      </main>
      <Footer />
    </>
  )
}
