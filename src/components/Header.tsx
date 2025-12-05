import { useAuth } from "@/contexts/AuthContext";
import { useUserProfile } from "@/hooks/useUserProfile";
import { LogOut } from "lucide-react";
import { IoDiamond, IoHeart } from "react-icons/io5";
import { useNavigate } from "react-router-dom";

const Header = () => {

  const { profile, loading } = useUserProfile();

  const totalXP = profile?.total_xp || 0;

  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (error) {
      console.error("Erro ao fazer logout:", error);
    }
  };

  return (
    <header className="w-full px-2">
      {/* TOP BAR (BRANCA) */}
      <div className="w-full flex items-center justify-between py-3 bg-white border-b border-gray-200">
        {/* LEFT – JS BADGE */}
        <div className="bg-yellow-400 text-xs font-bold px-2 py-1 rounded-md shadow-sm">
          JS
        </div>

        {/* RIGHT – ICONS EM LINHA */}
        <div className="flex items-center gap-5 text-gray-700">
          {/* Diamond + number */}
          <div className="flex items-center gap-1">
            <IoDiamond className="text-blue-600 text-xl" />
            <span className="font-bold text-gray-700">
              {loading ? "..." : totalXP.toLocaleString("pt-BR")}
            </span>
          </div>

          {/* Heart */}
          <div className="flex items-center gap-1">
            <IoHeart className="text-red-500 text-xl" />
            <span className="text-sm">0</span>
          </div>

          {/* Infinity */}
          <span className="text-lg font-semibold">∞</span>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-1.5 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors text-sm font-medium"
            title="Sair da conta"
          >
            <LogOut size={18} />
            <span className="text-sm">Sair</span>
          </button>
        </div>
      </div>

      {/* PURPLE SECTION (UNIDADE ATUAL) */}
      <div className="w-full bg-[#9225D4] text-white px-4 py-6 rounded-b-lg border-b-[5px] border-[#6c19a0] rounded-xl">
        <p className="text-xs uppercase tracking-wide text-white/90 font-semibold">
          JavaScript Iniciante
        </p>

        <h1 className="text-xl font-bold mt-1">Fundamentos de JavaScript</h1>
      </div>
    </header>
  );
};

export default Header;
