import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/services/supabase'
import { useEffect, useState, useCallback } from 'react'

/**
 * Hook para buscar lições completadas do Supabase
 * Retorna array com IDs das lições que o usuário completou
 */
export const useCompletedLessons = () => {
  const { user } = useAuth()
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  // Função que busca lições completadas do Supabase
  const fetchCompletedLessons = useCallback(async () => {
    console.log('🔍 [useCompletedLessons] Iniciando busca de lições completadas...')

    // 1. Se não tem usuário, não há lições completadas
    if (!user) {
      console.log('⚠️ [useCompletedLessons] Usuário não encontrado, retornando array vazio')
      setCompletedLessons([])
      setLoading(false)
      return
    }

    console.log('👤 [useCompletedLessons] Usuário encontrado:', user.id)

    try {
      setLoading(true)

      // 2. Buscar todas as lições completadas do usuário
      console.log('📡 [useCompletedLessons] Buscando do Supabase...')
      const { data, error } = await supabase
        .from('lesson_scores')
        .select('lesson_id')              // Busca apenas o ID da lição
        .eq('user_id', user.id)          // Filtra pelo usuário logado

      if (error) {
        console.error('❌ [useCompletedLessons] Erro ao buscar lições completadas:', error)
        setCompletedLessons([])
      } else {
        console.log('📦 [useCompletedLessons] Dados retornados do Supabase:', data)

        // 3. Extrai apenas os IDs das lições
        // data = [{ lesson_id: 'js-beginner-1' }, { lesson_id: 'js-beginner-2' }]
        // lessonIds = ['js-beginner-1', 'js-beginner-2']
        const lessonIds = data?.map(score => score.lesson_id) || []
        console.log('✅ [useCompletedLessons] Lições completadas extraídas:', lessonIds)
        console.log('📊 [useCompletedLessons] Total de lições completadas:', lessonIds.length)
        setCompletedLessons(lessonIds)
      }
    } catch (error) {
      console.error('❌ [useCompletedLessons] Erro inesperado ao buscar lições:', error)
      setCompletedLessons([])
    } finally {
      setLoading(false)
      console.log('🏁 [useCompletedLessons] Busca finalizada, loading = false')
    }
  }, [user])

  // 4. Buscar lições quando o componente monta ou usuário muda
  useEffect(() => {
    fetchCompletedLessons()
  }, [fetchCompletedLessons])

  // 5. Retorna: lições completadas, estado de loading, e função de refresh
  return {
    completedLessons,  // Array com IDs das lições: ['js-beginner-1', 'js-beginner-2']
    loading,          // true enquanto está carregando
    refresh: fetchCompletedLessons  // Função para recarregar manualmente
  }
}
