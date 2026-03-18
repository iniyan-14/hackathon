"use client"

import { motion, AnimatePresence } from "framer-motion"
import { 
  LayoutDashboard, 
  BarChart3, 
  ShieldAlert, 
  Settings, 
  BrainCircuit, 
  Activity, 
  Terminal, 
  Zap,
  ChevronRight
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const menuItems = [
  { icon: LayoutDashboard, label: "Analyzer", path: "/" },
  { icon: BarChart3, label: "Statistics", path: "/stats" },
  { icon: ShieldAlert, label: "Security", path: "/security" },
  { icon: Settings, label: "Settings", path: "/settings" },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [hovered, setHovered] = useState<string | null>(null)

  return (
    <div className="flex flex-col w-[280px] h-screen bg-black/40 backdrop-blur-3xl border-r border-white/10 p-6 space-y-10 relative z-50">
        
        {/* Logo Section */}
        <header className="flex items-center gap-3 px-2 group cursor-pointer">
           <div className="relative">
              <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-full scale-125 group-hover:scale-150 transition-all duration-700" />
              <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-white/10 relative z-10 transition-transform duration-500 group-hover:rotate-12">
                 <BrainCircuit className="text-blue-400" size={32} />
              </div>
           </div>
           <div>
              <h2 className="text-xl font-black text-white tracking-tighter uppercase leading-none">AlgoLens</h2>
              <p className="text-[0.6rem] font-bold text-blue-500/60 uppercase tracking-widest mt-1">Intelligence Node</p>
           </div>
        </header>

        {/* Navigation Matrix */}
        <nav className="flex-1 space-y-2">
           {menuItems.map((item) => {
              const isActive = pathname === item.path
              
              return (
                 <Link 
                   key={item.path} 
                   href={item.path} 
                   onMouseEnter={() => setHovered(item.path)} 
                   onMouseLeave={() => setHovered(null)}
                   className="block"
                 >
                    <div className={`relative flex items-center justify-between p-3.5 rounded-xl transition-all duration-500 group overflow-hidden ${
                       isActive 
                        ? 'bg-blue-600/10 border border-blue-500/20 text-white shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                        : 'text-gray-500 hover:bg-white/5 hover:text-white'
                    }`}>
                       {/* Connection Indicator */}
                       <AnimatePresence>
                          {isActive && (
                             <motion.div
                                layoutId="sidebar-active"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                                className="absolute left-0 w-1 h-3/5 bg-blue-500 rounded-full"
                             />
                          )}
                       </AnimatePresence>

                       <div className="flex items-center gap-3 relative z-10">
                          <item.icon size={20} className={`transition-all duration-500 ${isActive ? 'text-blue-400 scale-110' : 'group-hover:text-blue-300'}`} />
                          <span className={`text-sm font-bold tracking-tight transition-all duration-500 ${isActive ? 'translate-x-1' : 'group-hover:translate-x-1'}`}>
                             {item.label}
                          </span>
                       </div>

                       <ChevronRight 
                         size={14} 
                         className={`transition-all duration-500 opacity-0 group-hover:opacity-100 ${isActive ? 'opacity-30' : ''}`} 
                       />
                       
                       {/* Hover Glow Effect */}
                       <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                 </Link>
              )
           })}
        </nav>

        {/* Global Footer Node */}
        <footer className="pt-6 border-t border-white/5">
           <div className="flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-br from-blue-600/10 to-transparent border border-white/5 group hover:border-blue-500/20 transition-all cursor-default relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/10 blur-2xl -z-10" />
              <Zap className="text-yellow-400 group-hover:animate-pulse" size={24} />
              <div className="leading-tight">
                 <p className="text-[0.6rem] font-black text-gray-500 uppercase tracking-widest">Autonomous Agent</p>
                 <p className="text-xs font-black text-white">v4.2.0-Alpha.7</p>
              </div>
           </div>
        </footer>

    </div>
  )
}
