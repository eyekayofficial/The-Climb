import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export interface QuizScore {
  id?: string
  player_name: string
  module: 'kubernetes' | 'f5cnf'
  score: number
  total: number
  percentage?: number
  created_at?: string
}

export async function saveScore(entry: Omit<QuizScore, 'id' | 'percentage' | 'created_at'>) {
  const { data, error } = await supabase.from('quiz_scores').insert(entry).select().single()
  if (error) throw error
  return data as QuizScore
}

export async function getLeaderboard(module: 'kubernetes' | 'f5cnf', limit = 10) {
  const { data, error } = await supabase
    .from('quiz_scores')
    .select('player_name, score, total, percentage, created_at')
    .eq('module', module)
    .order('percentage', { ascending: false })
    .order('created_at', { ascending: true })
    .limit(limit)
  if (error) throw error
  return data as QuizScore[]
}
