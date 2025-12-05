import { useEffect, useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ProtectedRoute from "./components/ProtectedRoutes";
import Home from "./pages/Home";
import LessonScreen from "./pages/LessonScreen";
import LessonSuccessScreen from "./pages/LessonSuccessScreen";
import LessonFailureScreen from "./pages/LessonFailureScreen";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Dispara após 2.5s: esse é o tempo total de exibição do loading
    const timer = setTimeout(() => {
      // Passo 1: inicia a animação de saída (fade-out)
      setIsFadingOut(true);

      // Passo 2: espera 600ms (duração da animação) e então
      // desliga o loading para liberar o conteúdo
      const fadeTimer = setTimeout(() => {
        setIsLoading(false);
        // Atenção: 'isLoading' aqui pode estar desatualizado (closure),
        // pois o valor capturado é do render anterior.
        // Use os devtools/estado atual do React para verificar o valor real.
        console.log("isLoading (capturado no closure)", isLoading);
      }, 600);

      // Log informativo: também pode refletir valor anterior pela mesma razão.
      console.log("isFadingOut (capturado no closure)", isFadingOut);

      // Boa prática: limpar também o segundo timeout ao desmontar
      return () => clearTimeout(fadeTimer);
    }, 2500);

    // Cleanup: se o componente desmontar antes do término, cancelamos o timer principal
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen isFadingOut={isFadingOut} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        <Route
          path="/lesson/:lessonId"
          element={
            <ProtectedRoute>
              <LessonScreen />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lesson-success"
          element={
            <ProtectedRoute>
              <LessonSuccessScreen />
            </ProtectedRoute>
          }
        />

        <Route
          path="/lesson-failure"
          element={
            <ProtectedRoute>
              <LessonFailureScreen />
            </ProtectedRoute>
          }
        />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
