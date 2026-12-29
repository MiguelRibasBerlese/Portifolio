import Intro from './components/Intro';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import NexMint from './components/NexMint';
import Stack from './components/Stack';
import Orbit from './components/Orbit';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { MotionProvider, ScrollFX } from './components/ui';

export default function App() {
  return (
    <MotionProvider>
      <a href="#conteudo" className="skip">
        Pular para o conteúdo
      </a>
      <Intro />
      <ScrollFX />
      <Nav />
      <main id="conteudo">
        <Hero />
        <div className="relative">
          <Projects />
          <Orbit />
          <About />
          <NexMint />
          <Stack />
          <Contact />
        </div>
      </main>
      <Footer />
    </MotionProvider>
  );
}
