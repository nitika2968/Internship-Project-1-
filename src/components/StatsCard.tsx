"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  label: string
  value: string | number
  icon: React.ReactNode
  color?: string
  index?: number
}

export default function StatsCard({ label, value, icon, color = "primary", index = 0 }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 transition-all duration-300 group cursor-default",
        `hover:border-${color}/30`
      )}
    >
      <div
        className={cn(
          "absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-10 transition-opacity duration-300 group-hover:opacity-20",
          color === "primary" && "bg-primary",
          color === "purple" && "bg-purple",
          color === "blue" && "bg-blue",
          color === "pink" && "bg-pink-500"
        )}
      />
      <div className="relative z-10">
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
            color === "primary" && "bg-primary/20 text-primary",
            color === "purple" && "bg-purple/20 text-purple",
            color === "blue" && "bg-blue/20 text-blue",
            color === "pink" && "bg-pink-500/20 text-pink-500"
          )}
        >
          {icon}
        </div>
        <div className="text-2xl font-bold text-white mb-1">{value}</div>
        <div className="text-sm text-text-secondary">{label}</div>
      </div>
    </motion.div>
  )
}
