"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Music } from "lucide-react"

const loadingMessages = [
  "Analyzing your mood...",
  "Finding songs that match your vibe...",
  "Building your personalized playlist...",
  "Almost there...",
]

export default function AILoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev < loadingMessages.length - 1) return prev + 1
        return prev
      })
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete()
    }, 10000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-50 bg-bg/95 backdrop-blur-xl flex items-center justify-center">
      <div className="max-w-md mx-auto px-4 text-center">
        <div className="relative mb-12">
          <motion.div
            className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-primary via-purple to-blue p-1"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-full h-full rounded-full bg-bg flex items-center justify-center">
              <Music className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/30"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-[-10px] rounded-full border border-purple/20"
            animate={{ scale: [1, 1.15, 1], opacity: [0.2, 0, 0.2] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          />
        </div>

        <div className="flex items-center justify-center gap-1 mb-8">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="w-1.5 rounded-full bg-gradient-to-t from-primary to-purple"
              animate={{
                height: [8, 32, 8],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden mb-6">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary via-purple to-blue"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 10, ease: "easeInOut" }}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-lg text-text-secondary font-medium"
          >
            {loadingMessages[messageIndex]}
          </motion.p>
        </AnimatePresence>

        <motion.div
          className="mt-8 flex justify-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {loadingMessages.map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                i <= messageIndex ? "bg-primary" : "bg-white/20"
              }`}
            />
          ))}
        </motion.div>
      </div>
    </div>
  )
}
