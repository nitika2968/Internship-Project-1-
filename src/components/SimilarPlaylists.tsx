"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { similarPlaylists } from "@/lib/utils"

export default function SimilarPlaylists() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-white mb-6">Similar Playlists</h2>
      <div className="flex flex-wrap gap-3">
        {similarPlaylists.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
          >
            <Link
              href="/discover"
              className={cn(
                "inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border transition-all duration-300 hover:scale-105 hover:shadow-lg",
                "bg-white/5 border-white/10 text-text-secondary hover:text-white hover:bg-white/[0.08] hover:border-white/20"
              )}
            >
              <span className="text-lg">{item.emoji}</span>
              {item.label}
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
