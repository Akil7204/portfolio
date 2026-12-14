import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Path from "@/components/Path";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Overlays from "@/components/Overlays";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Projects />
        <Skills />
        <Path />
        <Contact />
      </main>
      <Footer />
      <Overlays />
    </>
  );
}
