"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface MoodCardProps {
  emoji: string
  label: string
  value: string
  selected: boolean
  onClick: () => void
  index: number
}

export default function MoodCard({ emoji, label, selected, onClick, index }: MoodCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={cn(
        "relative group flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all duration-300 cursor-pointer",
        selected
          ? "bg-primary/15 border-primary/50 shadow-lg shadow-primary/10"
          : "bg-white/5 border-white/10 hover:bg-white/[0.08] hover:border-white/20"
      )}
    >
      {selected && (
        <motion.div
          layoutId="mood-glow"
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 to-purple/20 blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
      <span className="text-4xl sm:text-5xl relative z-10">{emoji}</span>
      <span
        className={cn(
          "text-sm font-medium relative z-10 transition-colors duration-300",
          selected ? "text-white" : "text-text-secondary group-hover:text-white"
        )}
      >
        {label}
      </span>
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center"
        >
          <svg className="w-3.5 h-3.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
      )}
    </motion.button>
  )
}
