import { useState } from 'react'
import type { Module } from '../App'

interface Props {
  onStart: (module: Module, playerName: string) => void
  onLeaderboard: (module: Module) => void
}

const modules = [
  {
    id: 'kubernetes' as Module,
    title: 'Kubernetes Basics',
    emoji: '☸️',
    description: 'Pods, Deployments, Services, Storage, and the Control Plane',
    gradient: 'from-blue-600 to-blue-800',
    border: 'border-blue-500/40',
    badge: '20 Questions',
  },
  {
    id: 'f5cnf' as Module,
    title: 'F5 CNF for Kubernetes',
    emoji: '🔴',
    description: 'CIS, SPK, NGINX Ingress, BIG-IP integration, and 5G use cases',
    gradient: 'from-red-600 to-red-800',
    border: 'border-red-500/40',
    badge: '20 Questions',
  },
]

export default function Home({ onStart, onLeaderboard }: Props) {
  const [playerName, setPlayerName] = useState('')
  const [selected, setSelected] = useState<Module | null>(null)
  const [error, setError] = useState('')

  function handleStart() {
    if (!playerName.trim()) {
      setError('Please enter your name to continue.')
      return
    }
    if (!selected) {
      setError('Please select a quiz module.')
      return
    }
    onStart(selected, playerName.trim())
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="text-5xl mb-2">☸️</div>
          <h1 className="text-4xl font-bold text-white tracking-tight">
            K8s & F5 CNF Quiz
          </h1>
          <p className="text-slate-400 text-lg">
            Test your knowledge of Kubernetes and F5 Cloud Native Functions
          </p>
        </div>

        {/* Name input */}
        <div className="card">
          <label className="block text-slate-300 text-sm font-medium mb-2">
            Your Name
          </label>
          <input
            type="text"
            value={playerName}
            onChange={e => { setPlayerName(e.target.value); setError('') }}
            placeholder="Enter your name..."
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            maxLength={32}
            onKeyDown={e => e.key === 'Enter' && handleStart()}
          />
        </div>

        {/* Module cards */}
        <div className="space-y-3">
          <p className="text-slate-400 text-sm font-medium px-1">Choose a module</p>
          {modules.map(mod => (
            <button
              key={mod.id}
              onClick={() => { setSelected(mod.id); setError('') }}
              className={`w-full text-left rounded-2xl border p-5 transition-all duration-200 ${mod.border} ${
                selected === mod.id
                  ? `bg-gradient-to-r ${mod.gradient} border-opacity-100 ring-2 ring-white/30`
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{mod.emoji}</span>
                  <div>
                    <div className="text-white font-semibold text-lg">{mod.title}</div>
                    <div className="text-slate-300 text-sm mt-0.5">{mod.description}</div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">
                    {mod.badge}
                  </span>
                  {selected === mod.id && (
                    <span className="text-green-400 text-xl">✓</span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {error && (
          <p className="text-red-400 text-sm text-center">{error}</p>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleStart}
            className="btn-primary flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-lg py-4"
          >
            Start Quiz →
          </button>
          <button
            onClick={() => {
              if (!selected) { setError('Select a module to view its leaderboard.'); return }
              onLeaderboard(selected)
            }}
            className="btn-primary sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20"
          >
            🏆 Leaderboard
          </button>
        </div>
      </div>
    </div>
  )
}
