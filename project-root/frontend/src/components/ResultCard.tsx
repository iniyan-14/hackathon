"use client"

import { motion, AnimatePresence } from "framer-motion"
import { 
  BarChart, Clock, Cpu, Lightbulb, Zap, ShieldAlert, 
  BrainCircuit, CheckCircle2, Database, Code, TrendingUp, 
  Activity, Terminal, HardDrive, LayoutList, FileJson, Download, Sparkles, AlertTriangle,
  Copy, Check, CircuitBoard
} from "lucide-react"
import { AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useEffect, useState } from "react"
import TypingText from "./TypingText"
import { useVoice } from "@/hooks/useVoice"
import { useSound } from "@/hooks/useSound"
import dynamic from "next/dynamic"

const ReactDiffViewer = dynamic(() => (import("react-diff-viewer-next") as any), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-black/20 animate-pulse flex items-center justify-center text-[0.6rem] font-black uppercase tracking-[0.4em] text-cyan-500/40">Mapping Logic Diff...</div>
}) as any

const Editor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="h-[400px] w-full bg-black/20 animate-pulse flex items-center justify-center text-[0.6rem] font-black uppercase tracking-[0.4em] text-blue-500/40">Initializing Editor Engine...</div>
}) as any

interface ResultProps {
  data: {
    language: string
    method: string
    time_complexity: string
    optimized_complexity: string
    original_code: string
    optimized_code: string
    original_lines: number
    optimized_lines: number
    confidence: number
    execution_time: string
    optimized_execution_time: string
    output: string
    output_match: boolean
    insights: string[]
    security_issues: string[]
    severity: string
    ai_explanation: string
    score: number
    input_type: string
    functions: Array<{name: string, complexity: string, lines: number}>
    rewrite_suggestion: string
    is_optimized: boolean
    memory_usage: string
  }
}

