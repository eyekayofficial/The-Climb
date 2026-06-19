import { useState, useEffect } from 'react'
import type { GameState } from '../App'
import { saveScore } from '../lib/supabase'

interface Props {
  gameState: GameState
  onPlayAgain: () => void
  onHome: () => void
  onLeaderboard: () => void
}

function getGrade(pct: number): { label: string; color: string; emoji: string } {
  if (pct >= 90) return { label: 'Expert', color: 'text-green-400', emoji: '🏆' }
  if (pct >= 70) return { label: 'Proficient', color: 'text-blue-400', emoji: '🎯' }
  if (pct >= 50) return { label: 'Learning', color: 'text-yellow-400', emoji: '📚' }
  return { label: 'Needs Practice', color: 'text-red-400', emoji: '💪' }
}

export default function Results({ gameState, onPlayAgain, onHome, onLeaderboard }: Props) {
  const { module, playerName, score, total } = gameState
  const pct = total > 0 ? Math.round((score / total) * 100) : 0
  const grade = getGrade(pct)
  const [saved, setSaved] = useState(false)
  const [saveError, setSaveError] = useState('')

  const moduleLabel = module === 'kubernetes' ? 'Kubernetes Basics' : 'F5 CNF for Kubernetes'
  const accentColor = module === 'kubernetes' ? 'from-blue-600 to-blue-800' : 'from-red-600 to-red-800'

  useEffect(() => {
    if (total === 0) return
    saveScore({ player_name: playerName, module, score, total })
      .then(() => setSaved(true))
      .catch(() => setSaveError('Could not save score.'))
  }, [])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Score card */}
        <div className={`rounded-3xl p-8 bg-gradient-to-br ${accentColor} shadow-2xl text-center space-y-4`}>
          <div className="text-5xl">{grade.emoji}</div>
          <h1 className="text-3xl font-bold text-white">{grade.label}</h1>
          <p className="text-white/80">{playerName} — {moduleLabel}</p>
          <div className="text-6xl font-black text-white">{pct}%</div>
          <p className="text-white/70 text-lg">{score} / {total} correct</p>

          {/* Visual bar */}
          <div className="h-3 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-1000"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Save status */}
        {saved && (
          <p className="text-center text-green-400 text-sm">✓ Score saved to leaderboard</p>
        )}
        {saveError && (
          <p className="text-center text-red-400 text-sm">{saveError}</p>
        )}

        {/* Actions */}
        <div className="space-y-3">
          <button
            onClick={onLeaderboard}
            className="btn-primary w-full bg-white/10 hover:bg-white/20 border border-white/20 text-base"
          >
            🏆 View Leaderboard
          </button>
          <button
            onClick={onPlayAgain}
            className={`btn-primary w-full bg-gradient-to-r ${accentColor} hover:opacity-90 text-base`}
          >
            🔄 Play Again
          </button>
          <button
            onClick={onHome}
            className="btn-primary w-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 text-sm"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  )
}
