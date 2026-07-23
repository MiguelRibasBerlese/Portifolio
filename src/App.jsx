import { useRef, useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import ParticlesBackground from './components/ParticlesBackground';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Cases from './components/Cases';
import Stack from './components/Stack';
import NexMint from './components/NexMint';
import Contact from './components/Contact';
import Separator from './components/Separator';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [reveal, setReveal] = useState(false);
  const revealed = useRef(false);

  const handleLoaderDone = () => {
    setLoading(false);
    if (!revealed.current) {
      revealed.current = true;
      requestAnimationFrame(() => setReveal(true));
    }
  };

  return (
    <div style={{ background: '#0A0A0A', overflowX: 'hidden' }}>
      <ParticlesBackground />
      {loading && <LoadingScreen onDone={handleLoaderDone} />}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Nav />
        <Hero reveal={reveal} />
        <Separator />
        <Cases />
        <Separator />
        <Stack />
        <Separator />
        <NexMint />
        <Separator />
        <Contact />
      </div>
    </div>
  );
}
