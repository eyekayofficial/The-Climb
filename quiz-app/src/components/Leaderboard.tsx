import { useState, useEffect } from 'react'
import type { Module } from '../App'
import type { QuizScore } from '../lib/supabase'
import { getLeaderboard } from '../lib/supabase'

interface Props {
  module: Module
  onBack: () => void
  onChangeModule: (m: Module) => void
}

function formatDate(iso?: string) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function medal(rank: number) {
  if (rank === 0) return '🥇'
  if (rank === 1) return '🥈'
  if (rank === 2) return '🥉'
  return `#${rank + 1}`
}

export default function Leaderboard({ module, onBack, onChangeModule }: Props) {
  const [scores, setScores] = useState<QuizScore[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    setLoading(true)
    setError('')
    getLeaderboard(module, 15)
      .then(setScores)
      .catch(() => setError('Failed to load leaderboard.'))
      .finally(() => setLoading(false))
  }, [module])

  const accentBg = module === 'kubernetes' ? 'bg-blue-600' : 'bg-red-600'
  const moduleLabel = module === 'kubernetes' ? '☸️ Kubernetes Basics' : '🔴 F5 CNF'
  const otherModule: Module = module === 'kubernetes' ? 'f5cnf' : 'kubernetes'
  const otherLabel = module === 'kubernetes' ? '🔴 F5 CNF' : '☸️ Kubernetes'

  return (
    <div className="min-h-screen flex flex-col items-center justify-start px-4 py-10">
      <div className="w-full max-w-lg space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="text-slate-400 hover:text-white transition p-2 rounded-lg hover:bg-white/10"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-white flex-1 text-center">🏆 Leaderboard</h1>
          <div className="w-16" />
        </div>

        {/* Module toggle */}
        <div className="flex rounded-xl overflow-hidden border border-white/20">
          <button
            className={`flex-1 py-2 text-sm font-medium transition ${module === module ? `${accentBg} text-white` : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
            onClick={() => {}}
          >
            {moduleLabel}
          </button>
          <button
            className="flex-1 py-2 text-sm font-medium bg-white/5 text-slate-400 hover:bg-white/10 transition"
            onClick={() => onChangeModule(otherModule)}
          >
            {otherLabel}
          </button>
        </div>

        {/* Table */}
        <div className="card p-0 overflow-hidden">
          {loading && (
            <div className="text-slate-400 text-center py-12">Loading...</div>
          )}
          {error && (
            <div className="text-red-400 text-center py-12">{error}</div>
          )}
          {!loading && !error && scores.length === 0 && (
            <div className="text-slate-500 text-center py-12">
              No scores yet. Be the first!
            </div>
          )}
          {!loading && !error && scores.length > 0 && (
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 text-xs uppercase tracking-wider">
                  <th className="text-left px-5 py-3">Rank</th>
                  <th className="text-left px-5 py-3">Player</th>
                  <th className="text-right px-5 py-3">Score</th>
                  <th className="text-right px-5 py-3">%</th>
                  <th className="text-right px-5 py-3 hidden sm:table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {scores.map((s, i) => (
                  <tr
                    key={i}
                    className={`border-b border-white/5 last:border-0 ${i < 3 ? 'bg-white/5' : ''}`}
                  >
                    <td className="px-5 py-4 text-lg">{medal(i)}</td>
                    <td className="px-5 py-4 text-white font-medium">{s.player_name}</td>
                    <td className="px-5 py-4 text-right text-slate-300">{s.score}/{s.total}</td>
                    <td className="px-5 py-4 text-right font-bold">
                      <span className={s.percentage! >= 70 ? 'text-green-400' : s.percentage! >= 50 ? 'text-yellow-400' : 'text-red-400'}>
                        {s.percentage}%
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right text-slate-500 text-sm hidden sm:table-cell">
                      {formatDate(s.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}
