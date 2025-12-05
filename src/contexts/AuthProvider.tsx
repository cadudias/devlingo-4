// ------------------------------------------------------------
// 4. PROVIDER (AuthProvider)
// ------------------------------------------------------------
// O Provider é o componente que "fornece" os dados para todos
// os componentes filhos. Ele deve envolver toda a aplicação.

import { useEffect, useState, type ReactNode } from "react"
import { AuthContext, type AuthContextType } from "./AuthContext"
import type { User } from "@supabase/supabase-js"
import { supabase } from "@/services/supabase"
import { createOrUpdateUserProfile } from "@/services/userProfile"

interface AuthProviderProps {
  children: ReactNode  // Os componentes filhos que terão acesso ao contexto
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  // Estado que guarda os dados do usuário (null = não logado)
  const [user, setUser] = useState<User | null>(null)

  // Estado que indica se estamos verificando a autenticação
  // Importante para não mostrar tela de login enquanto verifica
  const [loading, setLoading] = useState(true)

  // ----------------------------------------------------------
  // 4.1 VERIFICAR LOGIN AO CARREGAR A PÁGINA
  // ----------------------------------------------------------
  // useEffect com [] executa apenas UMA VEZ quando o componente monta.
  // Aqui verificamos se já existe um login salvo no localStorage.

  useEffect(() => {
    // onAuthStateChange já dispara INITIAL_SESSION na inicialização,
    // então não precisa chamar getSession() separadamente
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        console.log('🔄 Auth state changed:', event, session?.user?.email)
        
        // Atualizar estado com o usuário da sessão
        setUser(session?.user ?? null)

        // Marcar como carregado após o primeiro evento (INITIAL_SESSION)
        if (event === 'INITIAL_SESSION') {
          setLoading(false)
        }
      }
    )

    // Cleanup: remove o listener quando o componente desmonta
    return () => {
      subscription.unsubscribe()
    }
  }, [])

  const login = async (email: string, password: string) => {
    console.log('🔐 Iniciando login:', email)
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    })

    if (error) {
      console.error('❌ Erro no login:', error.message)
      
      // Traduzir mensagens de erro comuns para português
      if (error.message === 'Invalid login credentials') {
        error.message = 'Email ou senha incorretos'
      } else if (error.message === 'Email not confirmed') {
        error.message = 'Email não confirmado. Verifique sua caixa de entrada.'
      } else if (error.message === 'Too many requests') {
        error.message = 'Muitas tentativas. Tente novamente em alguns instantes.'
      }
      
      return { error }
    }

    console.log('✅ Login realizado com sucesso:', data.user?.id)
    // O estado será atualizado automaticamente pelo onAuthStateChange
    return { error: null }
  }

  const logout = async () => {
    // Faz logout no Supabase
    await supabase.auth.signOut()
    // O estado será atualizado automaticamente pelo onAuthStateChange
  }

  const signUp = async (name: string, email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      console.error("❌ Erro ao criar conta:", error);
      return { error }
    }

    // Criar perfil no banco de dados se o usuário foi criado
    // Isso funciona mesmo sem sessão )
    if (data.user) {
      await createOrUpdateUserProfile({
        id: data.user.id,
        email: data.user.email ?? email,
        name: name ?? null,
      })
    }

    return { error: null }
  }

  // ----------------------------------------------------------
  // 4.4 VALOR DO CONTEXTO
  // ----------------------------------------------------------
  // Este objeto contém tudo que será disponibilizado para os
  // componentes que usarem useAuth().

  const value: AuthContextType = {
    user,                          // Dados do usuário
    isAuthenticated: !!user,       // !! converte para boolean (true se user existe)
    loading,                       // Se está carregando
    login,                         // Função de login
    logout,                         // Função de logout,
    signUp,                         // Função de signUp
  }

  // ----------------------------------------------------------
  // 4.5 RENDERIZAÇÃO
  // ----------------------------------------------------------
  // O Provider envolve os children e passa o value para eles.

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}