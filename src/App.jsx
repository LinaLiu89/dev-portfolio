import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Bio from "./sections/Bio";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function App() {
  return (
    <>
      <div className="container-md mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 p-3 md:p-7 items-start">
        <div className="md:sticky md:top-7">
          <Bio />
          <Skills />
        </div>
        <div className="col-span-2">
          <Projects />
          <Contact />
        </div>
      </div>
    </>
  );
}

export default App;
