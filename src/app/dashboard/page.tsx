"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Music,
  Heart,
  Globe,
  User,
  TrendingUp,
  BarChart3,
  PieChart,
  CalendarDays,
} from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import StatsCard from "@/components/StatsCard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { api, StatsData, DashboardData } from "@/lib/api"

const defaultStats: StatsData = {
  total_playlists: 12,
  favorite_mood: "Energetic",
  favorite_language: "English",
  favorite_artist: "AP Dhillon",
}

const defaultDash: DashboardData = {
  mood_distribution: [
    { label: "Happy", value: 35 }, { label: "Energetic", value: 25 },
    { label: "Sad", value: 15 }, { label: "Romantic", value: 12 },
    { label: "Excited", value: 8 }, { label: "Stressed", value: 5 },
  ],
  language_distribution: [
    { label: "English", value: 40 }, { label: "Punjabi", value: 25 },
    { label: "Hindi", value: 20 }, { label: "Korean", value: 10 },
    { label: "Spanish", value: 5 },
  ],
  top_artists: [
    { name: "AP Dhillon", value: 28 }, { name: "Diljit Dosanjh", value: 22 },
    { name: "Taylor Swift", value: 18 }, { name: "Arijit Singh", value: 15 },
    { name: "The Weeknd", value: 12 }, { name: "Dua Lipa", value: 10 },
  ],
  monthly_usage: [
    { month: "Jan", playlists: 3 }, { month: "Feb", playlists: 5 },
    { month: "Mar", playlists: 2 }, { month: "Apr", playlists: 7 },
    { month: "May", playlists: 4 }, { month: "Jun", playlists: 8 },
  ],
}

const moodColors: Record<string, string> = {
  Happy: "#F59E0B", Energetic: "#10B981", Sad: "#6366F1",
  Romantic: "#EC4899", Excited: "#3B82F6", Stressed: "#F97316",
  Angry: "#EF4444", Confident: "#14B8A6", Lonely: "#1D4ED8",
  Tired: "#6B7280", Nervous: "#D97706", Anxious: "#8B5CF6",
}

const langColors: Record<string, string> = {
  English: "#3B82F6", Punjabi: "#8B5CF6", Hindi: "#F59E0B",
  Korean: "#EC4899", Spanish: "#10B981", Haryanvi: "#EF4444",
  Tamil: "#F97316", Telugu: "#6366F1", Marathi: "#14B8A6",
  Bengali: "#EC4899", French: "#1D4ED8", Japanese: "#D97706",
  Arabic: "#10B981",
}

function BarChart({ data, color = "#1DB954" }: { data: { label: string; value: number; color?: string }[]; color?: string }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="flex items-end gap-2 h-40">
      {data.map((item) => (
        <div key={item.label} className="flex-1 flex flex-col items-center gap-2">
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: `${(item.value / max) * 100}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full rounded-lg"
            style={{ background: item.color || color }}
          />
          <span className="text-[10px] text-text-secondary text-center truncate w-full">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  )
}

function HorizontalBarChart({ data }: { data: { name: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <div key={item.name} className="space-y-1">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">{item.name}</span>
            <span className="text-white font-medium">{item.value}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(item.value / max) * 100}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-primary to-purple"
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function DashboardPage() {
  const [stats, setStats] = useState<StatsData>(defaultStats)
  const [dash, setDash] = useState<DashboardData>(defaultDash)

  useEffect(() => {
    api.dashboard.stats().then(setStats).catch(() => {})
    api.dashboard.analytics().then(setDash).catch(() => {})
  }, [])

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
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Dashboard</h1>
            <p className="text-text-secondary mt-2">Your music listening statistics and analytics</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <StatsCard
              label="Total Playlists"
              value={stats.total_playlists}
              icon={<Music className="w-5 h-5" />}
              color="primary"
              index={0}
            />
            <StatsCard
              label="Favorite Mood"
              value={stats.favorite_mood}
              icon={<Heart className="w-5 h-5" />}
              color="pink"
              index={1}
            />
            <StatsCard
              label="Favorite Artist"
              value={stats.favorite_artist}
              icon={<User className="w-5 h-5" />}
              color="purple"
              index={2}
            />
            <StatsCard
              label="Favorite Language"
              value={stats.favorite_language}
              icon={<Globe className="w-5 h-5" />}
              color="blue"
              index={3}
            />
          </div>

          <Tabs defaultValue="moods" className="mb-10">
            <TabsList>
              <TabsTrigger value="moods" className="flex items-center gap-2">
                <PieChart className="w-4 h-4" />
                Mood Distribution
              </TabsTrigger>
              <TabsTrigger value="languages" className="flex items-center gap-2">
                <Globe className="w-4 h-4" />
                Languages
              </TabsTrigger>
              <TabsTrigger value="artists" className="flex items-center gap-2">
                <User className="w-4 h-4" />
                Top Artists
              </TabsTrigger>
              <TabsTrigger value="monthly" className="flex items-center gap-2">
                <CalendarDays className="w-4 h-4" />
                Monthly Usage
              </TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="moods">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      Mood Distribution
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BarChart data={dash.mood_distribution.map((d) => ({ ...d, color: moodColors[d.label] || "#1DB954" }))} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="languages">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Globe className="w-5 h-5 text-primary" />
                      Most Selected Languages
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BarChart data={dash.language_distribution.map((d) => ({ ...d, color: langColors[d.label] || "#8B5CF6" }))} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="artists">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <User className="w-5 h-5 text-primary" />
                      Favorite Artists
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <HorizontalBarChart data={dash.top_artists} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="monthly">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Monthly Playlist Usage
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <BarChart data={dash.monthly_usage.map((d) => ({ label: d.month, value: d.playlists }))} color="#8B5CF6" />
                  </CardContent>
                </Card>
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </main>
      <Footer />
    </>
  )
}
