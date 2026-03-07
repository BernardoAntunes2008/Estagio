import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Pagina } from "./desafioPag";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Pagina />
  </StrictMode>,
);
