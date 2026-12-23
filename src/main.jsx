import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import "./pixel.css"; // Phase 7 pixel pass — loads last, layers over OS styles
import "./mobile.css"; // Mobile overhaul — phone layout layers over everything
import "./storybook.css"; // Storybook pass (Dec 23) — places + world, OS shell untouched

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
