import { useState } from "react";
import LessonNode from "./LessonNode";
import DevlingoChar from "@/assets/images/devlingo-char.png";
import LessonModal from "./LessonModal";
import { useCompletedUnits } from "@/hooks/useCompletedUnits";

const LessonPath = () => {
  const [selectedUnitId, setSelectedUnitId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleUnitClick = (
    unitId: number,
    status: "available" | "locked" | "completed"
  ) => {
    // 1. Verifica se a unidade pode ser clicada (não está bloqueada)
    if (status === "available" || status === "completed") {
      setSelectedUnitId(unitId); // 2. Guarda qual unidade foi clicada
      setIsModalOpen(true); // 3. Abre o modal
    }
  };

  // Usar hook que já faz tudo
  const { isUnitCompleted } = useCompletedUnits()

  const getUnitStatus = (unitId: number): 'available' | 'locked' | 'completed' => {
    if (isUnitCompleted(unitId)) {
      return 'completed'  // Estrela VERDE
    }

    if (unitId === 1) {
      return 'available'  // Primeira unidade sempre disponível
    }

    if (isUnitCompleted(unitId - 1)) {
      return 'available'  // Unidade anterior completa
    }

    return 'locked'  // Bloqueada
  }

  return (
    <div className="max-w-2xl mx-auto py-12 relative overflow-x-hidden px-4">
      {/* 10. Container das estrelas */}
      <div className="flex flex-col items-center gap-4">
        {/* Unidade 1 */}
        <div className="relative w-full flex justify-center">
          <LessonNode
            status={getUnitStatus(1)}
            onClick={() => handleUnitClick(1, "available")}
          />
        </div>

        {/* Unidade 2  */}
        <div
          className="relative w-full flex justify-center"
          style={{ transform: "translateX(-60px)" }}
        >
          <LessonNode
            status={getUnitStatus(2)}
            onClick={() => handleUnitClick(2, getUnitStatus(2))}
          />
        </div>

        {/* Unidade 3  */}
        <div
          className="relative w-full flex justify-center"
          style={{ transform: "translateX(-80px)" }}
        >
          <LessonNode
            status={getUnitStatus(3)}
            onClick={() => handleUnitClick(3, getUnitStatus(3))}
          />

          {/* Personagem ao lado */}
          <div className="absolute left-1/2 top-1/2 -translate-y-1/2 translate-x-24">
            <div className="w-32 h-32 rounded-full flex items-center justify-center animate-float">
              <img
                src={DevlingoChar}
                alt="Devlingo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Unidade 4  */}
        <div
          className="relative w-full flex justify-center"
          style={{ transform: "translateX(-60px)" }}
        >
          <LessonNode
            status={getUnitStatus(4)}
            onClick={() => handleUnitClick(4, getUnitStatus(4))}
          />
        </div>

        {/* Unidade 5  */}
        <div
          className="relative w-full flex justify-center"
          style={{ transform: "translateX(-40px)" }}
        >
          <LessonNode
            status={getUnitStatus(5)}
            onClick={() => handleUnitClick(5, getUnitStatus(5))}
          />
        </div>
      </div>

      <LessonModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        unitId={selectedUnitId ?? undefined}
      />
    </div>
  );
};

export default LessonPath;
