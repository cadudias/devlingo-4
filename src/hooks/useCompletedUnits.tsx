import { useCompletedLessons } from './useCompletedLessons'
import { lessonsData } from '@/mocks/lessonsData'
import { useMemo } from 'react'

/**
 * Hook que calcula quais unidades estão completas
 * Usa useCompletedLessons internamente para buscar lições completadas
 * e calcula quais unidades têm todas as lições completas
 */
export const useCompletedUnits = () => {
  // 1. Buscar lições completadas (usa hook base)
  const { completedLessons, loading, refresh } = useCompletedLessons()

  // 2. Calcular unidades completadas baseado nas lições completadas
  const completedUnits = useMemo(() => {
    console.log('🔄 [useCompletedUnits] Recalculando unidades completadas...')
    console.log('📚 [useCompletedUnits] Lições completadas recebidas:', completedLessons)

    // Para cada unidade (1 a 5), verifica se está completa
    const units = [1, 2, 3, 4, 5].filter(unitId => {
      // 2.1. Busca todas as lições desta unidade específica
      const unitLessons = lessonsData.filter(lesson => lesson.unitId === unitId)
      console.log(`📦 [useCompletedUnits] Unidade ${unitId}: ${unitLessons.length} lições encontradas`)
      console.log(`📝 [useCompletedUnits] IDs das lições da unidade ${unitId}:`, unitLessons.map(l => l.id))

      // 2.2. Se a unidade não tem lições, não está completa
      if (unitLessons.length === 0) {
        console.log(`⚠️ [useCompletedUnits] Unidade ${unitId} não tem lições, retornando false`)
        return false
      }

      // 2.3. Verifica se TODAS as lições da unidade estão completadas
      const allCompleted = unitLessons.every(lesson => {
        const isCompleted = completedLessons.includes(lesson.id)
        console.log(`  ✓ [useCompletedUnits] Lição ${lesson.id} está completa? ${isCompleted}`)
        return isCompleted
      })

      console.log(`✅ [useCompletedUnits] Unidade ${unitId} está completa? ${allCompleted}`)
      return allCompleted
    })

    console.log('🎯 [useCompletedUnits] Unidades completadas:', units)
    return units
  }, [completedLessons]) // Recalcula quando completedLessons muda

  // 3. Função auxiliar: verifica se uma unidade específica está completa
  const isUnitCompleted = (unitId: number): boolean => {
    const isCompleted = completedUnits.includes(unitId)
    console.log(`🔍 [useCompletedUnits] isUnitCompleted(${unitId}): ${isCompleted}`)
    return isCompleted
  }

  // 4. Retornar dados calculados
  return {
    completedUnits,      // Array com IDs das unidades completas: [1, 2, 3]
    isUnitCompleted,      // Função helper para verificar unidade específica
    loading,              // Estado de loading (herdado de useCompletedLessons)
    refresh,              // Função para recarregar (herdado de useCompletedLessons)
  }
}
