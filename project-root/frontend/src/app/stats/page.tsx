"use client"

import { useAnalysisStore } from "@/store/useAnalysisStore"
import { motion, AnimatePresence } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, Cell, PieChart, Pie } from 'recharts'
import { Activity, Database, TrendingUp, Zap, PieChart as PieIcon, BarChart3, Code, FileCode, Sparkles } from "lucide-react"
import { useEffect, useState } from "react"

export default function StatsPage() {
  const { history, getStats } = useAnalysisStore()
  const stats = getStats()

  const complexityData = history.slice(0, 7).reverse().map((item: any) => ({
    name: new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    score: item.score,
    time: parseFloat(item.execution_time)
  }))

  const methodDistribution = Object.entries(
    history.reduce((acc: any, curr: any) => {
      acc[curr.method] = (acc[curr.method] || 0) + 1
      return acc
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value }))

  const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#ec4899']

  return (
    <div className="max-w-6xl mx-auto space-y-16 px-10 md:px-20 py-16 relative overflow-hidden">
          
          {/* Ambient Node Glows */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/5 blur-[150px] -z-10 rounded-full animate-pulse-glow" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/5 blur-[200px] -z-10 rounded-full animate-pulse" />

          <header className="space-y-6 text-center md:text-left relative">
             <motion.div 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass border border-blue-500/20 text-blue-400 text-[0.65rem] font-black uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(59,130,246,0.1)]"
             >
                <Activity size={12} className="animate-pulse" />
                <span>Global Intelligence Node Matrix</span>
             </motion.div>
             <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none relative">
                Neural Performance <br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-500 to-purple-500 typewriter-cursor">Analytics Matrix</span>
             </h1>
             <p className="text-[0.7rem] font-black text-gray-600 uppercase tracking-[0.5em] mt-4 max-w-2xl leading-relaxed italic">Live scalability metrics projection engine v2.4.0</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
             <StatCard icon={Activity} label="System Analyses" value={stats.total} trend="+4.1%" delay={0.1} />
             <StatCard icon={Database} label="Neural Hubs" value={stats.repoCount} trend="Active" delay={0.2} />
             <StatCard icon={Code} label="Code Snippets" value={stats.codeCount} trend="Scanned" delay={0.3} />
             <StatCard icon={Zap} label="Average Scalability" value={stats.avgScore} trend="+6.2%" delay={0.4} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               className="lg:col-span-2 glass rounded-[3.5rem] border border-white/10 p-12 overflow-hidden relative group shadow-2xl"
             >
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[100px]" />
                <div className="flex items-center justify-between mb-12">
                   <h3 className="text-2xl font-black text-white flex items-center gap-4">Efficiency Scaling <TrendingUp className="text-cyan-400 animate-pulse" size={24} /></h3>
                   <span className="text-[0.65rem] font-black text-gray-600 uppercase tracking-[0.3em] italic">Last 7 Neural Cycles</span>
                </div>
                <div className="h-[350px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={complexityData}>
                        <defs>
                          <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
                        <XAxis dataKey="name" stroke="#444" fontSize={10} axisLine={false} tickLine={false} tick={{fontWeight: 'black'}} />
                        <YAxis stroke="#444" fontSize={10} axisLine={false} tickLine={false} tick={{fontWeight: 'black'}} />
                        <Tooltip contentStyle={{ backgroundColor: '#05050a', border: '1px solid #ffffff10', borderRadius: '25px', padding: '15px' }} />
                        <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" strokeWidth={6} />
                      </AreaChart>
                   </ResponsiveContainer>
                </div>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.6 }}
               className="glass rounded-[3.5rem] border border-white/10 p-12 shadow-2xl group overflow-hidden relative"
             >
                <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-[100px]" />
                <div className="flex items-center gap-4 mb-12">
                   <PieIcon size={24} className="text-purple-400" />
                   <h3 className="text-2xl font-black text-white uppercase tracking-tighter">Usage Matrix</h3>
                </div>
                <div className="h-[300px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={methodDistribution} innerRadius={70} outerRadius={95} paddingAngle={10} dataKey="value" stroke="none">
                           {methodDistribution.map((entry: any, index: number) => (
                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                           ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                   </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-8">
                   {methodDistribution.map((entry, index) => (
                      <div key={entry.name} className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5 group/item">
                         <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_10px_currentColor] group-hover/item:scale-125 transition-transform" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                         <span className="text-[0.65rem] font-black text-gray-500 truncate uppercase tracking-widest">{entry.name}</span>
                      </div>
                   ))}
                </div>
             </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="glass rounded-[3.5rem] border border-white/10 p-12 shadow-2xl"
          >
             <h3 className="text-2xl font-black text-white mb-10 flex items-center gap-4 uppercase tracking-tighter">
                <Sparkles className="text-blue-500 animate-pulse shadow-sm" size={28} />
                Recent Neural Activity
             </h3>
             <div className="space-y-6">
                {history.slice(0, 5).map((item: any, i: number) => (
                   <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 + i * 0.1 }}
                      key={item.id} 
                      className="flex items-center justify-between p-6 bg-white/[0.02] rounded-[2.5rem] border border-white/5 hover:bg-white/[0.05] hover:border-blue-500/30 transition-all cursor-default group"
                   >
                      <div className="flex items-center gap-6">
                         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xs shadow-inner transition-transform group-hover:scale-110 ${item.input_type === 'repo' ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.15)]' : 'bg-purple-600/10 text-purple-400 border border-purple-500/20 shadow-[0_0_15px_rgba(168,85,247,0.15)]'}`}>
                            {item.input_type === 'repo' ? <Database size={24} /> : <FileCode size={24} />}
                         </div>
                         <div>
                            <p className="text-lg font-black text-white tracking-tight truncate max-w-[200px] md:max-w-md italic">"{item.repo_url || 'Source Neural Blob'}"</p>
                            <p className="text-[0.65rem] font-black text-gray-600 uppercase tracking-[0.3em] mt-1">{item.language} Node • {item.method} Node</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="text-2xl font-black text-blue-500 tracking-tighter neon-text">{item.time_complexity}</p>
                         <p className="text-[0.6rem] font-black text-gray-700 uppercase tracking-[0.4em] mt-1">Audit Node: {new Date(item.timestamp).toLocaleDateString()}</p>
                      </div>
                   </motion.div>
                ))}
             </div>
          </motion.div>

    </div>
  )
}

