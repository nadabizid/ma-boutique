'use client';

import { useEffect, useState } from 'react';
import type { AnnouncementAnimation } from '@/lib/effects';

// Bandeau d'annonce tout en haut du site, avec l'animation choisie dans l'admin.
// « Messages alternés » : plusieurs messages séparés par | dans le texte du bandeau.
export default function AnnouncementBar({ text, animation }: { text: string; animation?: AnnouncementAnimation }) {
  const messages = text.split('|').map((m) => m.trim()).filter(Boolean);
  const anim: AnnouncementAnimation = animation === 'alternance' && messages.length < 2 ? 'defilement' : animation || 'aucune';
  const [i, setI] = useState(0);

  useEffect(() => {
    if (anim !== 'alternance') return;
    const t = setInterval(() => setI((n) => (n + 1) % messages.length), 4000);
    return () => clearInterval(t);
  }, [anim, messages.length]);

  const base = 'bg-forest text-ivory text-xs relative overflow-hidden';

  if (anim === 'defilement') {
    // Texte répété deux fois : la piste glisse de la moitié de sa largeur puis recommence, sans coupure
    const items = Array.from({ length: 6 }, () => messages).flat();
    const half = (
      <div className="flex shrink-0 items-center">
        {items.map((m, k) => (
          <span key={k} className="flex items-center whitespace-nowrap">
            <span className="px-6">{m}</span>
            <span aria-hidden className="text-ivory/50">✦</span>
          </span>
        ))}
      </div>
    );
    return (
      <div className={`${base} py-2 marquee`} role="region" aria-label="Annonce">
        <span className="sr-only">{messages.join(' · ')}</span>
        <div aria-hidden className="marquee-track flex w-max" style={{ animationDuration: `${Math.max(25, items.join('').length * 0.18)}s` }}>
          {half}
          {half}
        </div>
      </div>
    );
  }

  if (anim === 'alternance') {
    return (
      <div className={`${base} py-2 text-center`} role="region" aria-label="Annonce" aria-live="polite">
        <span key={i} className="inline-block px-4 ticker-in">{messages[i % messages.length]}</span>
      </div>
    );
  }

  return (
    <div className={`${base} py-2 px-4 text-center ${anim === 'brillance' ? 'shine' : ''}`} role="region" aria-label="Annonce">
      {messages.join(' · ')}
    </div>
  );
}
