"use client"

import { motion } from "framer-motion"
import { Settings as SettingsIcon, Cpu, Globe, Sliders, Shield, Zap, Database } from "lucide-react"

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12 px-10 md:px-20 py-24 relative overflow-hidden min-h-screen">
          
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[150px] -z-10 rounded-full animate-pulse-glow" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 blur-[200px] -z-10 rounded-full animate-pulse" />

          <header className="space-y-6 text-center md:text-left relative">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass border border-blue-500/20 text-blue-400 text-[0.65rem] font-black uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(59,130,246,0.1)]"
             >
                <SettingsIcon size={12} className="animate-spin" />
                <span>Neural System Configuration</span>
             </motion.div>
             <h1 className="text-6xl font-black text-white tracking-tighter uppercase leading-none">
                System <br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 typewriter-cursor">Configuration</span>
             </h1>
             <p className="text-[0.7rem] font-black text-gray-600 uppercase tracking-[0.4em] mt-4 max-w-2xl leading-relaxed italic">Managing autonomous reasoning nodes v4.2.0-Alpha</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
             <ConfigCard icon={Cpu} label="Reasoning Core" value="Llama-3 Alpha-74" description="Neural AST traversal engine" />
             <ConfigCard icon={Globe} label="Extraction Node" value="Git-Cluster v1" description="Remote repository cloning node" />
             <ConfigCard icon={Shield} label="Security Sandbox" value="Active" description="Multi-pattern signature matching" />
             <ConfigCard icon={Database} label="Knowledge Matrix" value="Persistent" description="Zustand local storage node" />
          </div>

          <div className="glass rounded-[3rem] border border-white/10 p-12 space-y-10 relative group overflow-hidden">
             <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-black text-white uppercase tracking-tighter flex items-center gap-4">
                   <Sliders className="text-blue-500" size={24} />
                   Node Calibration
                </h3>
                <span className="text-[0.6rem] font-black text-blue-500/40 uppercase tracking-widest animate-pulse">Computing Optimization Node...</span>
             </div>
             <div className="space-y-8">
                <CalibrationItem label="Analysis Depth" value={85} />
                <CalibrationItem label="Neural Confidence" value={98} />
                <CalibrationItem label="Safety Threshold" value={70} />
             </div>
          </div>

    </div>
  )
}

function ConfigCard({ icon: Icon, label, value, description }: any) {
  return (
    <div className="glass rounded-[2.5rem] border border-white/10 p-8 space-y-4 hover:border-blue-500/30 transition-all duration-700 group">
       <div className="flex items-center justify-between">
          <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/5 text-blue-400 group-hover:scale-110 transition-transform">
             <Icon size={24} />
          </div>
          <Zap size={16} className="text-yellow-400/20 group-hover:text-yellow-400 transition-colors" />
       </div>
       <div>
          <p className="text-[0.6rem] font-black text-gray-700 uppercase tracking-[0.4em] mb-1">{label} Node</p>
          <p className="text-xl font-black text-white tracking-tighter uppercase">{value}</p>
          <p className="text-[0.6rem] font-bold text-gray-500 uppercase tracking-widest mt-1 italic">{description}</p>
       </div>
    </div>
  )
}

function CalibrationItem({ label, value }: any) {
  return (
    <div className="space-y-3">
       <div className="flex justify-between text-[0.7rem] font-black text-gray-500 uppercase tracking-widest px-1">
          <span>{label} Node Factor</span>
          <span>{value}%</span>
       </div>
       <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 2, delay: 0.5 }}
            className="h-full bg-gradient-to-r from-blue-600 to-purple-500 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
          />
       </div>
    </div>
  )
}
