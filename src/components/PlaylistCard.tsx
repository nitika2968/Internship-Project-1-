"use client"

import { motion } from "framer-motion"
import { Play, Heart, Plus, Share2, Music } from "lucide-react"
import { cn } from "@/lib/utils"
import { getSpotifySongUrl } from "@/lib/spotify"

interface PlaylistCardProps {
  title: string
  artist: string
  cover: string
  language: string
  year: number
  moodMatch?: number
  mood_match?: number
  index: number
}

export default function PlaylistCard(props: PlaylistCardProps) {
  const { title, artist, cover, language, year, index } = props
  const match = props.moodMatch ?? props.mood_match ?? 0
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.01 }}
      className="group relative bg-white/5 rounded-2xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-500"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={cover}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
          <motion.a
            href={getSpotifySongUrl(title, artist)}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-lg shadow-green-500/30"
          >
            <Music className="w-6 h-6 text-white" />
          </motion.a>
        </div>
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
          <button className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary/80 transition-all duration-300">
            <Heart className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary/80 transition-all duration-300">
            <Plus className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary/80 transition-all duration-300">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute bottom-3 left-3">
          <span
            className={cn(
              "px-2.5 py-1 rounded-lg text-xs font-medium backdrop-blur-sm",
              match >= 90
                ? "bg-primary/30 text-primary border border-primary/30"
                : match >= 80
                ? "bg-blue/30 text-blue border border-blue/30"
                : "bg-purple/30 text-purple border border-purple/30"
            )}
          >
            {match}% Match
          </span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-sm text-white truncate group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-xs text-text-secondary mt-1 truncate">{artist}</p>
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
          <span className="text-[11px] px-2 py-0.5 rounded-md bg-white/5 text-text-secondary font-medium">
            {language}
          </span>
          <span className="text-[11px] text-text-secondary">{year}</span>
        </div>
      </div>
    </motion.div>
  )
}
