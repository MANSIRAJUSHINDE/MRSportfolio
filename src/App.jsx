import NavbarComponent from "./components/NavbarComponent";

import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import Education from "./sections/Education";

function App() {
  return (
    <>
      {/* Navbar */}
      <NavbarComponent />

      {/* Main Sections */}
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education/>
      <Contact />
    </>
  );
}

export default App;