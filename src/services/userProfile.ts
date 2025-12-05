// src/services/userProfile.ts
import { supabase } from '@/services/supabase'

export async function createOrUpdateUserProfile(params: {
  id: string
  email: string
  name?: string | null
}) {
  const { id, email, name } = params
  
  if (!id || !email) return { error: new Error('Dados de usuário inválidos') }

  try {
    const { data: existing, error: fetchError } = await supabase
      .from('user_profiles')
      .select('id')
      .eq('id', id)
      .single()

    if (existing && !fetchError) return { error: null }

    const { error: insertError } = await supabase
      .from('user_profiles')
      .insert({
        id,
        email,
        name: name ?? null,
        total_xp: 0,
      })

    if (insertError) return { error: insertError }
    return { error: null }
  } catch (error) {
    return { error: error as Error }
  }
}