function StatCard({ icon: Icon, label, value, trend, delay }: any) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0
      const target = typeof value === 'number' ? value : 0
      if (target === 0) return setDisplayValue(value as any)
      
      const interval = setInterval(() => {
        current += Math.ceil((target - current) / 10)
        setDisplayValue(current)
        if (current >= target) {
          setDisplayValue(target)
          clearInterval(interval)
        }
      }, 30)
    }, (delay * 1000) + 500)
    return () => clearTimeout(timer)
  }, [value, delay])

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass rounded-[3rem] border border-white/10 p-10 space-y-6 shadow-2xl relative group overflow-hidden"
    >
       <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-[60px]" />
       <div className="flex items-center justify-between relative z-10">
          <div className="p-4 rounded-[1.5rem] bg-white/[0.03] border border-white/5 text-blue-400 shadow-inner group-hover:rotate-12 transition-transform">
             <Icon size={24} />
          </div>
          {trend && (
            <motion.span 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: delay + 0.5 }}
               className={`text-[0.65rem] font-black px-4 py-1.5 rounded-full border ${trend.includes('+') ? 'text-green-400 bg-green-500/10 border-green-500/20' : 'text-blue-400 bg-blue-500/10 border-blue-500/20'} shadow-sm`}
            >
               {trend}
            </motion.span>
          )}
       </div>
       <div className="relative z-10">
          <p className="text-[0.7rem] font-black text-gray-700 uppercase tracking-[0.4em] mb-2">{label}</p>
          <p className="text-4xl font-black text-white tracking-tighter truncate">{displayValue}</p>
       </div>
    </motion.div>
  )
}
