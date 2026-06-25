"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { api } from "@/lib/api"
import { languages as fallbackLanguages } from "@/lib/utils"

interface LanguageSelectorProps {
  selected: string[]
  onChange: (languages: string[]) => void
}

export default function LanguageSelector({ selected, onChange }: LanguageSelectorProps) {
  const [search, setSearch] = useState("")
  const [langs, setLangs] = useState<string[]>(fallbackLanguages)

  useEffect(() => {
    api.languages.list().then((data) => setLangs(data.map((l) => l.name))).catch(() => {})
  }, [])

  const filtered = langs.filter((l) =>
    l.toLowerCase().includes(search.toLowerCase())
  )

  const toggle = (lang: string) => {
    if (selected.includes(lang)) {
      onChange(selected.filter((l) => l !== lang))
    } else {
      onChange([...selected, lang])
    }
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
        <input
          type="text"
          placeholder="Search languages..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all duration-300"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {filtered.map((lang, i) => {
          const isSelected = selected.includes(lang)
          return (
            <motion.button
              key={lang}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggle(lang)}
              className={cn(
                "px-5 py-2.5 rounded-xl text-sm font-medium border transition-all duration-300",
                isSelected
                  ? "bg-primary/20 border-primary/50 text-primary shadow-sm shadow-primary/10"
                  : "bg-white/5 border-white/10 text-text-secondary hover:text-white hover:bg-white/[0.08] hover:border-white/20"
              )}
            >
              {lang}
            </motion.button>
          )
        })}
      </div>

      {selected.length > 0 && (
        <div className="pt-4 border-t border-white/5">
          <p className="text-xs text-text-secondary mb-3">
            Selected ({selected.length}):
          </p>
          <div className="flex flex-wrap gap-2">
            {selected.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/15 text-primary text-xs font-medium"
              >
                {lang}
                <button onClick={() => toggle(lang)} className="hover:text-white transition-colors">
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
