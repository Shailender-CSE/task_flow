import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Header } from "./components/Header";
import { TaskBoard } from "./features/tasks/TaskBoard";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <main className="app">
      <Header />
      <TaskBoard />
    </main>
  </StrictMode>
);
