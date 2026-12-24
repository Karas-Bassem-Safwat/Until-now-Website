import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import "./styles/index.css";
import App from "./App.jsx";
import SubjectsProvider from "./context/SubjectsProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <SubjectsProvider>
        <App />
      </SubjectsProvider>
    </HashRouter>
  </StrictMode>,
);
