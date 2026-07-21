import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function Separator({ style }) {
  const ref = useRevealOnScroll('sep');
  return (
    <div
      ref={ref}
      style={{
        height: 1,
        background: '#1A1A1A',
        transformOrigin: 'left',
        ...style,
      }}
    />
  );
}