export default function ResultCard({ data }: ResultProps) {
  const [displayScore, setDisplayScore] = useState(0)
  const [displayTime, setDisplayTime] = useState(0)
  const [showTyping, setShowTyping] = useState(false)
  const [showOptimized, setShowOptimized] = useState(false)
  const [showDiff, setShowDiff] = useState(false)
  const [copied, setCopied] = useState(false)
  const { speak } = useVoice()
  const { playClick, playComplete } = useSound()

  useEffect(() => {
    // Score count animation
    const scoreTimer = setTimeout(() => {
      let current = 0
      const target = data.score
      const interval = setInterval(() => {
        current += Math.ceil((target - current) / 10)
        setDisplayScore(current)
        if (current >= target) {
          setDisplayScore(target)
          clearInterval(interval)
        }
      }, 30)
    }, 500)

    // Time count animation
    const timeMatch = data.execution_time.match(/[\d.]+/)
    const targetTime = timeMatch ? parseFloat(timeMatch[0]) : 0
    const timeTimer = setTimeout(() => {
      let current = 0
      const interval = setInterval(() => {
        current += targetTime / 20
        setDisplayTime(current)
        if (current >= targetTime) {
          setDisplayTime(targetTime)
          clearInterval(interval)
        }
      }, 50)
    }, 300)

    // Voice activation
    const voiceTimer = setTimeout(() => {
      speak(`Analysis and simplification complete. Logic nodes reduced from ${data.original_lines} to ${data.optimized_lines} lines. Output parity is confirmed.`)
      setShowTyping(true)
    }, 1200)

    return () => {
      clearTimeout(scoreTimer)
      clearTimeout(timeTimer)
      clearTimeout(voiceTimer)
    }
  }, [data, speak])

  const handleCopy = () => {
    navigator.clipboard.writeText(data.optimized_code)
    setCopied(true)
    playClick()
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([data.optimized_code], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `optimized_${Date.now()}.py`;
    document.body.appendChild(element);
    element.click();
    playComplete();
  }

  const getSeverityLabel = (severity: string) => {
     switch (severity.toLowerCase()) {
        case 'high': return { color: 'text-red-400 border-red-500/30 bg-red-500/10', label: 'CRITICAL NODE' }
        case 'medium': return { color: 'text-orange-400 border-orange-500/30 bg-orange-500/10', label: 'MODERATE RISK' }
        default: return { color: 'text-green-400 border-green-500/30 bg-green-500/10', label: 'STABLE NODE' }
     }
  }

  const { color: severityColor, label: severityLabel } = getSeverityLabel(data.severity)

  const perfData = [10, 50, 100, 200, 500].map(n => {
     let val = 0
     if (data.time_complexity === "O(n^2)") val = n * n / 1000
     else if (data.time_complexity === "O(n^3)") val = n * n * n / 100000
     else if (data.time_complexity === "O(2^n)") val = Math.pow(2, n/10)
     else val = n / 100
     return { size: n, time: parseFloat(val.toFixed(2)) }
  })

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-5xl mx-auto w-full space-y-12 pb-32"
    >
      {/* 1. Header Node (Performance Snapshot) */}
      <div className="glass rounded-[3rem] p-10 overflow-hidden relative shadow-[0_0_80px_rgba(59,130,246,0.1)] border-white/10 group">
         <div className="absolute top-0 right-0 p-10 opacity-10 blur-3xl animate-pulse">
            <Download className="text-white cursor-pointer" size={32} onClick={handleDownload} />
         </div>

         <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="space-y-8 flex-1">
               <div className="flex items-center gap-4">
                  <span className={`px-4 py-1.5 rounded-full text-[0.65rem] font-black uppercase tracking-[0.2em] border flex items-center gap-2 ${data.input_type === 'repo' ? 'bg-blue-600/10 text-blue-400 border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]' : 'bg-purple-600/10 text-purple-400 border-purple-500/20'}`}>
                     {data.input_type === 'repo' ? <Database size={14} /> : <Sparkles size={14} />}
                     {data.input_type === 'repo' ? 'Multi-File Audit' : 'Simplification Agent Active'}
                  </span>
                  <span className="px-4 py-1.5 rounded-full bg-white/[0.03] text-gray-400 text-[0.65rem] font-bold border border-white/5 uppercase tracking-widest">
                     {data.language}
                  </span>
               </div>
               
               <div className="relative">
                  <p className="text-gray-500 text-[0.65rem] font-black uppercase tracking-[0.4em] mb-4 pl-1">Target Efficiency Nodes</p>
                  <div className="flex items-center gap-8">
                    <motion.h2 
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4, duration: 1 }}
                        className="text-8xl font-black text-white tracking-tighter leading-none neon-text animate-pulse-slow cursor-default relative z-10"
                    >
                        {data.time_complexity}
                    </motion.h2>
                    <TrendingUp className="text-blue-500" size={40} />
                    <h2 className="text-8xl font-black text-cyan-400 tracking-tighter leading-none glow-sm">{data.optimized_complexity}</h2>
                  </div>
               </div>
            </div>

            <div className="flex flex-col gap-4 min-w-[280px]">
               <div className="grid grid-cols-2 gap-3">
                  <div className="p-6 bg-white/[0.03] rounded-3xl border border-white/10 text-center group hover:bg-white/5 transition-all">
                     <Clock className="mx-auto mb-2 text-cyan-400 group-hover:scale-110 transition-transform" size={24} />
                     <p className="text-[0.6rem] text-gray-500 uppercase font-bold tracking-widest">Real Time</p>
                     <p className="text-xl font-black text-white">{displayTime.toFixed(4)}s</p>
                  </div>
                  <div className="p-6 bg-white/[0.03] rounded-3xl border border-white/10 text-center group hover:bg-white/5 transition-all">
                     <LayoutList className="mx-auto mb-2 text-blue-400 group-hover:scale-110 transition-transform" size={24} />
                     <p className="text-[0.6rem] text-gray-500 uppercase font-bold tracking-widest">Simplification</p>
                     <p className="text-xl font-black text-white">{data.original_lines} → {data.optimized_lines}</p>
                  </div>
               </div>
               <div className="p-8 bg-gradient-to-br from-blue-600/10 via-white/5 to-purple-600/10 rounded-[2.5rem] border border-white/10 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[60px]" />
                  <p className="text-[0.6rem] font-black text-gray-500 uppercase tracking-[0.3em] mb-1 relative z-10">Neural Stability Score</p>
                  <p className="text-6xl font-black text-white tracking-tighter relative z-10">{displayScore}/100</p>
                  {data.output_match ? (
                    <div className="flex items-center justify-center gap-2 mt-4 text-green-400 font-black text-[0.6rem] uppercase tracking-widest relative z-10">
                        <CheckCircle2 size={16} /> Output Parity Validated
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2 mt-4 text-orange-400 font-black text-[0.6rem] uppercase tracking-widest relative z-10">
                        <AlertTriangle size={16} /> Behavior Mismatch Discovered
                    </div>
                  )}
               </div>
            </div>
         </div>
      </div>

      {/* 2. Side-by-Side Code Diff Node */}
      <div className="glass rounded-[4rem] p-12 space-y-10 relative overflow-hidden border-white/10 group">
         <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-600/5 blur-[120px] -z-10 rounded-full" />
         <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <h3 className="text-3xl font-black text-white flex items-center gap-6 uppercase tracking-tighter">
               <CircuitBoard className="text-cyan-400" size={40} />
               Simplification Diff Matrix
            </h3>
            <div className="flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10">
               <div className="flex flex-col items-center px-6 border-r border-white/10">
                  <span className="text-[0.5rem] font-bold text-gray-500 uppercase tracking-widest mb-1">Redundant</span>
                  <span className="text-xl font-black text-red-400 uppercase">{data.original_lines}</span>
               </div>
               <div className="flex flex-col items-center px-6">
                  <span className="text-[0.5rem] font-bold text-cyan-600 uppercase tracking-widest mb-1">Optimized</span>
                  <span className="text-xl font-black text-cyan-400 glow-sm">{data.optimized_lines}</span>
               </div>
            </div>
         </div>
         
         {!showOptimized ? (
            <div className="flex flex-col items-center justify-center py-24 bg-white/[0.02] rounded-[3rem] border border-dashed border-white/10 space-y-8 group/opt">
               <div className="relative">
                 <BrainCircuit className="text-gray-700 animate-pulse" size={80} />
                 <Sparkles className="absolute -top-2 -right-2 text-cyan-500 animate-bounce" size={24} />
               </div>
               <div className="text-center max-w-md">
                  <p className="text-white text-lg font-black uppercase tracking-[0.2em]">
                    {data.is_optimized ? "Logic Simplification Ready" : "Neural Node Already Optimal"}
                  </p>
                  <p className="text-gray-500 text-sm font-bold mt-2 italic">
                    {data.is_optimized 
                      ? `Agent has mapped a functional equivalent with ${((1 - data.optimized_lines/data.original_lines)*100).toFixed(0)}% line reduction.`
                      : "The current source node exhibits peak efficiency. Logic is already compact and follows architectural best practices."}
                  </p>
               </div>
               <motion.button
                 whileHover={{ scale: 1.05, boxShadow: "0 0 50px rgba(34, 211, 238, 0.4)" }}
                 whileTap={{ scale: 0.95 }}
                 onClick={() => {
                   playClick();
                   setShowOptimized(true);
                   speak("Simplification view engaged. Verifying logic nodes.");
                 }}
                 className="px-12 py-5 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full text-[0.8rem] font-black uppercase tracking-[0.3em] transition-all relative overflow-hidden group/btn"
               >
                 <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white/20 blur-md pointer-events-none" />
                 <span className="relative z-10 flex items-center gap-3">
                   <Zap size={18} />
                   Review Simplified Source
                 </span>
               </motion.button>
            </div>
         ) : (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
               {/* Diff Viewer Component Node */}
               <div className="rounded-[2.5rem] border border-white/10 overflow-hidden bg-[#020205] shadow-2xl">
                 <div className="flex items-center justify-between px-10 py-6 border-b border-white/10 bg-white/[0.02]">
                   <div className="flex items-center gap-6">
                     <span className="text-[0.65rem] font-black text-gray-500 uppercase tracking-[0.4em]">Algorithmic Parity Check</span>
                     <div className="h-4 w-px bg-white/10" />
                     <span className={`text-[0.6rem] font-bold uppercase tracking-widest italic ${data.output_match ? 'text-green-400' : 'text-orange-400'}`}>
                         {data.output_match ? "Outputs identical" : "Verification Warning: Logical Drift"}
                     </span>
                   </div>
                   <div className="flex items-center gap-4">
                     <button 
                       onClick={() => { playClick(); setShowDiff(!showDiff); }}
                       className={`flex items-center gap-3 text-[0.65rem] font-black uppercase tracking-[0.2em] px-6 py-2 rounded-full border transition-all ${showDiff ? 'bg-purple-500/10 text-purple-400 border-purple-500/30' : 'bg-blue-500/10 text-blue-400 border-blue-500/30'}`}
                     >
                       <Zap size={14} />
                       {showDiff ? 'Code Matrix' : 'Diff Matrix'}
                     </button>
                     <button 
                       onClick={handleDownload}
                       className="flex items-center gap-3 text-[0.65rem] font-black text-gray-400 uppercase tracking-[0.2em] hover:text-white transition-all"
                     >
                       <Download size={14} /> Download
                     </button>
                     <button 
                       onClick={handleCopy}
                       className="flex items-center gap-3 text-[0.65rem] font-black text-cyan-400 uppercase tracking-[0.2em] bg-cyan-400/10 px-6 py-2 rounded-full border border-cyan-400/20 hover:bg-cyan-400/20 transition-all"
                     >
                       {copied ? <Check size={14} /> : <Copy size={14} />}
                       {copied ? 'Logic Mapped' : 'Copy'}
                     </button>
                   </div>
                 </div>
                 <div className="p-4 bg-[#020205]">
                   {showDiff ? (
                     <div className="custom-diff-viewer">
                       <ReactDiffViewer
                         oldValue={data.original_code}
                         newValue={data.optimized_code}
                         splitView={true}
                         useDarkTheme={true}
                         styles={{
                           variables: {
                             dark: {
                               diffViewerBackground: '#020205',
                               diffViewerColor: '#aaa',
                               addedBackground: '#064e3b',
                               addedColor: '#10b981',
                               removedBackground: '#7f1d1d',
                               removedColor: '#ef4444',
                             }
                           },
                           line: {
                             padding: '12px 0',
                             fontSize: '13px',
                             fontFamily: 'var(--font-mono)'
                           }
                         }}
                       />
                     </div>
                   ) : (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10">
                        <div className="bg-[#020205] p-2 flex flex-col min-h-[400px]">
                           <div className="p-3 border-b border-white/5 text-[0.5rem] font-black uppercase tracking-widest text-gray-600 flex items-center justify-between">
                              <span>Original Neural Node</span>
                              <span className="bg-red-500/10 text-red-400 px-2 py-0.5 rounded-full border border-red-500/20">{data.original_lines} L</span>
                           </div>
                           <Editor
                             height="400px"
                             defaultLanguage="python"
                             theme="vs-dark"
                             value={data.original_code}
                             options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, padding: { top: 20 }, automaticLayout: true, scrollbar: { vertical: 'hidden' } }}
                           />
                        </div>
                        <div className="bg-[#020205] p-2 flex flex-col min-h-[400px] border-l border-white/10">
                           <div className="p-3 border-b border-white/5 text-[0.5rem] font-black uppercase tracking-widest text-cyan-600 flex items-center justify-between">
                              <span>Optimized Logic Node</span>
                              <span className="bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/20">{data.optimized_lines} L</span>
                           </div>
                           <Editor
                             height="400px"
                             defaultLanguage="python"
                             theme="vs-dark"
                             value={data.optimized_code}
                             options={{ readOnly: true, minimap: { enabled: false }, fontSize: 13, padding: { top: 20 }, automaticLayout: true, scrollbar: { vertical: 'hidden' } }}
                           />
                        </div>
                     </div>
                   )}
                 </div>
               </div>

               {/* Performance Comparison Bar */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] flex items-center justify-between gap-8 relative overflow-hidden group">
                     <div className="flex items-center gap-6 flex-1 relative z-10">
                       <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 border border-blue-500/20">
                         <Zap size={28} />
                       </div>
                       <div>
                         <h4 className="text-white font-black text-sm uppercase tracking-widest">Complexity Delta</h4>
                         <p className="text-gray-600 text-[0.6rem] font-bold uppercase tracking-widest mt-1 italic">{data.time_complexity} reduced to {data.optimized_complexity}</p>
                       </div>
                     </div>
                   </div>

                   <div className="bg-white/[0.02] border border-white/5 p-8 rounded-[2.5rem] flex items-center justify-between gap-8 relative overflow-hidden group">
                     <div className="flex items-center gap-6 flex-1 relative z-10">
                       <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                         <Terminal size={28} />
                       </div>
                       <div>
                         <h4 className="text-white font-black text-sm uppercase tracking-widest">Sandbox Execution Log</h4>
                         <p className="text-gray-600 text-[0.65rem] font-mono leading-none mt-2 truncate w-full opacity-50">{data.output.substring(0, 40)}...</p>
                       </div>
                     </div>
                   </div>
               </div>
            </motion.div>
         )}
      </div>

      {/* 3. Global Auditing Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
         <div className="glass rounded-[3rem] p-10 space-y-10 group overflow-hidden relative border-white/10">
            <h3 className="text-xl font-black text-white flex items-center gap-4">
               <LayoutList className="text-purple-400 animate-pulse" size={24} />
               Static Analysis Breakdown
            </h3>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
               {data.functions.map((func, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + i * 0.1 }}
                    key={i} 
                    className="flex items-center justify-between p-6 bg-white/[0.02] rounded-3xl border border-white/5 hover:border-purple-500/30 transition-all hover:bg-white/[0.04] group/item hover:rotate-1"
                  >
                     <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-2xl bg-purple-600/10 flex items-center justify-center text-purple-400 font-black border border-purple-500/20 group-hover/item:scale-110 transition-transform">
                           {func.name[0].toUpperCase()}
                        </div>
                        <div>
                           <p className="text-base font-black text-white tracking-tight">{func.name}()</p>
                           <p className="text-[0.65rem] font-bold text-gray-600 uppercase tracking-widest mt-1 italic">{func.lines} source lines analyzed</p>
                        </div>
                     </div>
                     <span className="text-pink-500 text-sm font-black tracking-widest">{func.complexity}</span>
                  </motion.div>
               ))}
            </div>
         </div>

         <div className="glass rounded-[3rem] p-10 space-y-10 border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[150px]" />
            <div className="flex items-center justify-between mb-12">
               <div>
                  <h3 className="text-2xl font-black text-white flex items-center gap-4 uppercase tracking-tighter">
                     <Activity className="text-blue-400 animate-pulse" size={32} />
                     System Scalability Matrix
                  </h3>
                  <p className="text-gray-600 text-[0.7rem] font-black uppercase tracking-[0.4em] mt-3 italic">Independent growth projection node v2.0</p>
               </div>
               <Sparkles className="text-blue-500/40 animate-pulse" size={48} />
            </div>
            <div className="h-[250px] w-full mt-10">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={perfData}>
                     <defs>
                        <linearGradient id="colorPerf" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5}/>
                           <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                     </defs>
                     <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                     <XAxis dataKey="size" axisLine={false} tickLine={false} tick={{fill: '#444', fontSize: 10, fontWeight: 'black', textAnchor: 'middle'}} dy={10} />
                     <YAxis axisLine={false} tickLine={false} tick={{fill: '#444', fontSize: 10, fontWeight: 'black'}} dx={-10} />
                     <Tooltip 
                        contentStyle={{ backgroundColor: '#05050a', border: '1px solid #ffffff10', borderRadius: '25px', padding: '15px' }} 
                        itemStyle={{ color: '#60a5fa', fontWeight: 'black', textTransform: 'uppercase', fontSize: '10px' }}
                     />
                     <Area type="monotone" dataKey="time" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPerf)" strokeWidth={6} />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* 4. AI Explanation Engine Output */}
      <div className="glass rounded-[3.5rem] p-12 space-y-10 relative overflow-hidden border-white/10">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/5 blur-[150px] -z-10 rounded-full" />
         <div className="flex items-center gap-6">
            <div className="p-6 rounded-[2rem] bg-purple-600/10 border border-purple-500/20 text-purple-400 shadow-[0_0_30px_rgba(168,85,247,0.15)] animate-pulse">
               <BrainCircuit size={40} />
            </div>
            <div>
               <h3 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">Neural Auditing Matrix</h3>
               <p className="text-gray-600 text-[0.7rem] font-black uppercase tracking-[0.5em] mt-2">Autonomous Reasoning Log v2.4</p>
            </div>
         </div>
         <div className="bg-black/40 rounded-[2.5rem] p-10 border border-white/5 relative group hover:border-purple-500/20 transition-all duration-700 shadow-2xl min-h-[250px]">
            <div className="absolute top-6 right-10 opacity-10">
               <Terminal className="text-purple-500" size={32} />
            </div>
            <div className="text-gray-300 leading-loose text-lg font-medium whitespace-pre-wrap italic font-mono">
               {showTyping && (
                 <TypingText text={data.ai_explanation} speed={10} className="w-full" />
               )}
            </div>
         </div>
      </div>

      {/* 5. Security Protocol Node */}
      <div className="glass rounded-[3.5rem] p-12 space-y-10 border-white/10">
         <div className="flex items-center justify-between">
            <div className="flex items-center gap-6 text-white text-3xl font-black tracking-tighter uppercase relative">
               <ShieldAlert className={`${data.severity === 'low' ? 'text-green-400' : data.severity === 'high' ? 'text-orange-500 drop-shadow-[0_0_10px_#f97316]' : 'text-orange-400'}`} size={48} />
               Security Protocol Map
            </div>
            <div className={`px-10 py-3 rounded-full text-[0.75rem] font-black uppercase tracking-[0.4em] border ${severityColor} bg-white/[0.02] shadow-xl`}>
               STATUS: {severityLabel}
            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {data.security_issues.map((issue, idx) => (
               <div key={idx} className="flex items-center gap-8 p-10 bg-white/[0.02] rounded-[3rem] border border-white/5 hover:border-orange-500/30 transition-all group relative overflow-hidden">
                  <div className="absolute inset-0 bg-red-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[60px]" />
                  <div className="w-16 h-16 rounded-[1.5rem] bg-orange-600/10 flex items-center justify-center text-orange-500 border border-orange-500/20 group-hover:rotate-6 transition-transform relative z-10">
                     <AlertTriangle size={28} />
                  </div>
                  <p className="text-gray-400 font-bold uppercase text-[0.75rem] tracking-tight leading-relaxed relative z-10">{issue}</p>
               </div>
            ))}
            {data.security_issues.length === 0 && (
               <div className="col-span-2 flex flex-col items-center justify-center gap-6 p-20 bg-green-500/[0.02] rounded-[4rem] border border-green-500/10 text-green-500 animate-pulse">
                  <CheckCircle2 size={80} />
                  <div className="text-center">
                     <h3 className="text-4xl font-black uppercase tracking-tighter">Sandbox Stable</h3>
                     <p className="text-xs font-black uppercase tracking-[0.4em] text-green-500/40 mt-2">Zero critical vulnerability signaturesTraversed</p>
                  </div>
               </div>
            )}
         </div>
      </div>
    </motion.div>
  )
}
