import { useState } from 'react'
import Home from './components/Home'
import Quiz from './components/Quiz'
import Results from './components/Results'
import Leaderboard from './components/Leaderboard'

export type Module = 'kubernetes' | 'f5cnf'
export type Screen = 'home' | 'quiz' | 'results' | 'leaderboard'

export interface GameState {
  module: Module
  playerName: string
  score: number
  total: number
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [gameState, setGameState] = useState<GameState | null>(null)

  function startQuiz(module: Module, playerName: string) {
    setGameState({ module, playerName, score: 0, total: 0 })
    setScreen('quiz')
  }

  function finishQuiz(score: number, total: number) {
    setGameState(prev => prev ? { ...prev, score, total } : null)
    setScreen('results')
  }

  function goHome() {
    setScreen('home')
    setGameState(null)
  }

  function viewLeaderboard(module: Module) {
    setGameState(prev => prev ? { ...prev, module } : { module, playerName: '', score: 0, total: 0 })
    setScreen('leaderboard')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {screen === 'home' && (
        <Home onStart={startQuiz} onLeaderboard={viewLeaderboard} />
      )}
      {screen === 'quiz' && gameState && (
        <Quiz
          module={gameState.module}
          playerName={gameState.playerName}
          onFinish={finishQuiz}
          onQuit={goHome}
        />
      )}
      {screen === 'results' && gameState && (
        <Results
          gameState={gameState}
          onPlayAgain={() => startQuiz(gameState.module, gameState.playerName)}
          onHome={goHome}
          onLeaderboard={() => viewLeaderboard(gameState.module)}
        />
      )}
      {screen === 'leaderboard' && gameState && (
        <Leaderboard
          module={gameState.module}
          onBack={goHome}
          onChangeModule={(m) => viewLeaderboard(m)}
        />
      )}
    </div>
  )
}
