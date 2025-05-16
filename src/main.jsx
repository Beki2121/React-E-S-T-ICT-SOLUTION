import React from "react";
import ReactDOM from "react-dom/client";
import "./assets/CSS/style.css";
import App from "./App";
import "./assets/JS/script.js"; // Import your JavaScript file here
import { BrowserRouter } from "react-router-dom"; // Import BrowserRouter
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>  
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

