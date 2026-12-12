import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FinosSpine } from "./components/finos-spine";
import "./styles.css";

const root = document.getElementById("root");
if (!root) throw new Error("Missing #root");

createRoot(root).render(
  <StrictMode>
    <FinosSpine />
  </StrictMode>,
);
