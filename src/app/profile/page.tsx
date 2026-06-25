"use client"

import { motion } from "framer-motion"
import { Settings, Edit3, Music, Calendar, MapPin } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

export default function ProfilePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="relative">
                <Avatar className="w-24 h-24 ring-4 ring-primary/20">
                  <AvatarImage src="https://api.dicebear.com/9.x/avataaars/svg?seed=moodify" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-black hover:bg-primary-dark transition-colors">
                  <Edit3 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-center sm:text-left flex-1">
                <h1 className="text-3xl font-bold text-white">Guest User</h1>
                <p className="text-text-secondary mt-1">guest@moodify.app</p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-4 text-sm text-text-secondary">
                  <span className="flex items-center gap-1.5">
                    <Music className="w-4 h-4" />
                    12 Playlists
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    Joined June 2025
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4" />
                    Music Lover
                  </span>
                </div>
              </div>
              <Button variant="secondary" className="flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Settings
              </Button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {[
              { label: "Total Playlists", value: "12", sub: "+2 this month" },
              { label: "Songs Liked", value: "47", sub: "Across all playlists" },
              { label: "Listening Time", value: "28h", sub: "This month" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 text-center"
              >
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-sm text-text-secondary mt-1">{stat.label}</div>
                <div className="text-xs text-primary mt-1">{stat.sub}</div>
              </motion.div>
            ))}
          </div>

          <Card>
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-white mb-4">About</h2>
              <p className="text-text-secondary text-sm leading-relaxed">
                Music enthusiast who loves discovering new songs based on mood and preferences.
                Using Moodify to find the perfect soundtrack for every moment.
              </p>
              <div className="mt-6 pt-6 border-t border-white/5">
                <h3 className="text-sm font-semibold text-white mb-3">Preferences</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-text-secondary">Preferred Mood:</span>
                    <span className="text-white ml-2">Energetic</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Top Language:</span>
                    <span className="text-white ml-2">English</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Favorite Era:</span>
                    <span className="text-white ml-2">New Releases</span>
                  </div>
                  <div>
                    <span className="text-text-secondary">Top Artist:</span>
                    <span className="text-white ml-2">AP Dhillon</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </>
  )
}
