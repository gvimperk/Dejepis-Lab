import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useProgress } from "./hooks/useProgress";
import { ChapterPage } from "./pages/ChapterPage";
import { HubPage } from "./pages/HubPage";
import { NotFoundPage } from "./pages/NotFoundPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

export function App() {
  const {
    isCompleted,
    toggleCompleted,
    markCompleted,
    getQuizResult,
    recordQuizResult,
    hasAnyProgress,
    resetProgress,
  } = useProgress();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route
          path="/"
          element={
            <HubPage
              isCompleted={isCompleted}
              toggleCompleted={toggleCompleted}
              getQuizResult={getQuizResult}
              hasAnyProgress={hasAnyProgress}
              resetProgress={resetProgress}
            />
          }
        />
        <Route
          path="/kapitola/:slug"
          element={
            <ChapterPage
              isCompleted={isCompleted}
              toggleCompleted={toggleCompleted}
              markCompleted={markCompleted}
              getQuizResult={getQuizResult}
              recordQuizResult={recordQuizResult}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
