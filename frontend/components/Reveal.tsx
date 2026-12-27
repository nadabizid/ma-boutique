'use client';

import { useEffect, useRef, useState } from 'react';

// Fait apparaître son contenu en fondu quand il arrive à l'écran.
// L'effet dépend du réglage « Animations du site » (voir globals.css) ; sans animation, le contenu est simplement affiché.
export default function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${shown ? 'is-visible' : ''} ${className}`} style={{ ['--d' as string]: `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
