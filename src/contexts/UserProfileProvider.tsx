import { useAuth } from "./AuthContext";
import {
  useState,
  useEffect,
  type ReactNode,
} from "react";

import { UserProfileContext, type CompletedLesson, type UserProfile, type UserProfileContextType } from "./UserProfileContext";

import { supabase } from "@/services/supabase";

interface UserProfileProviderProps {
  children: ReactNode  // Os componentes filhos que terão acesso ao contexto
}

export const UserProfileProvider = ({ children }: UserProfileProviderProps) => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [completedLessons, setCompletedLessons] = useState<CompletedLesson[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchProfile = async () => {
    if (!user) {
      setProfile(null);
      setCompletedLessons([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      // Buscar perfil do usuário
      const { data: profileData, error: profileError } = await supabase
        .from("user_profiles")
        .select("id, email, name, total_xp")
        .eq("id", user.id)
        .single();

      if (profileError) {
        console.error("Erro ao buscar perfil:", profileError);
        setError(profileError as Error);
        setProfile(null);
      } else {
        setProfile(profileData);
        setError(null);
      }

      // Buscar lições completadas
      const { data: lessonsData, error: lessonsError } = await supabase
        .from("lesson_scores")
        .select(
          "id, lesson_id, correct_answers, wrong_answers, xp_earned, completed_at"
        )
        .eq("user_id", user.id)
        .order("completed_at", { ascending: false });

      if (lessonsError) {
        console.error("Erro ao buscar lições:", lessonsError);
      } else {
        setCompletedLessons(lessonsData || []);
      }
    } catch (err) {
      console.error("Erro ao carregar dados do usuário:", err);
      setError(err as Error);
      setProfile(null);
      setCompletedLessons([]);
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = async () => {
    await fetchProfile();
  };

  // Buscar dados quando usuário mudar
  useEffect(() => {
    fetchProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const value: UserProfileContextType = {
      profile,
      completedLessons,
      loading,
      error,
      refreshProfile
    }
  
    return <UserProfileContext.Provider value={value}>{children}</UserProfileContext.Provider>;
  
};
