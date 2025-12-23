import React from "react";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Project from "./Components/Project";
import Achivements from "./Components/Achivements";
import ExtraCuricular from "./Components/ExtraCuricular";
import Contact from "./Components/Contact";

function App() {
  return (
    <div className="min-h-screen bg-[#0e0b1a]">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Project />
      <Achivements />
      <ExtraCuricular />
      <Contact />
    </div>
  );
}

export default App;
