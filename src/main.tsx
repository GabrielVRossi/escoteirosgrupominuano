
  import { createRoot } from "react-dom/client";
  import { AppWithContext } from "./app/App.tsx";
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(<AppWithContext />);
  