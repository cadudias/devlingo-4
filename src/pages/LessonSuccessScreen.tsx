import { useLocation, useNavigate } from "react-router-dom";
import DevlingoChar from "@/assets/images/devlingo-char.png";
import { IoDiamond } from "react-icons/io5";

type LessonSuccessState = {
  xpEarned?: number;
  accuracy?: number;
};

const LessonSuccessScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { xpEarned, accuracy } = (location.state as LessonSuccessState) || {};

  
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-12">
      
      {/* Mascote Devlingo */}
      <img
        src={DevlingoChar}
        alt="Devlingo"
        className="w-32 h-32 object-contain animate-bounce mb-8"
      />

      {/* Título de sucesso */}
      <h1 className="text-5xl font-bold text-yellow-500 mb-12">
        Lição concluída!
      </h1>

      {/* Cards de estatísticas */}
      <div className="flex gap-6 mb-12">
        {/* Card de XP */}
        <div className="bg-yellow-100 border-2 border-yellow-300 rounded-2xl p-6 min-w-[150px]">
          <div className="text-gray-700 text-sm font-semibold mb-2">TOTAL DE XP</div>
          <div className="flex items-center gap-2">
            <IoDiamond size={32} className="text-blue-500" />
            <span className="text-3xl font-bold text-yellow-600">{xpEarned || 0}</span>
          </div>
        </div>

        {/* Card de Precisão */}
        <div className="bg-green-100 border-2 border-green-300 rounded-2xl p-6 min-w-[150px]">
          <div className="text-gray-700 text-sm font-semibold mb-2">MANDOU BEM</div>
          <div className="flex items-center gap-2">
            <span className="text-3xl">🎯</span>
            <span className="text-3xl font-bold text-green-600">{accuracy || 0}%</span>
          </div>
        </div>
      </div>

      {/* Botão Continuar */}
      <button
        onClick={() => navigate('/')}
        className="bg-[#58CC02] hover:bg-[#4cb302] text-white px-16 py-4 rounded-2xl font-bold text-xl uppercase shadow-lg transition-colors"
      >
        Continuar
      </button>
    </div>
  )
}

export default LessonSuccessScreen
