import useScrollReveal from "./hooks/useScrollReveal";
import Aura from "./components/Aura";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export default function App() {
  useScrollReveal();

  return (
    <>
      <Aura mode="land" />
      <Nav />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
