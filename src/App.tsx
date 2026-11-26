import Nav from "./components/Nav";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

// One long page: every section is stacked, and the nav scrolls to them.
export default function App() {
  return (
    <>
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
