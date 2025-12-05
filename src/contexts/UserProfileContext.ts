import { createContext, useContext } from 'react'

export interface UserProfile {
  id: string
  email: string
  name: string | null
  total_xp: number
}

export interface CompletedLesson {
  id: string
  lesson_id: string
  correct_answers: number
  wrong_answers: number
  xp_earned: number
  completed_at: string
}

export interface UserProfileContextType {
  profile: UserProfile | null
  completedLessons: CompletedLesson[]
  loading: boolean
  error: Error | null
  refreshProfile: () => Promise<void>
}

export const UserProfileContext = createContext<UserProfileContextType | undefined>(undefined)

export const useUserProfile = () => {
  const context = useContext(UserProfileContext)
  if (!context) {
    throw new Error('useUserProfile deve ser usado dentro de UserProfileProvider')
  }
  return context
}

