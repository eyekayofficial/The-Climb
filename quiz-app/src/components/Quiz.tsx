import { useState, useRef } from 'react'
import type { Module } from '../App'
import type { Question } from '../data/kubernetes'
import { kubernetesQuestions } from '../data/kubernetes'
import { f5cnfQuestions } from '../data/f5cnf'

interface Props {
  module: Module
  playerName: string
  onFinish: (score: number, total: number) => void
  onQuit: () => void
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const MODULE_META = {
  kubernetes: { label: 'Kubernetes Basics', accent: 'bg-blue-600', accentHover: 'hover:bg-blue-500' },
  f5cnf: { label: 'F5 CNF for Kubernetes', accent: 'bg-red-600', accentHover: 'hover:bg-red-500' },
}

export default function Quiz({ module, playerName, onFinish, onQuit }: Props) {
  const questions: Question[] = module === 'kubernetes' ? kubernetesQuestions : f5cnfQuestions
  const [shuffled] = useState(() => shuffle(questions))
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const scoreRef = useRef(0)
  const [displayScore, setDisplayScore] = useState(0)
  const meta = MODULE_META[module]

  const q = shuffled[current]
  const total = shuffled.length
  const progress = (current / total) * 100

  function handleSelect(idx: number) {
    if (revealed) return
    setSelected(idx)
    setRevealed(true)
    if (idx === q.correct) {
      scoreRef.current += 1
      setDisplayScore(scoreRef.current)
    }
  }

  function next() {
    if (current + 1 >= total) {
      onFinish(scoreRef.current, total)
      return
    }
    setCurrent(c => c + 1)
    setSelected(null)
    setRevealed(false)
  }

  const optionClass = (idx: number) => {
    const base = 'w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 text-sm sm:text-base'
    if (!revealed) {
      return `${base} border-white/20 bg-white/5 hover:bg-white/15 hover:border-white/40 text-white cursor-pointer`
    }
    if (idx === q.correct) {
      return `${base} border-green-500 bg-green-500/20 text-green-300 cursor-default`
    }
    if (idx === selected) {
      return `${base} border-red-500 bg-red-500/20 text-red-300 cursor-default`
    }
    return `${base} border-white/10 bg-white/[0.03] text-slate-500 cursor-default`
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-slate-400 text-sm">{meta.label}</span>
            <div className="text-white font-semibold">{playerName}</div>
          </div>
          <div className="text-right">
            <div className="text-slate-400 text-sm">Score</div>
            <div className="text-white font-bold text-xl">{displayScore}/{current}</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className={`h-full ${meta.accent} transition-all duration-500`}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="text-slate-400 text-sm text-center">
          Question {current + 1} of {total}
        </div>

        {/* Question card */}
        <div className="card space-y-5">
          <h2 className="text-white text-lg sm:text-xl font-semibold leading-snug">
            {q.question}
          </h2>

          <div className="space-y-3">
            {q.options.map((opt, idx) => (
              <button
                key={idx}
                className={optionClass(idx)}
                onClick={() => handleSelect(idx)}
                disabled={revealed}
              >
                <span className="font-medium mr-2 opacity-60">
                  {String.fromCharCode(65 + idx)}.
                </span>
                {opt}
              </button>
            ))}
          </div>

          {/* Explanation */}
          {revealed && (
            <div className={`rounded-xl p-4 border text-sm ${
              selected === q.correct
                ? 'bg-green-500/10 border-green-500/40'
                : 'bg-amber-500/10 border-amber-500/40'
            }`}>
              <div className={`font-semibold mb-1 ${selected === q.correct ? 'text-green-400' : 'text-amber-400'}`}>
                {selected === q.correct ? '✅ Correct!' : '❌ Incorrect'}
              </div>
              <p className="text-slate-300">{q.explanation}</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onQuit}
            className="btn-primary bg-white/10 hover:bg-white/20 border border-white/20 text-sm"
          >
            ✕ Quit
          </button>
          {revealed && (
            <button
              onClick={next}
              className={`btn-primary flex-1 ${meta.accent} ${meta.accentHover} text-base`}
            >
              {current + 1 >= total ? '🏁 See Results' : 'Next →'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
