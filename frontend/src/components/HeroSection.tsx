"use client"

import { motion } from "framer-motion"
import { BrainCircuit, Sparkles, Activity, Cpu, Terminal } from "lucide-react"

export default function HeroSection() {
  return (
    <div className="text-center space-y-12 relative z-10 max-w-4xl mx-auto px-6">
      
      {/* 1. System Node Status Indicator Cluster */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full glass border-blue-500/20 text-blue-400 text-[0.65rem] font-black uppercase tracking-[0.4em] shadow-[0_0_20px_rgba(59,130,246,0.15)] bg-blue-600/[0.03]">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_#3b82f6]" />
          Independent Reasoning Hub: Active
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500/30" />
          Neural Protocol Node v4.2.0-Alpha.7
        </div>
        <div className="text-[0.55rem] font-black text-gray-700 uppercase tracking-[0.6em] animate-pulse">
          Stabilizing synaptic connection to root cluster...
        </div>
      </motion.div>

      {/* 2. Main High-Impact Title Node */}
      <div className="space-y-6">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-8xl md:text-[10rem] font-black text-white tracking-tighter leading-none relative group"
        >
          AlgoLens <br/>
          <span className="gradient-text drop-shadow-[0_0_80px_rgba(168,85,247,0.3)] neon-text">AI AGENT</span>
          <div className="absolute -top-6 -right-12 opacity-10 group-hover:opacity-30 transition-opacity">
            <Terminal size={120} className="text-blue-500 rotate-12" />
          </div>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.8, duration: 2 }}
          className="text-[0.7rem] md:text-[0.8rem] font-black text-gray-400 uppercase tracking-[0.7em] max-w-3xl mx-auto leading-relaxed italic"
        >
          Autonomous Performance Auditing Hub • Multi-Stage Algorithmic Reasoning Cluster
        </motion.p>
      </div>

      {/* 3. Tactical Activity Indicators Node */}
      <div className="flex justify-center items-center gap-12 md:gap-24 pt-12 pb-12">
         <TacticalIcon icon={Activity} label="Neural Audit" color="text-blue-500" delay={1} />
         <TacticalIcon icon={Cpu} label="Compute Hub" color="text-purple-500" delay={1.2} />
         <TacticalIcon icon={Sparkles} label="Logic Node" color="text-cyan-500" delay={1.4} />
      </div>

      {/* 4. Scroll Indicator Matrix */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 2, duration: 1 }}
        className="flex flex-col items-center gap-3 pt-6 text-[0.5rem] font-black uppercase tracking-[0.5em] text-gray-500"
      >
        <span className="animate-pulse">Scroll to Engage</span>
        <div className="w-px h-12 bg-gradient-to-b from-blue-500/50 to-transparent" />
      </motion.div>

    </div>
  )
}

function TacticalIcon({ icon: Icon, label, color, delay }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="flex flex-col items-center gap-4 group cursor-default"
    >
       <div className={`p-5 rounded-3xl bg-white/[0.03] border border-white/5 transition-all duration-700 group-hover:scale-110 group-hover:border-blue-500/30 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.1)] relative overflow-hidden ${color}`}>
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <Icon size={28} className="group-hover:animate-pulse relative z-10" />
       </div>
       <span className="text-[0.6rem] font-black text-gray-700 uppercase tracking-[0.4em] group-hover:text-white transition-colors">{label} Status</span>
    </motion.div>
  )
}
