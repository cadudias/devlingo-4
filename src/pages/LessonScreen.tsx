import { X } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { lessonsData } from "@/mocks/lessonsData";
import { useState } from "react";
import AnswerFeedbackPopup from "@/components/AnswerFeedbackPopUp";

import { useAuth } from "@/contexts/AuthContext";
import { saveLessonScore } from "@/services/saveLessonsScore";

import { useUserProfile } from "@/contexts/UserProfileContext";

const LessonScreen = () => {
  const { user } = useAuth(); // ✅ ID do usuário logado

  const { refreshProfile } = useUserProfile(); // ✅ Atualizar perfil após salvar

  const { lessonId } = useParams<{ lessonId: string }>();

  const navigate = useNavigate();

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showFeedbackPopUp, setShowFeedbackPopUp] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState(0);
  const [lives, setLives] = useState(3);

  // Buscar a lição baseada no ID da URL
  const lesson = lessonsData.find((l) => l.id === lessonId);

  // Se não encontrou a lição, mostra erro
  if (!lesson) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Lição não encontrada</p>
          <button
            onClick={() => navigate("/")}
            className="bg-[#58CC02] text-white px-6 py-2 rounded-xl"
          >
            Voltar
          </button>
        </div>
      </div>
    );
  }

  const handleAnswerSelect = (index: number) => {
    console.log("Selecionou:", index);

    // Objetivo: bloquear novas seleções após mostrar o resultado
    if (showResult) return;
    setSelectedAnswer(index);
  };

  // Função ao clicar em "Verificar"
  const handleCheck = () => {
    console.log("selectedAnswer", selectedAnswer);

    // Precisa ter selecionado algo
    if (selectedAnswer === null) return;

    // Verificar se está correto
    const correct = selectedAnswer === currentQuestion.correctAnswer;

    console.log("correct", correct);

    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      const nextCorrect = correctAnswers + 1;
      setCorrectAnswers(nextCorrect);
      setShowFeedbackPopUp(true);
      return;
    }

    // Resposta incorreta: calculamos os PRÓXIMOS valores com base no snapshot atual do estado
    // (setState é assíncrono). Isso permite decidir ainda nesta função se já devemos falhar.
    const nextWrong = wrongAnswers + 1;
    // Clampeia as vidas para nunca ficar negativo
    const nextLives = Math.max(0, lives - 1);

    // Aplica os estados com os valores já calculados (determinístico)
    setWrongAnswers(nextWrong);
    setLives(nextLives);

    // Limite atingido? Se 3 erros ou 0 vidas, interrompe o fluxo e navega para a tela de falha
    if (nextWrong >= 3 || nextLives <= 0) {
      // Evita "flash" do popup antes de sair
      setShowFeedbackPopUp(false);
      navigate("/lesson-failure", {
        state: {
          lessonId,
          correctAnswers, // já atualizado no ramo de acerto, se aplicável
          wrongAnswers: nextWrong,
          totalQuestions,
        },
        // Impede voltar para a questão via botão de voltar do navegador
        replace: true,
      });
      return;
    }

    // Caso contrário, mostra o popup de feedback e segue o fluxo normal
    setShowFeedbackPopUp(true);
  };

  const handleContinue = async () => {
    setShowFeedbackPopUp(false);

    // Se ainda tem perguntas, vai para próxima
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      if (correctAnswers === totalQuestions) {
        // Salvar pontuação no Supabase
        if (user?.id && lessonId) {
          try {
            const result = await saveLessonScore({
              userId: user.id,
              lessonId,
              correctAnswers,
              wrongAnswers,
              xpEarned: lesson.xpReward,
            });

            if (result.error) {
              console.error("Erro ao salvar pontuação:", result.error);
            } else {
              console.log("✅ Pontuação salva com sucesso!");
              refreshProfile(); // Atualiza o perfil do usuário para refletir o novo XP
            }
          } catch (error) {
            console.error("Erro inesperado ao salvar pontuação:", error);
          }
        }

        // Acabou as perguntas, volta para home
        // mas depois vamos mostrar a tela de resultado
        navigate("/lesson-success", {
          state: {
            lessonId,
            xpEarned: lesson.xpReward,
            accuracy: 100,
          },
        });
      } else {
        navigate("/lesson-failure", {
          state: {
            lessonId,
            correctAnswers,
            wrongAnswers,
            totalQuestions,
          },
        });
      }
    }
  };

  //Objetivo: pular para a próxima pergunta sem penalizar e “resetar” os estados da UI.
  // Guard clause: só executa se ainda não for a última pergunta (currentQuestionIndex < totalQuestions - 1).
  const handleSkip = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setIsCorrect(false);
    }
  };

  // Pegar a primeira pergunta da lição
  const currentQuestion = lesson.questions[currentQuestionIndex];
  const totalQuestions = lesson.questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100; // Primeira pergunta

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 py-4 px-4">
        <div className="flex items-center justify-between max-w-4xl mx-auto">
          {/* Botão fechar */}
          <button
            onClick={() => navigate("/")}
            className="text-gray-600 hover:text-gray-900"
          >
            <X size={24} />
          </button>

          {/* Barra de progresso */}
          <div className="flex-1 h-2 bg-gray-200 rounded-full mx-4">
            <div
              className="h-full bg-gray-600 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Vidas */}
          <div className="flex items-center gap-2">
            <span className="text-red-500 text-xl">❤️</span>
            <span className="font-bold text-gray-700">{lives}</span>
          </div>
        </div>
      </div>

      {/* Conteúdo */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Pergunta */}
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          {currentQuestion.question}
        </h2>

        {/* Opções */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {currentQuestion.options?.map((option, index) => {
            const isSelected = selectedAnswer === index;

            const isAnswerCorrect = currentQuestion.correctAnswer === index;

            const getButtonClass = () => {
              if (showResult) {
                if (isAnswerCorrect)
                  return "bg-green-500 border-green-600 text-white";

                if (isSelected) return "bg-red-500 border-red-600 text-white";

                return "bg-white border-gray-300 text-gray-800 opacity-50";
              }

              // se não mostrou o resultado ainda, mas está selecionado, muda a cor
              if (isSelected)
                return "bg-blue-100 border-blue-500 text-gray-800";

              // estado normal do botão
              return "bg-white border-gray-300 text-gray-800 hover:border-gray-400";
            };

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`p-6 rounded-2xl text-left relative border-2 ${getButtonClass()}`}
              >
                <div className="absolute bottom-2 right-2 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
                <div className="font-semibold text-lg">{option}</div>
              </button>
            );
          })}
        </div>

        {/* Botões */}
        <div className="flex gap-4 justify-between">
          <button
            onClick={handleSkip}
            disabled={showResult && isCorrect}
            className="px-8 py-4 bg-gray-300 text-gray-700 rounded-2xl font-bold uppercase hover:bg-gray-400"
          >
            Pular
          </button>
          <button
            onClick={handleCheck}
            disabled={selectedAnswer === null}
            className={`px-8 py-4 rounded-2xl font-bold uppercase cursor-pointer ${
              selectedAnswer !== null
                ? "bg-[#58CC02] text-white hover:bg-[#4cb302]"
                : "bg-gray-300 text-gray-500 cursor-not-allowed opacity-50"
            }`}
          >
            Verificar
          </button>
        </div>
      </div>

      <AnswerFeedbackPopup
        isOpen={showFeedbackPopUp}
        type={isCorrect ? "correct" : "incorrect"}
        onContinue={handleContinue}
      />
    </div>
  );
};

export default LessonScreen;
