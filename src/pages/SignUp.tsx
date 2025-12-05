import { useAuth } from "@/contexts/AuthContext";
import { Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const { signUp } = useAuth();

  // 1. Estados para os inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // 2. Estados para controle da UI
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null); // Limpa erros anteriores

    // 1. Validação: Senhas devem coincidir
    if (password !== confirmPassword) {
      setError("As senhas não coincidem.");
      return; // Para a execução aqui
    }

    // 2. Validação: Senha deve ter mínimo de caracteres
    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    // 3. Validação: Email deve ser válido (HTML5 já valida, mas podemos adicionar mais)
    if (!email || !email.includes("@")) {
      setError("Email inválido.");
      return;
    }

    // Se passou todas as validações, continua...
    console.log("Validações passaram!", { email, password });

    // 2. Ativar loading
    setLoading(true);

    try {
      // 3. Chamar função de cadastro do Supabase
      const { error } = await signUp(name, email, password);

      // 4. Verificar se houve erro
      if (error) {
        setError(error.message || "Erro ao criar conta. Tente novamente.");
        setLoading(false);
        return;
      }

      setLoading(false); // ✅ Resetar loading antes de navegar
      console.log("✅ Cadastro realizado com sucesso, navegando para home...");

      // Pequeno delay para garantir que o estado foi atualizado

      setTimeout(() => {
        navigate("/");
      }, 100); // Aguardaantes de redirecionar
      
    } catch (err: any) {
      // 6. Tratar erros inesperados
      console.error("❌ Erro inesperado:", err);
      setError(err?.message || "Erro inesperado. Tente novamente.");
      setLoading(false); // ✅ Garantir que loading é resetado mesmo em erro
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#9225D4] to-[#6c19a0] flex items-center justify-center px-4 py-12">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Crie sua conta
          </h1>
          <p className="text-gray-600">Cadastre-se para começar</p>
        </div>

        {/* 4. Mostrar erro se houver */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            {error}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Nome
            </label>
            <input
              id="name"
              type="text"
              value={name} // ✅ Valor controlado
              onChange={(e) => setName(e.target.value)} // ✅ Atualiza estado
              required
              disabled={loading} // ✅ Desabilita durante loading
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#9225D4] transition-colors"
              placeholder="Seu nome"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email} // ✅ Valor controlado
              onChange={(e) => setEmail(e.target.value)} // ✅ Atualiza estado
              required
              disabled={loading} // ✅ Desabilita durante loading
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#9225D4] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="seu@email.com"
            />
          </div>

          {/* 6. Input Senha - controlado */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password} // ✅ Valor controlado
              onChange={(e) => setPassword(e.target.value)} // ✅ Atualiza estado
              required
              minLength={6} // ✅ Validação HTML5
              disabled={loading}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#9225D4] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="••••••••"
            />
          </div>

          {/* 7. Input Confirmar Senha - controlado */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Confirmar Senha
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword} // ✅ Valor controlado
              onChange={(e) => setConfirmPassword(e.target.value)} // ✅ Atualiza estado
              required
              minLength={6}
              disabled={loading}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-[#9225D4] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="••••••••"
            />
          </div>

          {/* 8. Botão Submit */}
          <button
            type="submit"
            disabled={loading} // ✅ Desabilita durante loading
            className="w-full bg-[#9225D4] hover:bg-[#7a1fb3] text-white font-bold py-3 px-4 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-5 h-5 animate-spin" />}{" "}
            {/* ✅ Spinner */}
            {loading ? "Criando conta..." : "Criar conta"}
          </button>
        </form>

        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-4 text-sm text-gray-500">ou</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-gray-600 text-sm">
            Já tem uma conta?{" "}
            <Link
              to="/login"
              className="text-[#9225D4] font-semibold hover:underline"
            >
              Faça login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
