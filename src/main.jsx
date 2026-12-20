import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";
import { AuthProvider } from "./context/AuthContext.jsx";
import { StoreProvider } from "./context/StoreContext.jsx";
import { VendorsProvider } from "./context/VendorsContext.jsx";
import FeedbackProvider from "./components/Toast/FeedbackProvider.jsx";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary.jsx";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ErrorBoundary>
      {/* reducedMotion="user": people who turn on "reduce motion" in their system get no sliding */}
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <AuthProvider>
            <VendorsProvider>
              <StoreProvider>
                <FeedbackProvider>
                  <App />
                </FeedbackProvider>
              </StoreProvider>
            </VendorsProvider>
          </AuthProvider>
        </BrowserRouter>
      </MotionConfig>
    </ErrorBoundary>
  </StrictMode>,
);
