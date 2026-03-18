"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, Globe, Code, Zap, Database, Terminal, CircuitBoard } from "lucide-react"
import { useSound } from "@/hooks/useSound"
import dynamic from "next/dynamic"

const Editor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-black/20 animate-pulse flex items-center justify-center text-[0.6rem] font-black uppercase tracking-[0.4em] text-blue-500/40">Initializing Monaco Engine...</div>
}) as any

interface AnalyzerInputProps {
  onAnalyze: (payload: { repo_url?: string; code?: string }) => void
  isLoading: boolean
}

export default function AnalyzerInput({ onAnalyze, isLoading }: AnalyzerInputProps) {
  const [input, setInput] = useState("")
  const [activeTab, setActiveTab] = useState<'repo' | 'code'>('repo')
  const [isFocused, setIsFocused] = useState(false)
  const { playClick, playProcess } = useSound()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    
    playProcess()
    if (activeTab === 'repo') {
      onAnalyze({ repo_url: input })
    } else {
      onAnalyze({ code: input })
    }
  }

  const handleFocus = () => {
    setIsFocused(true)
    playClick()
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 1 }}
      className="max-w-4xl mx-auto w-full relative z-20 px-4"
    >
      {/* Agent Status Bar Node */}
      <div className="flex items-center justify-between mb-4 px-8 text-[0.6rem] font-black uppercase tracking-[0.4em] text-blue-500/40">
         <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span>AI Status: Active Intelligence</span>
         </div>
         <div className="flex items-center gap-3">
            <span>Processing Engine: Node-4.2 Online</span>
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
         </div>
      </div>

      <div className={`glass rounded-[2rem] p-6 transition-all duration-500 relative ${isFocused ? 'ring-4 ring-blue-500/10 shadow-[0_0_80px_rgba(59,130,246,0.1)] border-blue-500/30' : 'border-white/10'}`}>
         
         <AnimatePresence>
            {isFocused && (
               <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-purple-600/5 pointer-events-none rounded-[2rem]"
               />
            )}
         </AnimatePresence>

         <div className="flex flex-col gap-6">
            <div className="flex justify-center">
              <div className="flex p-1 bg-white/[0.03] rounded-full border border-white/5">
                 <TabButton 
                    active={activeTab === 'repo'} 
                    onClick={() => { setActiveTab('repo'); playClick(); }} 
                    icon={Globe} 
                    label="Neural Repo" 
                 />
                 <TabButton 
                    active={activeTab === 'code'} 
                    onClick={() => { setActiveTab('code'); playClick(); }} 
                    icon={Terminal} 
                    label="Raw Source" 
                 />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
               <div className="relative group">
                  <div className="absolute left-4 top-4 text-gray-700 group-hover:text-blue-500 transition-colors z-10">
                     {activeTab === 'repo' ? <Database size={20} className="animate-pulse" /> : <CircuitBoard size={20} className="animate-pulse" />}
                  </div>
                  
                  {activeTab === 'repo' ? (
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onFocus={handleFocus}
                      onBlur={() => setIsFocused(false)}
                      placeholder="Enter GitHub repository URL node..."
                      className="w-full bg-black/40 p-4 pl-12 rounded-2xl border border-white/20 outline-none text-white text-lg font-bold placeholder:text-gray-700 placeholder:font-black placeholder:uppercase placeholder:text-[0.65rem] placeholder:tracking-[0.3em] transition-all focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <div className="w-full bg-black/60 rounded-2xl border border-white/20 overflow-hidden min-h-[300px] h-[400px]">
                      <Editor
                        height="100%"
                        defaultLanguage="python"
                        theme="vs-dark"
                        value={input}
                        onChange={(val: string | undefined) => setInput(val || "")}
                        onMount={() => handleFocus()}
                        options={{
                          fontSize: 14,
                          fontFamily: "var(--font-mono)",
                          minimap: { enabled: false },
                          padding: { top: 20 },
                          scrollBeyondLastLine: false,
                          automaticLayout: true,
                          scrollbar: {
                            vertical: 'hidden',
                          },
                          lineNumbers: 'on',
                          glyphMargin: false,
                          folding: true,
                          lineDecorationsWidth: 0,
                          lineNumbersMinChars: 3
                        }}
                      />
                    </div>
                  )}
                  
                  <div className="absolute left-8 bottom-4 text-blue-500 font-black text-xl opacity-60 animate-pulse font-mono tracking-tighter shrink-0 pointer-events-none select-none">
                    {activeTab === 'code' ? "" : ""}
                  </div>
               </div>

               <div className="flex justify-center">
                 <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isLoading || !input.trim()}
                    className={`group relative overflow-hidden py-4 px-12 rounded-full font-black uppercase tracking-[0.3em] text-[0.8rem] transition-all duration-500 ${
                      isLoading || !input.trim() 
                       ? 'bg-white/5 text-gray-700 cursor-not-allowed border border-white/5' 
                       : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:shadow-[0_20px_40px_rgba(37,99,235,0.4)] border border-white/10'
                    }`}
                 >
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-white/10 blur-sm pointer-events-none" />
                    <div className="flex items-center justify-center gap-4 relative z-10">
                       <Zap size={18} className={isLoading ? 'animate-spin' : 'animate-pulse text-yellow-400 shadow-sm'} />
                       <span>{isLoading ? 'Processing Neural Nodes...' : 'Engage Analysis'}</span>
                    </div>
                 </motion.button>
               </div>
            </form>
         </div>
      </div>
    </motion.div>
  )
}

function TabButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3 px-8 py-3 rounded-full text-[0.7rem] font-black uppercase tracking-[0.2em] transition-all duration-500 relative ${
        active 
          ? 'text-white bg-blue-600/30 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]' 
          : 'text-gray-600 hover:text-gray-400'
      }`}
    >
       <Icon size={16} className={active ? 'text-blue-400' : 'text-gray-700'} />
       <span>{label}</span>
       {active && (
          <motion.div
             layoutId="tab-active"
             className="absolute inset-0 bg-blue-500/5 blur-xl -z-10 rounded-full"
          />
       )}
    </button>
  )
}
