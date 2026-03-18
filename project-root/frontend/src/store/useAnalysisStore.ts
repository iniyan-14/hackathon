import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface AnalysisResult {
  id: string
  timestamp: number
  input_type: 'repo' | 'code'
  language: string
  method: string
  time_complexity: string
  optimized_complexity: string
  execution_time: string
  security_issues: string[]
  severity: string
  ai_explanation: string
  confidence: number
  score: number
  repo_url?: string
  functions: Array<{name: string, complexity: string, lines: number}>
  rewrite_suggestion: string
  memory_usage: string
}

interface AnalysisState {
  history: AnalysisResult[]
  addResult: (result: Omit<AnalysisResult, 'id' | 'timestamp'>) => void
  clearHistory: () => void
  getStats: () => {
    total: number
    repoCount: number
    codeCount: number
    avgComplexity: string
    mostCommonMethod: string
    avgScore: number
  }
}

export const useAnalysisStore = create<AnalysisState>()(
  persist(
    (set, get) => ({
      history: [],
      addResult: (result) => {
        const newEntry = {
          ...result,
          id: Math.random().toString(36).substring(7),
          timestamp: Date.now()
        }
        set((state) => ({ history: [newEntry, ...state.history] }))
      },
      clearHistory: () => set({ history: [] }),
      getStats: () => {
        const history = get().history
        if (history.length === 0) return { total: 0, repoCount: 0, codeCount: 0, avgComplexity: 'N/A', mostCommonMethod: 'N/A', avgScore: 0 }
        
        const counts: Record<string, number> = {}
        let scoreSum = 0
        let repoCount = 0
        let codeCount = 0

        history.forEach(r => {
          if (!r.method) return
          counts[r.method] = (counts[r.method] || 0) + 1
          scoreSum += r.score || 0
          if (r.input_type === 'repo') repoCount++
          else codeCount++
        })
        
        const methodEntries = Object.entries(counts)
        const mostCommonMethod = methodEntries.length > 0 ? methodEntries.reduce((a, b) => a[1] > b[1] ? a : b)[0] : 'N/A'
        
        return {
          total: history.length,
          repoCount,
          codeCount,
          avgComplexity: history[0]?.time_complexity || 'N/A',
          mostCommonMethod,
          avgScore: Math.round(scoreSum / (history.length || 1))
        }
      }
    }),
    {
      name: 'algo-lens-storage'
    }
  )
)
