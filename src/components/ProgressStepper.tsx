"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  { label: "Mood", step: 1 },
  { label: "Language", step: 2 },
  { label: "Era", step: 3 },
  { label: "Artists", step: 4 },
  { label: "Generate", step: 5 },
]

interface ProgressStepperProps {
  currentStep: number
}

export default function ProgressStepper({ currentStep }: ProgressStepperProps) {
  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-8">
      <div className="relative flex items-center justify-between">
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-purple to-blue"
            initial={{ width: "0%" }}
            animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>

        {steps.map((s) => {
          const isCompleted = currentStep > s.step
          const isCurrent = currentStep === s.step
          return (
            <div key={s.step} className="relative flex flex-col items-center">
              <motion.div
                className={cn(
                  "relative z-10 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-500",
                  isCompleted
                    ? "bg-primary border-primary text-black"
                    : isCurrent
                    ? "border-primary bg-primary/20 text-primary"
                    : "border-white/20 bg-white/5 text-text-secondary"
                )}
                animate={{
                  scale: isCurrent ? 1.15 : 1,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {isCompleted ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span>{s.step}</span>
                )}
                {isCurrent && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
              <span
                className={cn(
                  "mt-2 text-xs font-medium hidden sm:block transition-colors duration-300",
                  isCompleted
                    ? "text-primary"
                    : isCurrent
                    ? "text-white"
                    : "text-text-secondary"
                )}
              >
                {s.label}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
