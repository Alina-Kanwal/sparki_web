// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom"; // 👈 ye add karna zaroori hai
import "./index.css";
import App from "./App.jsx";
// // 👈 apne Login page ka path yahan add karein
// import Contact from "./pages/Contact.jsx";
// import About from "./pages/About.jsx"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        {/* <Route path="/contact" element={<Contact />} />
        <Route path="/About" element={<About />} /> */}
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
