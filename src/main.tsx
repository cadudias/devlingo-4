import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./assets/styles/globals.css";
import { AuthProvider } from "./contexts/AuthProvider.tsx";
import { UserProfileProvider } from "./contexts/UserProfileProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <UserProfileProvider>
        <App />
      </UserProfileProvider>
    </AuthProvider>
  </StrictMode>
);