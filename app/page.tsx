
import Navbar from "../Components/Navbar";
import Hero from "../Components/Hero";
import About from "@/Components/About";
import Skills from "@/Components/Skills";
import Projects from "@/Components/Projects";
import Contact from "@/Components/Contact";
import Services from "@/Components/Services";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Skills/>
       <Projects/>
      <Services/>
      <About/>
      <Contact/>
    </main>
  );
}
