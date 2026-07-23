import Nav from './components/Nav';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Stack from './components/Stack';
import Contact from './components/Contact';
import { MotionProvider, ScrollFX } from './components/ui';

export default function App() {
  return (
    <MotionProvider>
      <ScrollFX />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <About />
        <Stack />
      </main>
      <Contact />
    </MotionProvider>
  );
}
