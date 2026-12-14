
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import LIAChatbot from "./components/LIAChatbot";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#111111] text-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
        </Routes>

        <Footer />
        <LIAChatbot />

      </div>
    </BrowserRouter>
  );
}

export default App;
