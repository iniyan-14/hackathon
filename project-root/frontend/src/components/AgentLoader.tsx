"use client"

import { motion, AnimatePresence } from "framer-motion"
import { BrainCircuit, Cpu, Database, ShieldCheck, Sparkles, Terminal, Activity, Zap } from "lucide-react"
import { useEffect, useState } from "react"

interface AgentLoaderProps {
  isLoading: boolean
  step: number
}

const steps = [
  { icon: Terminal, label: "Reading Input Source...", desc: "Initializing neural connection to source clusters" },
  { icon: Database, label: "Parsing Code Nodes...", desc: "Traversing Abstract Syntax Tree (AST) structures" },
  { icon: Cpu, label: "Detecting Patterns...", desc: "Identifying algorithmic growth factors and loops" },
  { icon: Activity, label: "Analyzing Complexity...", desc: "Computing time and memory scalability factors" },
  { icon: ShieldCheck, label: "Running Security Scan...", desc: "Auditing logic nodes for vulnerability signatures" },
  { icon: Sparkles, label: "Generating Reasoning...", desc: "Synthesizing AI explanation and refactor suggestions" }
]

export default function AgentLoader({ isLoading, step }: AgentLoaderProps) {
  const [dots, setDots] = useState("")
  const [percentage, setPercentage] = useState(0)

  useEffect(() => {
    const dotsInterval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? "" : prev + "."))
    }, 500)
    
    return () => clearInterval(dotsInterval)
  }, [])

  useEffect(() => {
    if (isLoading) {
      const target = Math.min(Math.round(((step || 1) / steps.length) * 100), 99)
      const interval = setInterval(() => {
        setPercentage(prev => {
          if (prev < target) return prev + 1
          if (prev > target) return prev - 1
          return prev
        })
      }, 20)
      return () => clearInterval(interval)
    } else {
      setPercentage(0)
    }
  }, [step, isLoading])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-3xl overflow-hidden"
        >
          {/* Background Ambient Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 blur-[200px] rounded-full animate-pulse" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/5 blur-[150px] rounded-full" />
          
          <div className="max-w-3xl w-full px-10 space-y-16 relative z-10">
             
             {/* Main Animated Engine Icon */}
             <div className="flex justify-center flex-col items-center gap-6">
                <div className="relative">
                   <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full scale-150 animate-pulse" />
                   <div className="p-10 rounded-[3rem] bg-gradient-to-br from-blue-600/10 via-white/5 to-purple-600/10 border border-white/10 relative z-10 shadow-[0_0_50px_rgba(59,130,246,0.1)]">
                      <BrainCircuit className="text-blue-400 animate-pulse" size={64} />
                   </div>
                </div>
                <div className="text-center space-y-2">
                   <h2 className="text-4xl font-black text-white tracking-tighter uppercase leading-none">
                      Autonomous Intelligence Agent
                   </h2>
                   <p className="text-[0.7rem] font-bold text-blue-500/60 uppercase tracking-[0.5em] italic">
                      Traversing Neural Pathways Node v4.2
                   </p>
                </div>
             </div>

             {/* Steps Grid */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
                {steps.map((s, i) => (
                   <div key={i} className={`flex items-center gap-6 p-6 rounded-3xl border transition-all duration-700 relative overflow-hidden ${step >= i + 1 ? 'glass border-blue-500/30 bg-blue-600/5 shadow-[0_0_20px_rgba(59,130,246,0.1)]' : 'bg-transparent border-white/5 text-gray-700'}`}>
                      {step === i + 1 && (
                         <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-transparent -translate-x-full animate-progress-shine" />
                      )}
                      
                      <div className={`p-4 rounded-2xl transition-all duration-700 ${step >= i + 1 ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-inner' : 'bg-white/5 text-gray-800'}`}>
                         <s.icon size={24} className={step === i + 1 ? "animate-pulse" : ""} />
                      </div>
                      
                      <div>
                         <p className={`text-[0.65rem] font-black uppercase tracking-[0.3em] mb-1 ${step >= i + 1 ? 'text-blue-400' : 'text-gray-800'}`}>Step {i + 1} Matrix</p>
                         <p className={`text-base font-black tracking-tight leading-none ${step >= i + 1 ? 'text-white' : 'text-gray-800'}`}>{s.label}</p>
                         <p className={`text-[0.6rem] font-bold uppercase tracking-widest mt-2 transition-opacity duration-700 ${step >= i + 1 ? 'text-gray-500 opacity-100' : 'opacity-0'}`}>
                            {step === i + 1 ? `${s.desc}${dots}` : `${s.desc}`}
                         </p>
                      </div>

                      {step > i + 1 && (
                         <div className="absolute right-6 p-2 rounded-full bg-blue-900/10 border border-blue-800/20 text-blue-500">
                            <Zap size={14} className="animate-pulse" />
                         </div>
                      )}
                   </div>
                ))}
             </div>

             {/* Global Progress Bar Matrix */}
             <div className="space-y-4">
                <div className="flex justify-between items-center px-2">
                   <p className="text-[0.65rem] font-black text-blue-500/40 uppercase tracking-[0.5em]">System Node Progress Matrix</p>
                   <p className="text-3xl font-black text-white tracking-widest">{percentage}%</p>
                </div>
                <div className="h-4 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 relative shadow-inner">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${percentage}%` }}
                     transition={{ duration: 0.2, ease: "easeOut" }}
                     className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-purple-600 relative"
                   >
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white/10 blur-sm" />
                   </motion.div>
                </div>
                <div className="flex justify-between items-center text-[0.55rem] font-black text-gray-700 uppercase tracking-widest italic opacity-40 px-2 pt-2">
                   <span>Root.Node.Access: Initialized</span>
                   <span>Audit.Matrix.Traversal: Active</span>
                   <span>Compute.Stability: SECURE</span>
                </div>
             </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
