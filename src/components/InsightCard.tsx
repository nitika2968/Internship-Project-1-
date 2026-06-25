"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"

interface InsightCardProps {
  text?: string
  mood?: string
  languages?: string[]
  era?: string
  artists?: string[]
}

export default function InsightCard({ text, mood, languages, era, artists }: InsightCardProps) {
  const generateInsight = () => {
    const moodText = mood ? `a${["energetic", "anxious"].includes(mood) ? "n" : ""} ${mood} mood` : "your mood"
    const langText = languages && languages.length > 0 ? languages.join(", ") : "various languages"
    const eraText = era ? ` from the ${era} era` : ""
    const artistText = artists && artists.length > 0 ? `artists like ${artists.slice(0, 3).join(", ")}` : "your favorite artists"
    return `We selected these songs because you chose ${moodText}, ${langText} music,${eraText} and ${artistText}. These tracks feature carefully curated vibes that match your preferences.`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-purple/5 to-blue/10 p-6"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple/10 rounded-full blur-3xl" />
      <div className="relative z-10 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-purple flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/20">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white mb-2">AI Recommendation Insight</h3>
          <p className="text-sm text-text-secondary leading-relaxed">{text || generateInsight()}</p>
        </div>
      </div>
    </motion.div>
  )
}
