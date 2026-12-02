// Starts the React app inside <div id="root"> (client/index.html).

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  // StrictMode adds extra checks in development only (it runs some code twice on purpose).
  // BrowserRouter lets the app read and change the address without reloading the page.
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
