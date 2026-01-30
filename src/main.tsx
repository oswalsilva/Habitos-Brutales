// src/main.tsx
import React from "react";
import "./index.css";
import ReactDOM from "react-dom/client";
import App from "./App"; // <--- QUITA EL "/src"

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
