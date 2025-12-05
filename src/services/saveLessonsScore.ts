import { supabase } from './supabase'

interface SaveLessonScoreParams {
  userId: string
  lessonId: string
  correctAnswers: number
  wrongAnswers: number
  xpEarned: number
}

interface LessonScoreData {
  scoreId: string
  previousXP: number
}

/**
 * Salva a pontuação da lição e atualiza o XP total do usuário
 */
export const saveLessonScore = async (params: SaveLessonScoreParams) => {
  console.log('💾 Salvando pontuação:', { lessonId: params.lessonId, xpEarned: params.xpEarned })

  try {
    // 1. Verificar se já existe registro para esta lição
    const { data: existingScores, error: fetchError } = await supabase
      .from('lesson_scores')
      .select('id, xp_earned')
      .eq('user_id', params.userId)
      .eq('lesson_id', params.lessonId)
      .limit(1)

    if (fetchError) {
      console.error('❌ Erro ao buscar registro existente:', fetchError)
      return { success: false, error: fetchError as Error }
    }

    const existingScore = existingScores?.[0]
    const previousXP = existingScore?.xp_earned || 0

    // 2. Inserir ou atualizar o score
    const result = existingScore
      ? await updateLessonScore(params, existingScore.id, previousXP)
      : await insertLessonScore(params)

    if (result.error || !result.data) {
      return { success: false, error: result.error || new Error('Erro ao salvar pontuação') }
    }

    // 3. Atualizar total_xp do usuário
    const { data: profile, error: profileError } = await supabase
      .from('user_profiles')
      .select('total_xp')
      .eq('id', params.userId)
      .single()

    if (profileError) {
      console.error('❌ Erro ao buscar perfil:', profileError)
      return { success: false, error: profileError as Error }
    }

    const currentXP = profile?.total_xp || 0
    
    const xpDifference = params.xpEarned - result.data.previousXP
    const newTotalXP = currentXP + xpDifference

    console.log("Salvando xp novo:", newTotalXP);
    

    const { error: updateError } = await supabase
      .from('user_profiles')
      .update({ total_xp: newTotalXP })
      .eq('id', params.userId)

    if (updateError) {
      console.error('❌ Erro ao atualizar XP total:', updateError)
      return { success: false, error: updateError as Error }
    }

    console.log('✅ Pontuação salva com sucesso! Novo XP total:', newTotalXP)
    return {
      success: true,
      error: null,
      scoreId: result.data.scoreId,
    }
  } catch (error) {
    console.error('❌ Erro inesperado ao salvar pontuação:', error)
    return { success: false, error: error as Error }
  }
}

/**
 * Método: Cria um novo registro de pontuação
 */
const insertLessonScore = async (
  params: SaveLessonScoreParams
): Promise<{ data: LessonScoreData | null; error: Error | null }> => {
  console.log('➕ Criando novo score para lição:', params.lessonId)
  
  const { data, error } = await supabase
    .from('lesson_scores')
    .insert({
      user_id: params.userId,
      lesson_id: params.lessonId,
      correct_answers: params.correctAnswers,
      wrong_answers: params.wrongAnswers,
      xp_earned: params.xpEarned,
    })
    .select('id')
    .single()

  if (error) {
    console.error('❌ Erro ao criar score:', error)
    return { data: null, error: error as Error }
  }

  console.log('✅ Score criado:', data.id)
  return {
    data: {
      scoreId: data.id,
      previousXP: 0,
    },
    error: null,
  }
}

/**
 * Método: Atualiza um registro existente de pontuação
 */
const updateLessonScore = async (
  params: SaveLessonScoreParams,
  existingScoreId: string,
  previousXP: number
): Promise<{ data: LessonScoreData | null; error: Error | null }> => {
  console.log('🔄 Atualizando score existente:', existingScoreId)
  
  const { data, error } = await supabase
    .from('lesson_scores')
    .update({
      correct_answers: params.correctAnswers,
      wrong_answers: params.wrongAnswers,
      xp_earned: params.xpEarned,
      completed_at: new Date().toISOString(),
    })
    .eq('id', existingScoreId)
    .select('id')
    .single()

  if (error) {
    console.error('❌ Erro ao atualizar score:', error)
    return { data: null, error: error as Error }
  }

  console.log('✅ Score atualizado:', data.id)
  return {
    data: {
      scoreId: data.id,
      previousXP,
    },
    error: null,
  }
}