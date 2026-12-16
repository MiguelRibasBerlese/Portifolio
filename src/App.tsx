import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import NexMint from './components/NexMint';
import Stack from './components/Stack';
import Contact from './components/Contact';
import { MotionProvider, ScrollFX, Thread } from './components/ui';

export default function App() {
  return (
    <MotionProvider>
      <a href="#conteudo" className="skip">
        Pular para o conteúdo
      </a>
      <ScrollFX />
      <Nav />
      {/* Tudo depois do hero vive no mesmo fio: o wrapper é a régua dele. */}
      <main id="conteudo">
        <Hero />
        <div className="relative">
          <Thread />
          <Projects />
          <About />
          <NexMint />
          <Stack />
          <Contact />
        </div>
      </main>
    </MotionProvider>
  );
}
