import { X } from "lucide-react";
import DevlingoChar from "@/assets/images/devlingo-char.png";
import { useNavigate } from "react-router-dom";
import { lessonsData } from "@/mocks/lessonsData";

// 1. Definir as props do modal
interface LessonModalProps {
  isOpen: boolean;
  onClose: () => void;
  unitId?: number;
}

const LessonModal = ({ isOpen, onClose, unitId = 1 }: LessonModalProps) => {
  const navigate = useNavigate();

  // 1. Se o modal não está aberto, não renderiza nada
  if (!isOpen) return null;

  // 2. Filtrar apenas as lições desta unidade específica
  // Agora é muito mais simples: só pegar as lições onde unitId corresponde
  const unitLessons = lessonsData.filter((lesson) => lesson.unitId === unitId);

  console.log("unitLessons", unitLessons);

  // 3. Função que executa quando clica em uma lição
  // Navega para a tela da lição e fecha o modal
  const handleStartLesson = (lessonId: string) => {
    navigate(`/lesson/${lessonId}`);
    onClose();
  };

  return (
    // 11. Overlay escuro
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      {/* 12. Container do modal */}
      <div className="bg-white rounded-3xl max-w-lg w-full relative">
        {/* 13. Botão de fechar (X) */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
        >
          <X size={24} />
        </button>

        {/* 14. Conteúdo principal (fundo roxo) */}
        <div className="bg-[#9225d4] rounded-3xl p-8 pt-16">
          <h2 className="text-white text-2xl font-bold text-center mb-2">
            Escolha uma lição
          </h2>
          <p className="text-white text-center mb-8">Unidade {unitId}</p>

          {/* Lista de lições */}
          <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
            {unitLessons.map((lesson) => (
            <button 
            key={lesson.id}
            onClick={() => handleStartLesson(lesson.id)}
            className="w-full bg-white/20 hover:bg-white/30 text-white p-4 rounded-xl text-left transition-all cursor-pointer">
              <div className="font-semibold">{lesson.title}</div>

              <div className="text-sm opacity-90">
                {lesson.description}
              </div>
              <div className="text-xs mt-1">+{lesson.xpReward} XP</div>
            </button>
            ))}
          </div>
        </div>

        {/* Personagem */}
        <div className="absolute -bottom-12 -right-8">
          <img
            src={DevlingoChar}
            alt="Devlingo"
            className="w-24 h-24 object-contain"
          />
        </div>
      </div>
    </div>
  );
};

export default LessonModal;
