"use client"

import { useAnalysisStore } from "@/store/useAnalysisStore"
import { motion, AnimatePresence } from "framer-motion"
import { ShieldAlert, ShieldCheck, FileJson, Activity, Lock, Unlock, AlertTriangle, Fingerprint, Zap } from "lucide-react"

export default function SecurityPage() {
  const { history } = useAnalysisStore()
  const latestAnalysis = history[0]
  const vulnerabilities = latestAnalysis?.security_issues || []
  const severity = latestAnalysis?.severity || 'low'

  const getSeverityStyle = (s: string) => {
    switch (s.toLowerCase()) {
      case 'high': return { 
        color: 'text-red-500', 
        bg: 'bg-red-500/10', 
        border: 'border-red-500/30', 
        glow: 'shadow-[0_0_30px_rgba(239,68,68,0.2)]', 
        label: 'CRITICAL NODE BREACH',
        icon: AlertTriangle
      }
      case 'medium': return { 
        color: 'text-orange-500', 
        bg: 'bg-orange-500/10', 
        border: 'border-orange-500/30', 
        glow: 'shadow-[0_0_30px_rgba(249,115,22,0.2)]', 
        label: 'MODERATE RISK DETECTED',
        icon: Fingerprint
      }
      default: return { 
        color: 'text-green-500', 
        bg: 'bg-green-500/10', 
        border: 'border-green-500/30', 
        glow: 'shadow-[0_0_30px_rgba(34,197,94,0.1)]', 
        label: 'SECURE NODE SIGNATURE',
        icon: ShieldCheck
      }
    }
  }

  const style = getSeverityStyle(severity)

  return (
    <div className="max-w-6xl mx-auto space-y-16 px-10 md:px-20 py-16 relative overflow-hidden min-h-screen">
          
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 blur-[150px] -z-10 rounded-full animate-pulse-glow" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 blur-[150px] -z-10 rounded-full animate-pulse" />

          <header className="space-y-6 text-center md:text-left relative">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass border border-orange-500/20 text-orange-400 text-[0.65rem] font-black uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(249,115,22,0.1)]"
             >
                <Lock size={12} className="animate-pulse" />
                <span>Neural Security Sandbox Node</span>
             </motion.div>
             <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none relative">
                Security Protocol <br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 via-red-500 to-pink-500 typewriter-cursor h-[1.1em]">Audit Dashboard</span>
             </h1>
             <p className="text-[0.7rem] font-black text-gray-600 uppercase tracking-[0.5em] mt-4 max-w-2xl leading-relaxed italic">Real-time vulnerability detection engine v4.0.0-Stable</p>
          </header>

          <AnimatePresence mode="wait">
             {latestAnalysis ? (
                <motion.div 
                  key="content"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-12"
                >
                   {/* Severity Header Node */}
                   <div className={`glass rounded-[4rem] border p-12 overflow-hidden relative shadow-2xl transition-all duration-1000 ${style.border} ${style.glow}`}>
                      <div className="absolute inset-0 bg-white/[0.01] animate-pulse" />
                      <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
                         <div className="flex items-center gap-10">
                            <div className={`p-10 rounded-[3rem] ${style.bg} ${style.border} ${style.color} shadow-inner group transition-transform hover:scale-105 duration-700`}>
                               <style.icon size={80} className="animate-pulse shadow-sm" />
                            </div>
                            <div className="space-y-4">
                               <p className="text-[0.8rem] font-black text-gray-500 uppercase tracking-[0.6em] mb-1">Global Security Node</p>
                               <h2 className={`text-6xl font-black ${style.color} tracking-tighter uppercase leading-none`}>{style.label}</h2>
                               <p className="text-[0.7rem] font-black text-gray-600 uppercase tracking-[0.3em] italic">Current risk level based on neural code signature mapping</p>
                            </div>
                         </div>
                         <div className="text-center md:text-right space-y-3">
                            <div className="flex justify-center md:justify-end gap-3">
                               <span className={`px-6 py-2 rounded-full text-[0.65rem] font-black uppercase tracking-[0.4em] border ${style.color} ${style.bg} ${style.border}`}>
                                  {severity} RISK NODE
                               </span>
                            </div>
                            <p className="text-[0.75rem] font-bold text-gray-600 grayscale opacity-40 uppercase tracking-widest">{new Date(latestAnalysis.timestamp).toLocaleString()}</p>
                         </div>
                      </div>
                   </div>

                   {/* Findings Grid Matrix */}
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {vulnerabilities.map((vuln, i) => (
                         <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                            key={i} 
                            className="glass rounded-[3rem] border border-white/10 p-10 hover:bg-white/[0.04] transition-all duration-700 hover:border-orange-500/20 group overflow-hidden relative"
                         >
                            <div className="absolute inset-0 bg-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[80px]" />
                            <div className="flex items-center gap-6 relative z-10">
                               <div className="w-16 h-16 rounded-[2rem] bg-orange-500/10 flex items-center justify-center text-orange-500 border border-orange-500/20 group-hover:rotate-6 transition-transform shadow-inner">
                                  <AlertTriangle size={28} />
                               </div>
                               <div className="space-y-1">
                                  <p className="text-[0.6rem] font-black text-gray-600 uppercase tracking-[0.4em]">Audit Issue DetectNode #{i + 1}</p>
                                  <p className="text-gray-300 font-bold uppercase text-[0.75rem] tracking-tight leading-relaxed max-w-[300px]">{vuln}</p>
                               </div>
                            </div>
                            <div className="mt-8 flex justify-end">
                               <button className="px-6 py-2 rounded-2xl bg-white/[0.03] border border-white/5 text-[0.6rem] font-black text-gray-600 uppercase tracking-[0.2em] hover:text-orange-400 hover:bg-orange-500/10 hover:border-orange-500/20 transition-all">
                                  Patch Matrix
                               </button>
                            </div>
                         </motion.div>
                      ))}
                      {vulnerabilities.length === 0 && (
                         <motion.div 
                            className="col-span-2 glass rounded-[4rem] border border-green-500/10 p-20 text-center space-y-8 animate-pulse shadow-[0_0_100px_rgba(34,197,94,0.05)]"
                         >
                            <div className="w-24 h-24 rounded-[3rem] bg-green-500/10 flex items-center justify-center text-green-500 border border-green-500/20 mx-auto shadow-inner">
                               <ShieldCheck size={54} />
                            </div>
                            <div className="space-y-2">
                               <h3 className="text-4xl font-black text-green-500 tracking-tighter uppercase">Protocol: Stable Nodes</h3>
                               <p className="text-[0.65rem] font-black text-green-500/40 uppercase tracking-[0.5em]">No high-risk security signatures located in neural scan</p>
                            </div>
                         </motion.div>
                      )}
                   </div>

                   {/* Global Security Metrics Card */}
                   <div className="glass rounded-[3.5rem] border border-white/10 p-12 overflow-hidden relative shadow-2xl group">
                      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] -z-10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                      <div className="flex items-center justify-between mb-12">
                         <h3 className="text-2xl font-black text-white flex items-center gap-4 uppercase tracking-tighter">
                            <Activity className="text-blue-500 animate-pulse" size={28} />
                            Security Scalability Map
                         </h3>
                         <span className="text-[0.6rem] font-black text-gray-600 uppercase tracking-[0.3em] italic">Computing audit history coverage v1.2</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                         <SecurityMetric label="Repos Analyzed" value={latestAnalysis?.input_type === 'repo' ? 1 : 0} />
                         <SecurityMetric label="Average Sec Score" value={latestAnalysis?.score || 0} />
                         <SecurityMetric label="Patch Nodes Needed" value={vulnerabilities.length} color="text-orange-500" />
                      </div>
                   </div>
                </motion.div>
             ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass rounded-[4rem] border border-white/10 p-24 text-center space-y-8 shadow-2xl bg-white/[0.01]"
                >
                   <div className="w-24 h-24 rounded-[3rem] bg-white/[0.03] border border-white/5 flex items-center justify-center text-gray-700 mx-auto">
                      <Unlock size={54} className="opacity-20 translate-y-[-5%]" />
                   </div>
                   <div className="space-y-4">
                      <h3 className="text-3xl font-black text-gray-600 tracking-tighter uppercase grayscale opacity-30">No Audit Nodes Detected</h3>
                      <button className="px-10 py-4 rounded-3xl bg-blue-600/20 text-blue-400 border border-blue-500/30 text-[0.7rem] font-black uppercase tracking-[0.3em] hover:bg-blue-600 hover:text-white transition-all duration-500 shadow-xl">
                         Initiating First Analysis Cycle
                      </button>
                   </div>
                </motion.div>
             )}
          </AnimatePresence>

    </div>
  )
}

function SecurityMetric({ label, value, color }: any) {
  return (
    <div className="p-8 bg-white/[0.02] rounded-[2.5rem] border border-white/5 text-center group transition-transform hover:scale-105 duration-700">
       <p className="text-[0.65rem] text-gray-700 font-black uppercase tracking-[0.4em] mb-4">{label}</p>
       <p className={`text-5xl font-black ${color || 'text-white'} tracking-tighter`}>{value}</p>
    </div>
  )
}
