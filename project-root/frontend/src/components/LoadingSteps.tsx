"use client"

import { motion } from "framer-motion"
import { CheckCircle2, CircleDashed, Terminal, Cpu, Database, ShieldAlert, BrainCircuit, Activity, HardDrive, LayoutList } from "lucide-react"

const steps = [
  { text: "Initializing Neural Sandbox Node...", icon: Terminal },
  { text: "Executing AST-Traversed Parse Logic...", icon: LayoutList },
  { text: "Constructing Function-Level Context Map...", icon: Cpu },
  { text: "Scanning for High-Risk Security Signatures...", icon: ShieldAlert },
  { text: "Generating Agentic Rewrite Suggestions...", icon: BrainCircuit },
  { text: "Mapping Performance Scalability Graph...", icon: Activity }
]

export default function LoadingSteps({ activeStep }: { activeStep: number }) {
  return (
    <div className="max-w-md mx-auto space-y-4">
      {steps.map((step, idx) => {
        const isCompleted = idx < activeStep
        const isActive = idx === activeStep
        
        return (
          <motion.div
            key={step.text}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1, type: "spring", stiffness: 120 }}
            className={`flex items-center gap-5 p-5 rounded-[2rem] border transition-all duration-700 shadow-2xl ${
              isActive 
                ? "bg-blue-600/10 border-blue-500/50 text-white scale-[1.08] shadow-[0_0_40px_rgba(37,99,235,0.15)] backdrop-blur-xl" 
                : isCompleted 
                  ? "bg-green-500/10 border-green-500/30 text-green-400 opacity-60 grayscale-[0.5]"
                  : "bg-white/[0.03] border-white/5 text-gray-700 opacity-30 grayscale saturate-0"
            }`}
          >
            <div className="shrink-0 relative">
               {isCompleted ? (
                 <motion.div initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", damping: 10 }}>
                    <CheckCircle2 size={28} className="text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.4)]" />
                 </motion.div>
               ) : isActive ? (
                 <motion.div
                   animate={{ rotate: 360 }}
                   transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                   className="relative"
                 >
                   <div className="absolute inset-0 bg-blue-500/20 blur-xl animate-pulse" />
                   <CircleDashed size={28} className="text-blue-500" />
                   <div className="absolute inset-0 flex items-center justify-center">
                     <step.icon size={14} className="text-blue-400" />
                   </div>
                 </motion.div>
               ) : (
                 <div className="w-7 h-7 rounded-full border border-white/10 flex items-center justify-center">
                    <step.icon size={14} className="text-gray-900 opacity-20" />
                 </div>
               )}
            </div>
            <div className="flex flex-col">
               <span className="font-black uppercase tracking-tighter text-[0.7rem] leading-none mb-1">{step.text}</span>
               {isActive && <span className="text-[0.5rem] font-bold text-blue-500/80 uppercase tracking-widest animate-pulse">Node Processing ...</span>}
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
