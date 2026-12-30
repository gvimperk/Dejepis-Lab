import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { App } from "./App";
import { applySubjectTheme } from "./config/subject";
import "./index.css";

// Aplikace barevného tématu a názvu předmětu z konfigurace před prvním vykreslením
applySubjectTheme();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
