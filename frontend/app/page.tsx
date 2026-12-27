import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import HeroImage from '@/components/HeroImage';
import Reveal from '@/components/Reveal';
import { api } from '@/lib/api';
import type { HomeData } from '@/lib/api';
import Link from 'next/link';

const FALLBACK: HomeData = {
  hero: {
    eyebrow: 'Bienvenue',
    title: 'Des produits soigneusement sélectionnés, livrés chez vous.',
    subtitle: 'Parcourez notre catalogue et commandez en toute simplicité. Livraison partout en Tunisie, paiement à la réception.',
    button_label: 'Voir le catalogue',
    button_link: '/produits',
    image_url: '',
    image_shape: 'arche',
  },
  sections: [],
};

const sectionLink: Record<string, string> = {
  nouveautes: '/produits',
  promotions: '/produits?promo=1',
  meilleures_ventes: '/produits?sort=popular',
};

export default async function HomePage() {
  let home: HomeData = FALLBACK;
  let storeName = 'Ma Boutique';
  try {
    const [h, s] = await Promise.all([api.getHome(), api.getPublicSettings()]);
    home = h;
    storeName = s.store.name;
  } catch {}
  const { hero, sections } = home;
  const external = /^https?:\/\//.test(hero.button_link);

  return (
    <>
      <Header />

      <section className="border-b border-line overflow-hidden">
        <div className="container-page py-8 md:py-10 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            {hero.eyebrow && <p className="text-clay text-sm mb-4 anim-in">{hero.eyebrow}</p>}
            <h1 className="font-display text-4xl md:text-5xl leading-tight text-ink mb-6 anim-in" style={{ ['--d' as string]: '120ms' } as React.CSSProperties}>{hero.title}</h1>
            {hero.subtitle && <p className="text-ink/70 mb-8 max-w-md anim-in" style={{ ['--d' as string]: '240ms' } as React.CSSProperties}>{hero.subtitle}</p>}
            {hero.button_label && (
              <div className="anim-in" style={{ ['--d' as string]: '360ms' } as React.CSSProperties}>
                {external ? (
                  <a href={hero.button_link} className="btn-primary">{hero.button_label}</a>
                ) : (
                  <Link href={hero.button_link || '/produits'} className="btn-primary">{hero.button_label}</Link>
                )}
              </div>
            )}
          </div>
          <HeroImage src={hero.image_url} shape={hero.image_shape} placeholder={storeName} />
        </div>
      </section>

      {sections.length === 0 && (
        <section className="container-page py-20">
          <p className="text-ink/50">Aucun produit à afficher pour le moment.</p>
        </section>
      )}

      {sections.map((s) => (
        <section key={s.key} className="container-page py-14">
          <Reveal className="flex items-end justify-between mb-8">
            <h2 className="font-display text-2xl text-ink">{s.title}</h2>
            {sectionLink[s.key] && <Link href={sectionLink[s.key]} className="text-sm text-ink/60 hover:text-ink">Voir tout →</Link>}
          </Reveal>
          {s.categories ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {s.categories.map((c, i) => (
                <Reveal key={c.id} delay={(i % 4) * 90}>
                  <Link href={`/produits?category=${c.slug}`} className="card-lift block border border-line bg-surface py-10 text-center font-display text-lg hover:border-ink transition-colors">
                    {c.name}
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
              {(s.products || []).map((p, i) => (
                <Reveal key={p.id} delay={(i % 4) * 90}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          )}
        </section>
      ))}

      <Footer />
    </>
  );
}
