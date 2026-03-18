"use client"

import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, CircleDashed, Terminal, Cpu, ShieldAlert, BrainCircuit, Activity, LayoutList } from "lucide-react"
import { useEffect, useState } from "react"

const steps = [
  { text: "Connecting to repository node...", icon: Terminal },
  { text: "Constructing AST code structure map...", icon: LayoutList },
  { text: "Detecting nested algorithmic patterns...", icon: Cpu },
  { text: "Engaging neural complexity logic...", icon: Activity },
  { text: "Executing security vulnerability scanner...", icon: ShieldAlert },
  { text: "Generating agentic reasoning nodes...", icon: BrainCircuit },
]

export default function LoadingOverlay({ isVisible, activeStep }: { isVisible: boolean, activeStep: number }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (isVisible) {
      setProgress((activeStep / (steps.length - 1)) * 100)
    } else {
      setProgress(0)
    }
  }, [activeStep, isVisible])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-8 backdrop-blur-[60px] bg-black/60"
        >
           {/* Cinematic Radial Glow */}
           <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15)_0%,transparent_60%)] -z-10" />
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 blur-[200px] rounded-full animate-pulse-glow" />

           <div className="max-w-xl w-full space-y-12">
              <header className="text-center space-y-4">
                 <motion.div
                   initial={{ scale: 0.8, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   className="inline-block p-4 rounded-3xl bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-4"
                 >
                    <CircleDashed className="animate-spin" size={48} />
                 </motion.div>
                 <h2 className="text-4xl font-black text-white tracking-tighter uppercase">Initializing Deep Neural Audit</h2>
                 <p className="text-gray-500 uppercase tracking-widest text-[0.65rem] font-black">Our high-performance agent nodes are traversing cross-module code source context.</p>
              </header>

              {/* Progress Bar Node */}
              <div className="space-y-3">
                 <div className="flex justify-between text-[0.6rem] font-black text-gray-500 uppercase tracking-widest px-1">
                    <span>Audit Pipeline</span>
                    <span>{Math.round(progress)}% Complete</span>
                 </div>
                 <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                       initial={{ width: 0 }}
                       animate={{ width: `${progress}%` }}
                       className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                    />
                 </div>
              </div>

              {/* Step Tracking Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {steps.map((step, idx) => {
                    const isCompleted = idx < activeStep
                    const isActive = idx === activeStep
                    
                    return (
                       <motion.div
                          key={step.text}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ 
                             opacity: isActive || isCompleted ? 1 : 0.3, 
                             scale: isActive ? 1.05 : 1,
                             backgroundColor: isActive ? 'rgba(59,130,246,0.1)' : 'rgba(255,255,255,0.02)'
                          }}
                          className={`flex items-center gap-4 p-5 rounded-3xl border transition-all duration-700 ${
                             isActive ? 'border-blue-500/50 shadow-2xl' : 'border-white/5'
                          }`}
                       >
                          <div className={`shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center border ${
                             isCompleted ? 'bg-green-500/10 border-green-500/20 text-green-400' : 
                             isActive ? 'bg-blue-600/20 border-blue-500/50 text-blue-400 animate-pulse' : 
                             'bg-white/5 border-white/5 text-gray-600'
                          }`}>
                             {isCompleted ? <CheckCircle2 size={20} /> : <step.icon size={20} />}
                          </div>
                          <span className={`text-[0.65rem] font-extrabold uppercase tracking-tight ${
                             isActive ? 'text-white' : isCompleted ? 'text-green-500/70' : 'text-gray-700'
                          }`}>
                             {step.text}
                          </span>
                       </motion.div>
                    )
                 })}
              </div>

              <div className="pt-8 text-center flex items-center justify-center gap-4">
                 <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                 <span className="text-[0.55rem] font-black text-gray-600 uppercase tracking-[0.4em]">Autonomous Reasoning Node v4.2.0-Alpha.74</span>
              </div>
           </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
