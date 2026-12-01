import useScrollReveal from "./hooks/useScrollReveal";
import Aura from "./components/Aura";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

// One long page: every section is stacked, and the nav scrolls to them.
export default function App() {
  /* fades each section in as you reach it (Contact excluded) */
  useScrollReveal();

  return (
    <>
      {/* One aura behind the whole page: the sunset sits at the top
          (the Home hero) and the falling stars travel the full page,
          landing at the very bottom — the Contact section. */}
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
