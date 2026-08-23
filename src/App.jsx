import NavBar from "./Components/NavBar.jsx";
import Hero from "./Components/HeroSection.jsx";
import About from "./Components/AboutMe.jsx"
import Contact from "./Components/Contact.jsx";
import Skills from "./Components/Skills.jsx";
import Projects from "./Components/Projects.jsx";
function App(){
  return (
    <>
      <main>
        <NavBar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact/>
      </main>
    </>
  )
}

export default App;