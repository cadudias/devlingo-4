// vou criar uma chave pra salavar a informação do xp no localstorage

import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/services/supabase";
import { useEffect, useState } from "react";

interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  total_xp: number;
}

export const useUserProfile = () => {
  const { user } = useAuth();
  console.log("user:", user);

  // vou criar um estado pra contralar as informação do perfil do usuario
  const [profile, setProfile] = useState<UserProfile | null>(null);

  // um estado de carregamento dessas informações
  const [loading, setLoading] = useState(true);

  // e um estado de erro, caso algo de errado
  const [error, setError] = useState<Error | null>(null);

  // Esse useEffect é necessário para reagir às mudanças do usuário (login/logout) e manter o estado do perfil coerente:
  useEffect(() => {
    // 1. Se não tem usuário, limpa o perfil
    if (!user) {
      // mesmo com esse warning pode deixar assim! O código está funcional,
      // só avisa que a dependência 'user' pode mudar.

      // Fácil de corrigir depois - quando conectar ao Supabase, você
      //vai usar async/await naturalmente e o warning desaparece sozinho
      setProfile(null);
      setLoading(false);
      return;
    }

    // 2. Buscar perfil do usuário (aqui mockado com localStorage)
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const { data, error: fetchError } = await supabase
          .from("user_profiles")
          .select("id, email, name, total_xp")
          .eq("id", user.id) // Busca pelo ID do usuário logado
          .single();

        if (fetchError) {
          console.error("Erro ao buscar perfil:", fetchError);
          setError(fetchError as Error);
          setProfile(null);
        } else {
          setProfile(data);
          setError(null);
        }
      } catch (err) {
        console.error("Erro ao carregar perfil:", err);
        setError(err as Error);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user]);

  // precisa retornar os estados pra que outros componentnes
  // possam usar eles, é como se fosse o contrato desse hook
  return { profile, loading, error };
};
