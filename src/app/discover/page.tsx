"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ProgressStepper from "@/components/ProgressStepper"
import MoodCard from "@/components/MoodCard"
import LanguageSelector from "@/components/LanguageSelector"
import ArtistSelector from "@/components/ArtistSelector"
import AILoadingScreen from "@/components/AILoadingScreen"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { moods as fallbackMoods, eras as fallbackEras } from "@/lib/utils"
import { api, MoodData, EraData } from "@/lib/api"
import { cn } from "@/lib/utils"

export default function DiscoverPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [mood, setMood] = useState<string>("")
  const [languages, setLanguages] = useState<string[]>([])
  const [era, setEra] = useState<string>("")
  const [artists, setArtists] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [apiMoods, setApiMoods] = useState<MoodData[]>([])
  const [apiEras, setApiEras] = useState<EraData[]>([])

  useEffect(() => {
    api.moods.list().then(setApiMoods).catch(() => setApiMoods([]))
    api.eras.list().then(setApiEras).catch(() => setApiEras([]))
  }, [])

  const moodsList: MoodData[] = apiMoods.length > 0 ? apiMoods : fallbackMoods.map((m, i) => ({ id: i + 1, ...m }))
  const erasList: EraData[] = apiEras.length > 0 ? apiEras : fallbackEras.map((e, i) => ({ id: i + 1, ...e }))

  const handleNext = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setStep((prev) => Math.min(prev + 1, 5))
  }

  const handleBack = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
    setStep((prev) => Math.max(prev - 1, 1))
  }

  const handleGenerate = () => {
    setLoading(true)
  }

  const handleLoadingComplete = () => {
    const params = new URLSearchParams({
      mood,
      languages: languages.join(","),
      era,
      artists: artists.join(","),
    })
    router.push(`/results?${params.toString()}`)
  }

  const canProceed = () => {
    switch (step) {
      case 1: return mood !== ""
      case 2: return languages.length > 0
      case 3: return era !== ""
      case 4: return artists.length > 0
      default: return true
    }
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <ProgressStepper currentStep={step} />

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="text-center space-y-3">
                  <motion.h2
                    className="text-3xl sm:text-4xl font-bold text-white"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    How are you feeling right now?
                  </motion.h2>
                  <p className="text-text-secondary">Select the mood that best describes your current vibe</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {moodsList.map((m, i) => (
                    <MoodCard
                      key={m.value}
                      emoji={m.emoji}
                      label={m.label}
                      value={m.value}
                      selected={mood === m.value}
                      onClick={() => setMood(m.value)}
                      index={i}
                    />
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="text-center space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold text-white">
                    What type of music would you like to listen to?
                  </h2>
                  <p className="text-text-secondary">
                    Select one or more languages or origins
                  </p>
                </div>
                <LanguageSelector selected={languages} onChange={setLanguages} />
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="text-center space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold text-white">
                    What type of songs do you prefer?
                  </h2>
                  <p className="text-text-secondary">Choose your preferred music era</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {erasList.map((e, i) => (
                    <motion.button
                      key={e.value}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1, duration: 0.4 }}
                      whileHover={{ scale: 1.03, y: -4 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setEra(e.value)}
                      className={cn(
                        "relative group text-left p-6 rounded-2xl border transition-all duration-300",
                        era === e.value
                          ? "bg-primary/15 border-primary/50 shadow-lg shadow-primary/10"
                          : "bg-white/5 border-white/10 hover:bg-white/[0.08] hover:border-white/20"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{e.emoji}</span>
                        <div>
                          <h3 className="font-semibold text-white">{e.label}</h3>
                          <p className="text-xs text-text-secondary mt-1">{e.years}</p>
                        </div>
                      </div>
                      {era === e.value && (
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
                  ))}
                </div>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="text-center space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold text-white">
                    Select your favorite artists
                  </h2>
                  <p className="text-text-secondary">Pick the artists you love or add your own</p>
                </div>
                <ArtistSelector selected={artists} onChange={setArtists} selectedLanguages={languages} selectedMood={mood} selectedEra={era} />
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="space-y-8"
              >
                <div className="text-center space-y-3">
                  <h2 className="text-3xl sm:text-4xl font-bold text-white">
                    Ready for your personalized playlist?
                  </h2>
                  <p className="text-text-secondary">
                    Review your preferences and let AI work its magic
                  </p>
                </div>

                <Card className="max-w-xl mx-auto">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-white/5">
                      <span className="text-text-secondary text-sm">Mood</span>
                      <span className="text-white font-medium capitalize">
                        {moodsList.find((m) => m.value === mood)?.emoji} {mood}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-white/5">
                      <span className="text-text-secondary text-sm">Languages</span>
                      <span className="text-white font-medium">{languages.join(", ")}</span>
                    </div>
                    <div className="flex items-center justify-between py-3 border-b border-white/5">
                      <span className="text-text-secondary text-sm">Era</span>
                      <span className="text-white font-medium capitalize">
                        {erasList.find((e) => e.value === era)?.emoji}{" "}
                        {erasList.find((e) => e.value === era)?.label}
                      </span>
                    </div>
                    <div className="flex items-center justify-between py-3">
                      <span className="text-text-secondary text-sm">Artists</span>
                      <span className="text-white font-medium">{artists.join(", ")}</span>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-center">
                  <Button
                    size="lg"
                    onClick={handleGenerate}
                    className="group relative overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Generate My Playlist
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple to-blue opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-between mt-10 max-w-xl mx-auto">
            {step > 1 ? (
              <Button variant="ghost" onClick={handleBack} className="group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back
              </Button>
            ) : (
              <div />
            )}
            {step < 5 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="group"
              >
                Continue
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            ) : null}
          </div>
        </div>
      </main>
      <Footer />

      {loading && <AILoadingScreen onComplete={handleLoadingComplete} />}
    </>
  )
}
