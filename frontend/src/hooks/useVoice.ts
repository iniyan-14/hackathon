"use client"

import { useCallback } from "react"

export function useVoice() {
  const speak = useCallback((text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return

    const synth = window.speechSynthesis
    synth.cancel() // Stop any previous speech

    const utterance = new SpeechSynthesisUtterance(text)
    
    // Select a premium sounding voice if available
    const voices = synth.getVoices()
    const premiumVoice = voices.find(v => (v.name.includes("Google") || v.name.includes("Natural")) && v.lang.startsWith("en")) 
    if (premiumVoice) utterance.voice = premiumVoice

    utterance.pitch = 0.95 // Slightly lower for a "system" feel
    utterance.rate = 1.05  // Slightly faster for an "elite" agent feel
    utterance.volume = 0.8 / 2 // Not too loud

    synth.speak(utterance)
  }, [])

  return { speak }
}
