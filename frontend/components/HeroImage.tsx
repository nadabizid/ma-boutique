import { imageUrl } from '@/lib/api';
import { HeroShape, isHeroShape } from '@/lib/effects';

// Image de la bannière d'accueil, dans la forme choisie dans l'admin.
// Les classes anim-* / hero-float / spin-slow / shape-galet sont animées selon le réglage « Animations du site » (globals.css).
export default function HeroImage({ src, shape, placeholder }: { src: string; shape?: string; placeholder: string }) {
  const s: HeroShape = isHeroShape(shape) ? shape : 'arche';

  const img = src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={imageUrl(src)} alt="" className="w-full h-full object-cover" />
  ) : (
    <div className="w-full h-full flex items-center justify-center bg-surface">
      <span className="font-display text-2xl italic text-ink/30">{placeholder}</span>
    </div>
  );

  // Halo de couleur discret derrière l'image (couleurs du thème)
  const glow = <div aria-hidden className="absolute -top-8 -right-6 w-2/3 h-2/3 rounded-full bg-brass/20 blur-3xl" />;

  if (s === 'polaroid') {
    return (
      <div className="relative w-full max-w-[420px] mx-auto anim-pop">
        {glow}
        <div className="hero-float relative">
          <div aria-hidden className="absolute inset-0 bg-surface rotate-[5deg] shadow-md" />
          <div className="relative bg-white p-3 pb-12 shadow-xl -rotate-3 transition-transform duration-500 hover:rotate-0">
            <div className="aspect-square overflow-hidden bg-surface">{img}</div>
          </div>
        </div>
      </div>
    );
  }

  const frame: Record<Exclude<HeroShape, 'polaroid'>, { wrap: string; frame: string; deco: React.ReactNode }> = {
    carre: {
      wrap: 'max-w-[500px]',
      frame: 'aspect-square',
      deco: <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 border border-brass/50" />,
    },
    arche: {
      wrap: 'max-w-[430px]',
      frame: 'aspect-[4/5] rounded-t-full',
      deco: <div aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-brass/60" />,
    },
    galet: {
      wrap: 'max-w-[480px]',
      frame: 'aspect-square shape-galet',
      deco: <div aria-hidden className="absolute inset-0 scale-[1.06] rotate-12 shape-galet shape-galet-late bg-clay/15" />,
    },
    arrondi: {
      wrap: 'max-w-[430px]',
      frame: 'aspect-[4/5] rounded-[2.5rem]',
      deco: <div aria-hidden className="absolute inset-0 -translate-x-5 translate-y-5 rounded-[2.5rem] bg-clay/15" />,
    },
    cercle: {
      wrap: 'max-w-[460px]',
      frame: 'aspect-square rounded-full',
      deco: <div aria-hidden className="absolute -inset-4 rounded-full border border-dashed border-brass/60 spin-slow" />,
    },
  };
  const f = frame[s];

  return (
    <div className={`relative w-full mx-auto anim-pop ${f.wrap}`}>
      {glow}
      <div className="hero-float relative">
        {f.deco}
        <div className={`relative overflow-hidden bg-surface ${f.frame}`}>{img}</div>
      </div>
    </div>
  );
}
