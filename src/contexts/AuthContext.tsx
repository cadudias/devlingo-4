// ------------------------------------------------------------
// 1. DEFINIÇÃO DOS TIPOS
// ------------------------------------------------------------
// Definimos a "forma" dos dados que o contexto vai fornecer.
// Isso ajuda o TypeScript a verificar se estamos usando corretamente.

import { createContext, useContext } from "react"
import type { User, AuthError } from '@supabase/supabase-js'

export interface AuthContextType {
  user: User | null           // Dados do usuário (ou null se não logado)
  isAuthenticated: boolean    // true se logado, false se não
  loading: boolean            // true enquanto verifica localStorage
  login: (email: string, password: string) => Promise<{ error: AuthError | null }>   // Função para logar
  logout: () => void          // Função para deslogar
  signUp: (name: string, email: string, password: string) => Promise<{ error: AuthError | null }> // Função para cadastrar
}

// ------------------------------------------------------------
// 2. CRIAÇÃO DO CONTEXTO
// ------------------------------------------------------------
// createContext cria um "container" que vai guardar nossos dados.
// O valor inicial é undefined porque será preenchido pelo Provider.

export const AuthContext = createContext<AuthContextType | undefined>(undefined)

// ------------------------------------------------------------
// 3. HOOK PERSONALIZADO (useAuth)
// ------------------------------------------------------------
// Este hook facilita o uso do contexto em outros componentes.
// Em vez de usar useContext(AuthContext), usamos apenas useAuth().

export const useAuth = () => {
  const context = useContext(AuthContext)
  
  // Se alguém tentar usar useAuth() fora do AuthProvider, mostra erro
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider')
  }
  
  return context
}