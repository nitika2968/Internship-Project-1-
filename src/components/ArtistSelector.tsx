"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X, Plus, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { api, ArtistData } from "@/lib/api"
import { popularArtists as fallbackArtists } from "@/lib/utils"

interface ArtistSelectorProps {
  selected: string[]
  onChange: (artists: string[]) => void
  selectedLanguages?: string[]
  selectedMood?: string
  selectedEra?: string
}

export default function ArtistSelector({ selected, onChange, selectedLanguages, selectedMood, selectedEra }: ArtistSelectorProps) {
  const [search, setSearch] = useState("")
  const [customArtist, setCustomArtist] = useState("")
  const [showCustomInput, setShowCustomInput] = useState(false)
  const [artists, setArtists] = useState<ArtistData[]>(fallbackArtists.map((a, i) => ({ id: i + 1, ...a })))

  useEffect(() => {
    api.artists.list(selectedLanguages, selectedMood, selectedEra).then(setArtists).catch(() => {})
  }, [selectedLanguages, selectedMood, selectedEra])

  const categories = [...new Set(artists.map((a) => a.category))]

  const filtered = artists.filter((a) =>
    a.name.toLowerCase().includes(search.toLowerCase())
  )

  const grouped = categories.map((cat) => ({
    category: cat,
    artists: filtered.filter((a) => a.category === cat),
  }))

  const toggle = (name: string) => {
    if (selected.includes(name)) {
      onChange(selected.filter((a) => a !== name))
    } else {
      onChange([...selected, name])
    }
  }

  const addCustom = () => {
    const name = customArtist.trim()
    if (name && !selected.includes(name)) {
      onChange([...selected, name])
      setCustomArtist("")
      setShowCustomInput(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search artists..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all duration-300"
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowCustomInput(!showCustomInput)}
          className="flex items-center gap-2 px-4 h-12 rounded-xl bg-white/5 border border-white/10 text-text-secondary hover:text-white hover:bg-white/[0.08] transition-all duration-300 text-sm font-medium whitespace-nowrap"
        >
          <Plus className="w-4 h-4" />
          Add Custom
        </motion.button>
      </div>

      <AnimatePresence>
        {showCustomInput && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="flex gap-3 overflow-hidden"
          >
            <input
              type="text"
              placeholder="Enter artist name..."
              value={customArtist}
              onChange={(e) => setCustomArtist(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addCustom()}
              className="flex-1 h-11 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
            />
            <button
              onClick={addCustom}
              className="px-6 h-11 rounded-xl bg-primary text-black font-medium hover:bg-primary-dark transition-all duration-300"
            >
              Add
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2">
        {grouped.map(
          (group) =>
            group.artists.length > 0 && (
              <div key={group.category}>
                <h4 className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {group.artists.map((artist, i) => {
                    const isSelected = selected.includes(artist.name)
                    return (
                      <motion.button
                        key={artist.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.02 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggle(artist.name)}
                        className={cn(
                          "inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-300",
                          isSelected
                            ? "bg-primary/20 border-primary/50 text-primary"
                            : "bg-white/5 border-white/10 text-text-secondary hover:text-white hover:bg-white/[0.08] hover:border-white/20"
                        )}
                      >
                        <User className="w-3.5 h-3.5" />
                        {artist.name}
                      </motion.button>
                    )
                  })}
                </div>
              </div>
            )
        )}
      </div>

      {selected.length > 0 && (
        <div className="pt-4 border-t border-white/5">
          <p className="text-xs text-text-secondary mb-3">
            Selected Artists ({selected.length}):
          </p>
          <div className="flex flex-wrap gap-2">
            {selected.map((artist) => (
              <span
                key={artist}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple/15 text-purple text-xs font-medium"
              >
                {artist}
                <button
                  onClick={() => toggle(artist)}
                  className="hover:text-white transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
