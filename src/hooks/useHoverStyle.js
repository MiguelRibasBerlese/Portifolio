import { useState } from 'react';

export function useHoverStyle(base, hover) {
  const [isHover, setHover] = useState(false);
  const style = isHover ? { ...base, ...hover } : base;
  const handlers = {
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
  };
  return [style, handlers];
}
